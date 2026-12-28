const ArenaReference = (() => {
  const jpeg = 'data:image/jpeg;base64,'
  const maxBytes = 16 * 1024 ** 2
  const invalid = '无法读取图片，请换一张 PNG、JPEG 或 WebP 截图。'

  function checkSize(w, h) {
    if (!(w > 0 && h > 0)) throw Error(invalid)
    if (w * h > 32000000 || Math.max(w, h) > 16384)
      throw Error('截图尺寸过大，请裁剪到 3200 万像素以内，单边不超过 16384 像素。')
  }

  // Check the actual file type and dimensions before allocating a decoded bitmap.
  async function inspect(file) {
    if (file.size > maxBytes) throw Error('图片超过 16 MB，请压缩或裁剪后再试。')
    if (file.size < 16 || (file.type && !/^image\/(png|jpeg|webp)$/i.test(file.type))) throw Error(invalid)
    const data = new DataView(await file.arrayBuffer())
    const u8 = i => data.getUint8(i)
    const u16 = i => data.getUint16(i)
    const u32 = i => data.getUint32(i)
    const le24 = i => data.getUint16(i, true) + (u8(i + 2) << 16)
    if (u32(0) === 0x89504e47 && u32(4) === 0x0d0a1a0a && u32(12) === 0x49484452)
      return checkSize(u32(16), u32(20))
    if (u32(0) === 0x52494646 && u32(8) === 0x57454250) {
      const chunk = u32(12)
      if (chunk === 0x56503858) return checkSize(le24(24) + 1, le24(27) + 1) // VP8X
      if (chunk === 0x5650384c && u8(20) === 0x2f) { // VP8L
        const size = data.getUint32(21, true)
        return checkSize((size & 16383) + 1, ((size >>> 14) & 16383) + 1)
      }
      if (chunk === 0x56503820 && le24(23) === 0x2a019d)
        return checkSize(data.getUint16(26, true) & 16383, data.getUint16(28, true) & 16383)
    }
    if (u16(0) === 0xffd8) {
      let i = 2
      while (i < data.byteLength && u8(i) === 0xff) {
        while (u8(i) === 0xff) i++
        const marker = u8(i++)
        if (marker === 0xda || marker === 0xd9) break
        if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker))
          return checkSize(u16(i + 5), u16(i + 3))
        const length = u16(i)
        if (length < 2) break
        i += length
      }
    }
    throw Error(invalid)
  }

  async function convert(file, active) {
    await inspect(file)
    if (!active()) return
    const image = await createImageBitmap(file)
    const canvas = document.createElement('canvas')
    try {
      if (!active()) return
      checkSize(image.width, image.height)
      const scale = Math.min(1, 1440 / Math.max(image.width, image.height))
      canvas.width = Math.max(1, Math.round(image.width * scale))
      canvas.height = Math.max(1, Math.round(image.height * scale))
      const ctx = canvas.getContext('2d')
      ctx.fillStyle = '#fff'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.imageSmoothingQuality = 'high'
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height)
      for (const quality of [0.93, 0.85, 0.74, 0.6, 0.45]) {
        const url = canvas.toDataURL('image/jpeg', quality)
        // 1.5 MiB becomes exactly 2 MiB of base64, excluding the URL prefix.
        if (url.startsWith(jpeg) && url.length - jpeg.length <= 2 * 1024 ** 2) return url
      }
      throw Error(invalid)
    } finally {
      image.close()
      canvas.width = canvas.height = 0
    }
  }

  function attach(host, initialImage, onChange) {
    const root = document.createElement('div')
    root.className = 'ar-ref'
    root.innerHTML = `
      <input type="file" hidden accept="image/png,image/jpeg,image/webp" aria-label="选择参考截图">
      <div class="ar-ref-box">
        <button type="button" class="ar-ref-open">
          <span class="ar-ref-picture">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M13 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7M3 16l5-5 4 4 3-3 6 6M19 2v6m-3-3h6"/>
              <circle cx="12" cy="8.5" r="1"/>
            </svg>
            <img alt="" hidden draggable="false">
          </span>
          <span class="ar-ref-copy"><strong></strong><small></small></span>
        </button>
        <button type="button" class="ar-ref-swap">更换</button>
        <button type="button" class="ar-ref-clear" title="移除参考截图" aria-label="移除参考截图">
          <svg width="17" height="17" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M6 18 18 6"/></svg>
        </button>
      </div>
      <p role="alert" class="ar-ref-error"></p>
      <dialog class="ar-ref-zoom" aria-label="预览参考截图">
        <div><strong>参考截图</strong><span></span><button type="button" aria-label="关闭截图预览">关闭</button></div>
        <img alt="参考截图">
      </dialog>`
    host.replaceChildren(root)
    const get = selector => root.querySelector(selector)
    const input = get('input'), box = get('.ar-ref-box'), open = get('.ar-ref-open')
    const thumb = get('.ar-ref-picture img'), title = get('.ar-ref-copy strong')
    const swap = get('.ar-ref-swap'), clear = get('.ar-ref-clear'), error = get('.ar-ref-error')
    const zoom = get('.ar-ref-zoom'), full = zoom.querySelector('img')
    const listeners = new AbortController()
    const listen = (node, event, fn) => node.addEventListener(event, fn, {signal: listeners.signal})
    let value = initialImage?.startsWith(jpeg) ? initialImage : null
    let pending = false, ticket = 0

    function draw() {
      box.classList.toggle('ar-ref-filled', !!value)
      box.setAttribute('aria-busy', String(pending))
      title.textContent = pending ? '正在处理截图…' : value ? '参考截图 · 点击放大' : '添加参考截图（可选）'
      open.title = value ? '放大参考截图' : '选择 PNG、JPEG 或 WebP 文件，最大 16 MB'
      get('.ar-ref-copy small').textContent = value
        ? '所有参赛者将收到同一张图。'
        : '点击选择、拖放或粘贴图片，各方案共用。'
      clear.hidden = swap.hidden = thumb.hidden = !value
      get('.ar-ref-picture svg').toggleAttribute('hidden', !!value)
      if (value) thumb.src = value
      else thumb.removeAttribute('src')
    }
    async function select(files) {
      if (!files.length || pending || zoom.open) return
      if (files.length !== 1) {
        error.textContent = '一次只能添加一张参考截图。'
        return
      }
      error.textContent = ''
      const id = ++ticket
      const active = () => id === ticket && !listeners.signal.aborted && root.isConnected
      pending = true
      draw()
      let result
      try {
        result = await convert(files[0], active)
      } catch (err) {
        if (active()) error.textContent = (err?.message?.startsWith('图片超过') || err?.message?.startsWith('截图尺寸'))
          ? err.message : invalid
      } finally {
        if (id === ticket) pending = false
      }
      if (!active()) return
      if (result) value = result
      draw()
      if (result) onChange(value)
    }
    listen(input, 'change', () => {
      const files = Array.from(input.files)
      input.value = ''
      select(files)
    })
    listen(open, 'click', () => {
      if (pending) return
      if (!value) return input.click()
      full.src = value
      zoom.showModal()
    })
    listen(full, 'load', () => { zoom.querySelector('span').textContent = full.naturalWidth + ' × ' + full.naturalHeight })
    listen(zoom, 'click', e => { if (e.target === zoom || e.target.closest('button')) zoom.close() })
    listen(zoom, 'close', () => { if (!zoom.open) full.removeAttribute('src') })
    listen(swap, 'click', () => { if (!pending) input.click() })
    listen(clear, 'click', () => {
      ticket++
      pending = false
      value = null
      error.textContent = ''
      draw()
      open.focus()
      onChange(null)
    })
    listen(box, 'dragover', e => {
      e.preventDefault()
      box.classList.add('ar-ref-drag')
    })
    listen(box, 'dragleave', e => {
      if (!box.contains(e.relatedTarget)) box.classList.remove('ar-ref-drag')
    })
    listen(box, 'drop', e => {
      e.preventDefault()
      box.classList.remove('ar-ref-drag')
      select(e.dataTransfer.files)
    })
    listen(host.closest('form') || host, 'paste', e => {
      const files = e.clipboardData?.files
      if (!files?.length || zoom.open || !root.isConnected) return
      e.preventDefault()
      select(files)
    })
    draw()
    return {
      busy: () => pending,
      dispose() {
        listeners.abort()
        ticket++
        pending = false
        value = null
        if (zoom.open) zoom.close()
        full.removeAttribute('src')
        thumb.removeAttribute('src')
        root.remove()
      }
    }
  }
  return {attach}
})();
