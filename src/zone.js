const ArenaZone = (() => {
  let serial = 0
  const clamp = (x, end = 1) => Math.max(0, Math.min(end, x))
  function attach(host, onChange, initial = []) {
    const frame = host.querySelector('iframe')
    const layer = document.createElement('div')
    layer.className = 'az-surface'
    layer.tabIndex = 0
    layer.setAttribute('role', 'group')
    layer.setAttribute('aria-label', '点击或拖动框选，回车添加居中选区。可移动选区，按住 Shift 可重叠框选。')
    const message = document.createElement('span')
    message.className = 'az-message'
    message.setAttribute('role', 'status')
    layer.append(message)
    host.append(layer)
    const list = [], nodes = new Map()
    let drag = null, width = 0, height = 0, timer, disposed = false
    function nextId() {
      let id
      do { id = 'z' + (++serial) } while (list.some(r => r.id === id))
      return id
    }
    for (const r of initial) {
      if (!r || ![r.x, r.y, r.w, r.h].every(Number.isFinite) || r.w <= 0 || r.h <= 0) continue
      const w = clamp(r.w), h = clamp(r.h)
      const id = typeof r.id === 'string' && r.id && !list.some(z => z.id === r.id) ? r.id : nextId()
      list.push({id, x: clamp(r.x, 1 - w), y: clamp(r.y, 1 - h), w, h})
      if (list.length === 4) break
    }
    function makeNode(id) {
      const box = document.createElement('div'), tag = document.createElement('div')
      box.className = 'az-box'
      box.innerHTML = '<span class="az-grip"></span>'
      tag.className = 'az-tag'
      tag.innerHTML = '<button type="button" class="az-number"></button><button type="button" class="az-delete"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 4l8 8M4 12l8-8"/></svg></button>'
      box.dataset.zoneId = tag.dataset.zoneId = id
      const number = tag.firstElementChild, del = tag.lastElementChild
      del.addEventListener('click', () => remove(id))
      layer.append(box, tag)
      const node = {box, tag, number, del}
      nodes.set(id, node)
      return node
    }
    function draw() {
      const visible = drag?.preview ? (drag.add ? [...list, drag.preview] : list.map(r => r.id === drag.preview.id ? drag.preview : r)) : list
      for (const [id, n] of nodes) {
        if (visible.some(r => r.id === id)) continue
        n.box.remove()
        n.tag.remove()
        nodes.delete(id)
      }
      // Keep the combined number and delete controls visible even for tiny or overlapping boxes.
      const placed = []
      visible.forEach((r, index) => {
        const n = nodes.get(r.id) || makeNode(r.id)
        const x = r.x * width, y = r.y * height, w = r.w * width, h = r.h * height
        Object.assign(n.box.style, {left:x+'px', top:y+'px', width:w+'px', height:h+'px'})
        n.box.classList.toggle('az-active', drag?.preview?.id === r.id)
        if (n.number.textContent !== String(index + 1)) {
          n.number.textContent = index + 1
          n.number.title = '移动选区 ' + (index + 1) + '，也可用方向键微调'
          n.number.setAttribute('aria-label', n.number.title)
          n.del.title = '删除选区 ' + (index + 1)
          n.del.setAttribute('aria-label', n.del.title)
        }
        const left = clamp(x + 4, width - 48), top = clamp(y + 4, height - 26)
        let best = Infinity, location = [left, top]
        for (let row = -3; row <= 3; row++) {
          for (let col = -3; col <= 3; col++) {
            const a = clamp(left + col * 51, width - 48), b = clamp(top + row * 29, height - 26)
            const distance = (a-left)**2 + (b-top)**2
            if (distance >= best || placed.some(([l,t]) => Math.abs(l-a)<50 && Math.abs(t-b)<28)) continue
            best = distance
            location = [a,b]
          }
        }
        placed.push(location)
        n.tag.style.left = location[0]+'px'
        n.tag.style.top = location[1]+'px'
      })
    }
    function sync() {
      if (disposed) return
      const f = frame.getBoundingClientRect(), parent = host.getBoundingClientRect()
      width = f.width
      height = f.height
      Object.assign(layer.style, {
        left:(f.left - parent.left - host.clientLeft + host.scrollLeft)+'px',
        top:(f.top - parent.top - host.clientTop + host.scrollTop)+'px',
        width:width+'px', height:height+'px'
      })
      draw()
    }
    const observer = new ResizeObserver(sync)
    observer.observe(host)
    observer.observe(frame)
    const transform = new MutationObserver(sync)
    transform.observe(frame, {attributes:true, attributeFilter:['style','class']})
    function notify() {
      draw()
      onChange(list.map(r => ({...r})))
    }
    function limit() {
      if (list.length < 4) return false
      message.textContent = '最多 4 个选区，删除后可重新框选'
      clearTimeout(timer)
      timer = setTimeout(() => { message.textContent = '' }, 2200)
      return true
    }
    function point(e) {
      const rect = layer.getBoundingClientRect()
      return [clamp((e.clientX-rect.left)/rect.width), clamp((e.clientY-rect.top)/rect.height)]
    }
    function around(id, x, y) {
      return {id, x:clamp(x-.16,.68), y:clamp(y-.14,.72), w:.32, h:.28}
    }
    function move(r, dx, dy) {
      return {...r, x:clamp(r.x+dx,1-r.w), y:clamp(r.y+dy,1-r.h)}
    }
    function follow(e) {
      if (!drag || e.pointerId !== drag.pointer) return
      const [x,y] = point(e), {x0,y0,base,id} = drag
      const dx = x-x0, dy = y-y0
      const mw = Math.min(1,14/width), mh = Math.min(1,14/height)
      if (!drag.preview && Math.hypot(dx*width,dy*height)<4) return
      if (drag.add) {
        const w = Math.max(mw, Math.abs(dx)), h = Math.max(mh, Math.abs(dy))
        drag.preview = {id, x:clamp(Math.min(x,x0),1-w), y:clamp(Math.min(y,y0),1-h), w,h}
      } else if (drag.resize) {
        drag.preview = {...base, w:clamp(Math.max(mw,base.w+dx),1-base.x), h:clamp(Math.max(mh,base.h+dy),1-base.y)}
      } else drag.preview = move(base,dx,dy)
      draw()
    }
    function cancel() {
      if (!drag) return
      const pointer = drag.pointer
      drag = null
      if (layer.hasPointerCapture(pointer)) layer.releasePointerCapture(pointer)
      draw()
    }
    layer.addEventListener('pointerdown', e => {
      if (drag || e.button !== 0 || !e.isPrimary || e.target.closest('.az-delete')) return
      e.preventDefault()
      const target = e.target.closest('[data-zone-id]')
      const base = !e.shiftKey && target && list.find(r => r.id === target.dataset.zoneId)
      if (!base && limit()) return
      const [x0,y0] = point(e)
      drag = {x0,y0,base,pointer:e.pointerId,add:!base,id:base?.id || nextId(),resize:e.target.classList.contains('az-grip')}
      ;(base ? nodes.get(base.id).number : layer).focus({preventScroll:true})
      layer.setPointerCapture(e.pointerId)
    })
    layer.addEventListener('pointermove', follow)
    layer.addEventListener('pointerup', e => {
      if (!drag || e.pointerId !== drag.pointer) return
      follow(e)
      const {id, x0, y0, add, preview} = drag
      drag = null
      if (add) list.push(preview || around(id,x0,y0))
      else if (preview) Object.assign(list.find(r => r.id === id),preview)
      else return
      notify()
    })
    layer.addEventListener('lostpointercapture', e => { if (e.pointerId === drag?.pointer) cancel() })
    layer.addEventListener('pointercancel', e => { if (e.pointerId === drag?.pointer) cancel() })
    layer.addEventListener('keydown', e => {
      if (drag) {
        if (e.key === 'Escape') { e.preventDefault(); cancel() }
        return
      }
      if (e.target === layer && ['Enter',' '].includes(e.key)) {
        e.preventDefault()
        if (e.repeat || limit()) return
        const r = around(nextId(),.5,.5)
        list.push(r)
        notify()
        nodes.get(r.id)?.number.focus({preventScroll:true})
        return
      }
      const id = e.target.closest('[data-zone-id]')?.dataset.zoneId
      const r = list.find(item => item.id === id)
      if (!r) return
      if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); remove(id); return }
      const delta = {ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key]
      if (!delta) return
      e.preventDefault()
      const step = e.shiftKey ? .05 : .01
      Object.assign(r,move(r,delta[0]*step,delta[1]*step))
      notify()
    })
    function remove(id) {
      if (disposed) return
      cancel()
      const i = list.findIndex(r => r.id === id)
      if (i < 0) return
      list.splice(i,1)
      message.textContent = ''
      notify()
    }
    sync()
    return {
      remove,
      clear() {
        if (disposed) return
        cancel()
        list.length = 0
        message.textContent = ''
        notify()
      },
      dispose() {
        disposed = true
        observer.disconnect()
        transform.disconnect()
        clearTimeout(timer)
        cancel()
        layer.remove()
        nodes.clear()
      }
    }
  }
  return {attach}
})();
