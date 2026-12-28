/* Comparison metrics are calculated locally from the artifacts and engine telemetry. */
const ArenaStats = (() => {
  const priceKey='agentarena-model-rates-usd-v1'
  const fields=['input','cached','output']
  const labels=['普通输入','缓存输入','输出']
  // Standard short-context API reference prices, USD per million tokens.
  // https://developers.openai.com/api/docs/pricing/  (input, cached input, output)
  const defaults=new Map([
    ['gpt-6.3-astra', [8,0.40,40]],
    ['gpt-6.2-sol',   [2,0.10,10]],
    ['gpt-6.1-terra', [1,0.05,5]],
    ['gpt-6-luna',    [0.10,0.01,0.50]],
    ['gpt-6.2-astra', [8,0.40,40]],
    ['gpt-6-astra',   [10,1,50]],
    ['gpt-6.1-sol',   [2,0.10,10]],
    ['gpt-6-sol',     [2,0.20,10]],
    ['gpt-5.6-sol',   [5,0.50,30]],
    ['gpt-5.6-terra', [2,0.20,12]],
    ['gpt-5.6-luna',  [0.20,0.02,1.20]],
    ['gpt-5.5',       [5,0.50,30]],
    ['gpt-5.4',       [2.50,0.25,15]]
  ])
  function defaultsFor(model){
    const id=String(model).trim().toLowerCase().replace(/^codex\s*·\s*/,'').replace(/-\d{4}-\d{2}-\d{2}$/,'')
    return defaults.get(id)
  }
  const number=x=>Number.isFinite(x)&&x>=0
  const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
  const count=n=>number(n)?n.toLocaleString('en-US'):'未报告'
  const seconds=n=>n>0&&n<10?'低于 0.01 秒':(n/1000).toLocaleString('en-US',{maximumFractionDigits:2})+' 秒'
  const usd=n=>n>0&&n<.000001?'低于 $0.000001':'$'+n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:6})
  let prices=new Map(), current, models=[]
  try{
    const saved=JSON.parse(localStorage.getItem(priceKey)||'[]')
    for(const [key,p] of saved) if(p&&fields.every(k=>number(p[k])||p[k]==null))prices.set(key,p)
  }catch{}
  function ratesFor(name){
    const base=defaultsFor(name),custom=prices.get(name)
    if(!base&&!custom)return null
    return Object.fromEntries(fields.map((k,i)=>[k,custom?.[k]??base?.[i]??null]))
  }
  function estimate(item){
    const u=item.usage,r=ratesFor(item.model)
    if(!r&&number(item.estimatedUSD))return item.estimatedUSD
    if(!u||!r||!number(u.input)||!number(u.output))return null
    const known=number(u.cached)
    if(!known&&u.input&&r.input!==r.cached)return null
    const cached=known?u.cached:0
    if(cached>u.input)return null
    const quantities=[u.input-cached,cached,u.output]
    if(quantities.some((n,i)=>n&&!number(r[fields[i]])))return null
    const cost=quantities.reduce((total,n,i)=>total+(n?n*r[fields[i]]:0),0)/1e6
    return number(cost)?cost:null
  }
  function info(label,value,help=''){
    return '<div><dt>'+label+'</dt><dd>'+value+(help?'<small>'+help+'</small>':'')+'</dd></div>'
  }
  const label=i=>i===current.items.length?'融合版':'ABC'[i]
  function card(item,i,generated){
    const html=String(item.html||'')
    const lines=html?html.split(/\r\n?|\n/).length-Number(/[\r\n]$/.test(html)):0
    const bytes=new TextEncoder().encode(html).length
    const u=item.usage,ms=item.ms,first=item.firstMs
    const name=label(i)
    let out='<article class="as-card"><div class="as-heading"><span>'+name+'</span><strong>'+escape(item.model||'未记录模型')+'</strong>'+(i<current.items.length&&current.pick===i?'<small>你的选择</small>':'')+'</div><dl>'
    if(generated){
      const local=item.billing==='local',cost=estimate(item)
      const desc=local?'本地推理，未计设备成本':item.billing==='subscription'?'使用订阅额度，未返回金额':item.billing==='api'?'按设置的 API 单价估算':'计费方式未知'
      const amount=local?'本地运行':!number(u?.input)||!number(u?.output)?'用量不全':cost===null?'待设置':usd(cost)
      out+=info('折算费用',amount,desc)
      if(!local&&number(item.paid))out+=info('账单实付',usd(item.paid),'手动录入')
      out+=info('总用时',number(ms)?seconds(ms):'未报告',number(first)?'首段 HTML '+seconds(first):'')
      if(u){
        const rate=ms>0&&number(u.output)?(u.output*1000/ms).toLocaleString('en-US',{maximumFractionDigits:1}):null
        out+=info('输入 token',count(u.input),'其中缓存 '+count(u.cached))
        out+=info('输出 token',count(u.output),rate?'全程平均 '+rate+' token/s':'')
      }else out+=info('Token 用量','未报告')
    }
    out+=info('HTML 代码',count(bytes)+' 字节','共 '+count(lines)+' 行')
    return out+'</dl></article>'
  }
  function editor(){
    const rows=models.map((name,i)=>{
      const p=ratesFor(name),base=defaultsFor(name)
      const reset=base?'<button type="button" data-rate-reset="'+i+'">恢复默认</button>':''
      return '<div class="as-model"><div class="as-name"><strong>'+escape(name)+'</strong>'+reset+'</div>'+fields.map((key,j)=>
        '<label>'+labels[j]+'<input type="number" name="rate-'+i+'-'+key+'" step="any" min="0" max="1000000000" inputmode="decimal" placeholder="'+(base?base[j]:'未设置')+'" value="'+(number(p?.[key])?p[key]:'')+'" aria-label="'+escape(name)+' '+labels[j]+'单价"></label>'
      ).join('')+'</div>'
    }).join('')
    return '<details class="as-editor"><summary>设置模型单价</summary><form data-stats-rates><p>单位为美元 / 百万 token。默认采用 OpenAI 标准短上下文参考价，可自行修改。免费填 0，留空使用默认值，无默认值则留空。 <a href="https://developers.openai.com/api/docs/pricing/" target="_blank" rel="noopener noreferrer">查看官方价格</a></p>'+rows+
      '<p>按普通输入、缓存输入和输出分别计价。输入总量包含缓存，缓存不会重复计费。单价只保存在当前浏览器，修改后会重新计算历史对局。</p><div><button class="primary" type="submit">保存并计算</button></div></form></details>'
  }
  function ledger(items,billable){
    const rows=items.map((item,i)=>!billable.includes(item)?'':'<label>'+label(i)+' · '+escape(item.model)+'<input type="number" name="paid'+i+'" min="0" max="10000000" step="any" inputmode="decimal" placeholder="没有单次账单请留空" value="'+(number(item.paid)?item.paid:'')+'"></label>').join('')
    return '<details class="as-editor"><summary>核对账单</summary><form data-stats-bill><p>仅在服务商提供对应账单时填写该次实付美元金额。订阅额度不等于零元，用量折算不会替代实付金额。留空可清除。</p>'+rows+'<button type="submit" class="primary">保存实付金额</button></form></details>'
  }
  function render(round){
    current=round
    if(!round||round.pick===undefined)return ''
    const items=round.mix?[...round.items,round.mix]:round.items
    const generated=items.map((item,i)=>i===round.items.length?!!(item.usage||item.billing||number(item.ms)):!['示例对局','本地导入'].includes(round.kind))
    const billable=items.filter((item,i)=>generated[i]&&item.billing!=='local')
    const includesMix=round.mix&&generated[round.items.length]&&round.mix.billing!=='local'
    models=[...new Set(billable.filter(item=>number(item.usage?.input)&&number(item.usage?.output)).map(item=>item.model))]
    const costs=billable.map(estimate),complete=costs.every(number)
    const subtotal=costs.reduce((acc,c)=>acc+(c||0),0)
    let total=''
    if(billable.length){
      const missing=billable.some(item=>!number(item.usage?.input)||!number(item.usage?.output))
      const value=complete?usd(subtotal):missing?'用量不全，暂无法合计':'请补全单价'
      total='<span>折算合计'+(includesMix?'（含融合）':'')+' <b>'+value+'</b></span>'
    }
    if(billable.some(x=>number(x.paid))){
      total+='<span>账单实付 · 手动录入 <b>'+(billable.every(x=>number(x.paid))?usd(billable.reduce((s,x)=>s+x.paid,0)):'未录全')+'</b></span>'
    }
    return '<div class="as-wrap"><div class="as-title"><h3>'+(generated.some(Boolean)?'用量与表现':'代码对比')+'</h3>'+total+'</div>'+
      '<div class="as-grid">'+items.map((item,i)=>card(item,i,generated[i])).join('')+'</div>'+
      (billable.length?'<div class="as-notes"><p>只计当前展示的生成结果，不含本地推理、失败重试和旧融合版。折算仅供比较，实付以账单为准。</p>'+(models.length?editor():'')+ledger(items,billable)+'</div>':'')+
      '<div class="as-message" role="status"></div></div>'
  }
  document.addEventListener('click',event=>{
    const button=event.target.closest('#stats [data-rate-reset]')
    if(!button)return
    const i=Number(button.dataset.rateReset),base=defaultsFor(models[i])
    if(!base)return
    fields.forEach((k,j)=>{button.form.elements['rate-'+i+'-'+k].value=base[j]})
    button.closest('#stats').querySelector('.as-message').textContent='已填回默认值，点击「保存并计算」后生效。'
  })
  document.addEventListener('submit',event=>{
    const form=event.target
    if(form.matches('#stats [data-stats-bill]')){
      event.preventDefault()
      const root=form.closest('#stats'),data=new FormData(form)
      ;[...current.items,current.mix].forEach((item,i)=>{
        const v=data.get('paid'+i)
        if(!item||v===null)return
        if(v!==''&&number(+v))item.paid=+v
        else delete item.paid
      })
      root.dispatchEvent(new CustomEvent('billchange'))
      root.innerHTML=render(current)
      root.querySelector('.as-message').textContent='已更新本局的账单记录。'
      return
    }
    if(!form.matches('#stats [data-stats-rates]'))return
    event.preventDefault()
    const root=form.closest('#stats'),data=new FormData(form)
    const bill=root.querySelector('[data-stats-bill]')?.closest('details')
    models.forEach((name,i)=>{
      const rates={},base=defaultsFor(name)
      fields.forEach((k,j)=>{
        const v=data.get('rate-'+i+'-'+k)
        rates[k]=v!==null&&v!==''&&number(+v)&&+v!==base?.[j]?+v:null
      })
      if(fields.some(k=>rates[k]!==null))prices.set(name,rates)
      else prices.delete(name)
    })
    let notice='单价已保存，费用已重新计算。'
    try{localStorage.setItem(priceKey,JSON.stringify([...prices]))}
    catch{notice='浏览器存储不可用，本次单价仅在当前页面生效。'}
    root.innerHTML=render(current)
    if(bill)root.querySelector('[data-stats-bill]').closest('details').replaceWith(bill)
    root.querySelector('[data-stats-rates]').closest('details').open=true
    root.querySelector('.as-message').textContent=notice
    root.querySelector('summary')?.focus({preventScroll:true})
  })
  function shortCost(item){
    if(item.billing==='local')return '本地运行'
    if(!number(item.usage?.input)||!number(item.usage?.output))return '用量不全'
    const amount=estimate(item)
    return amount===null?'待设置单价':usd(amount)
  }
  return {render,shortCost}
})()
