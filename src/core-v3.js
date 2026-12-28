'use strict'
const $ = s => document.querySelector(s)
const icons = {
 crop:'M3 8V4h5m8 0h5v4m0 8v4h-5m-8 0H3v-4M8 9h8v6H8Z',
 photo:'M4 4h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1M3 16l5-5 4 4 4-5 5 6M9 8h.01',
 battle:'M3 3h4l14 14-4 4L3 7z M14 20l6-6M15 7l4-4h2v4l-4 4M8 14l-5 5 2 2 5-5M4 14l6 6',
 history:'M3 5v6h6 M3 11a9 9 0 1 1 2 7 M12 7v5l3 2',
 trophy:'M7 3h10v7a5 5 0 0 1-10 0z M7 5H3v2q0 5 5 5M17 5h4v2q0 5-5 5M12 15v5M8 21h8',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9 9a3 3 0 1 1 4 3q-1 .5-1 2M12 17h.01',
 plus:'M5 12h14M12 5v14', x:'M6 6l12 12M18 6 6 18',edit:'M4 16 16 4a2.83 2.83 0 0 1 4 4L8 20l-5 1zM14 6l4 4',
 desktop:'M4 4h16q2 0 2 2v9q0 2-2 2H4q-2 0-2-2V6q0-2 2-2ZM12 17v4M8 21h8',
 phone:'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2ZM11 19h2',
 terminal:'M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2ZM6 9l3 3-3 3M12 15h5',
 code:'M7 7l-5 5 5 5m10-10 5 5-5 5m-3-13-4 16',expand:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
 lock:'M7 10V8a5 5 0 0 1 10 0v2M6 10h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2M12 14v3',
 heart:'M12 21 4 13C-3 5 7 0 12 7c5-7 15-2 8 6z',
 tie:'M5 9h14M5 15h14',download:'M12 3v12M7 10l5 5 5-5M4 16v4h16v-4',
 mix:'M4 5h2q3 0 6 7t6 7h3m-3-3 3 3-3 3M4 19h2q2 0 4-4m4-6q2-4 4-4h3m-3-3 3 3-3 3',
 check:'M4 12l5 5 11-11', copy:'M9 9h12v12H9zM5 15H3V3h12v2'
}
const ic = (name,size=18) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[name]}"/></svg>`
document.querySelectorAll('[data-i]').forEach(el=>el.outerHTML=ic(el.dataset.i,el.dataset.i==='terminal'?22:18))
const esc = s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const ABC='ABCD'
const styleNames={clean:'极简分栏',bold:'沉浸海报',grid:'模块网格',print:'复古刊物',auto:'自由'}
const modeNames={creative:'创意赛',match:'还原赛',cost:'性价比赛'}
const art={
 clean:'Design a light, warm-white, premium editorial split screen. Left 40% is bold but restrained left-aligned typography with compact black pill CTA. Right 60% is a large detailed product illustration with delicate shadows. Airy space, 1 subtle accent. No cards or huge background letters.',
 bold:'Design a striking full-bleed near-black immersive poster. The hero artwork floats centered over huge uppercase colored lettering stretching across the entire width, with electric rim light and saturated accent color. Place description and CTA at opposing bottom corners. No split text-left/product-right layout. No card grid.',
 grid:'Build a bright asymmetric modular bento grid with multiple distinct rounded panels of unequal sizes. Use a main feature tile and separate tiles for the product, a key number, and a vivid lime call to action. Use strong geometric typography. Never use a single split hero.',
 print:'Design a retro broadsheet cover. Center a wide, beautiful serif masthead above a hand-drawn graphic and caption columns below. Use ochre paper, expressive red ink, stamp-shaped CTA, thin double rules. No modern split layout or rounded cards.'
}
function direction(item,prompt){
 if(item.mode==='creative')return prompt+'\nCreative challenge: use the reference as a source of subject, content and intent only. Ignore its palette and composition, and reinterpret visually. Retain explicit functional requirements. Mandatory art direction: '+art[item.style]+' Do not mention the challenge, art direction, model, or variant. On narrow screens adapt the composition for usability.'
 if(item.mode==='match')return prompt+'\nReconstruction: prioritize fidelity to the supplied reference. Match relative positions, type scale, color, spacing, and visual hierarchy. Preserve functionality. Do not identify the model.'
 if(item.mode==='cost')return prompt+'\nImplement the brief with working controls in concise standalone HTML. Target at most 1200 output tokens. Do not identify the model.'
 return prompt
}
let nextMode='creative'
const btn=(act,label,icon='',cls='outline',attr='')=>`<button type="button" class="${cls}" data-act="${act}" ${attr}>${icon?ic(icon):''}${label}</button>`
const tiny=(act,title,icon)=>btn(act,'',icon,'icon',`title="${title}" aria-label="${title}"`)
const dialog=$('#modal'), inside=$('#inside')
let timer
function toast(msg){clearTimeout(timer);$('#toast').textContent=msg;$('#toast').classList.add('on');timer=setTimeout(()=>$('#toast').classList.remove('on'),3100)}
function show(title,content,wide=false){
 dialog.style.maxWidth='';dialog.style.width=''
 dialog.classList.toggle('wide',wide)
 $('h2').textContent=title;inside.innerHTML=content
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
dialog.addEventListener('close',()=>{if(!dialog.open)inside.replaceChildren()})
dialog.addEventListener('click',e=>{if(e.target===dialog&&(e.clientX<dialog.getBoundingClientRect().left||e.clientX>dialog.getBoundingClientRect().right))dialog.close()})
let models=[],codexChoices=[], connected=false, round, mobile=false, saved=[], historyKey='agentarena-v1', job=null
let vision=[],picker=null,draftImage=null,sessionImage=null
dialog.addEventListener('close',()=>{if(!dialog.open){picker?.dispose();picker=null;draftImage=null}})
try{saved=JSON.parse(localStorage.getItem(historyKey)||'[]');if(!Array.isArray(saved))saved=[]}catch{}
const offline=location.protocol==='file:'||!!window.ARENA_OFFLINE
async function scan(){
 if(!offline)try{
  const res=await fetch('/api/engines',{signal:AbortSignal.timeout(9000)})
  const info=await res.json()
  codexChoices=info.codexModels||[]
  models=[...(info.codex?['codex']:[]),...info.ollama.map(m=>'ollama:'+m)]
  vision=[...(info.codex?['codex']:[]),...(info.vision||[]).map(m=>'ollama:'+m)]
  connected=true
 }catch{connected=false;models=[];vision=[]}
 $('#picture').hidden=!vision.length
 $('#status').classList.toggle('online',!!models.length)
 const total=models.length+(models.includes('codex')?Math.max(0,codexChoices.length-1):0)
 $('#status b').textContent=total?'已发现 '+total+' 个模型':connected?'未连接模型':location.protocol==='file:'?'离线模式':'在线体验'
}
const scanning=scan()
$('#stats').addEventListener('billchange',()=>save())
function save(){
 saved=[round,...saved.filter(r=>r.id!==round.id)].slice(0,20)
 for(let n=saved.length;n>=1;n--){
  try{localStorage.setItem(historyKey,JSON.stringify(saved.slice(0,n)));saved=saved.slice(0,n);return}
  catch(e){if(e.name!=='QuotaExceededError')break}
 }
 toast('浏览器无法保存此对局，请及时导出作品')
}
const hasResult=()=>round?.pick!==undefined
function start(kind,prompt,items,shuffle=true,image=null){
 if(shuffle)for(let i=items.length-1;i>0;i--){
  const j=Math.floor(crypto.getRandomValues(new Uint32Array(1))[0]/4294967296*(i+1))
  ;[items[i],items[j]]=[items[j],items[i]]
 }
 sessionImage=image
 round={id:Date.now(),kind,prompt,items,fromImage:!!image,mode:items[0]?.mode,sampleKey:items[0]?.sampleKey}
 dialog.close();mobile=false;render();window.scrollTo({top:0})
}
function sample(){switchExample('coffee')}
initGallery()
const resize=new ResizeObserver(entries=>{
 for(const {target:box} of entries){
  const f=box.querySelector('iframe');if(!f)continue
  const phone=box.classList.contains('mobile'),w=box.clientWidth,h=box.clientHeight
  const fw=phone?390:1080,fh=phone?844:640
  const scale=phone?Math.min((w-34)/fw,(h-34)/fh):Math.min(w/fw,h/fh)
  if(scale<=0)continue
  Object.assign(f.style,{width:fw+'px',height:(phone?fh:Math.ceil(h/scale))+'px',transform:'scale('+scale+')',left:(w-fw*scale)/2+'px',top:phone?(h-fh*scale)/2+'px':'0px'})
 }
})
function mount(box,item,partial=false){
 const f=document.createElement('iframe')
 f.title='网页预览 '+box.dataset.frame
 const imported=partial||round.kind==='本地导入'&&Number(box.dataset.frame)<round.items.length
 f.setAttribute('sandbox',imported?'':'allow-scripts')
 f.referrerPolicy='no-referrer'
 const csp="default-src 'none'; img-src data: blob:; font-src data:; style-src 'unsafe-inline'; script-src "+(imported?"'none'":"'unsafe-inline'")+"; form-action 'none'; base-uri 'none'; object-src 'none'; frame-src 'none';"
 f.srcdoc='<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="'+csp+'"><!--arena-->'+item.html.replace(/<!doctype[^>]*>|<meta\b[^>]*http-equiv[^>]*>/ig,'')
 if(!imported)f.srcdoc+='<script>document.addEventListener("click",function(e){const b=e.target.closest("button");if(b&&b.form&&b.form.method==="dialog"&&b.type==="submit"&&b.closest("dialog")){e.preventDefault();b.closest("dialog").close(b.value)}})<\/script>'
 // The new iframe needs its own initial scale even if the viewport didn't change.
 resize.unobserve(box);box.classList.toggle('mobile',mobile);box.replaceChildren(f);resize.observe(box)
}
function card(i){
 const item=round.items[i], letter=ABC[i],revealed=hasResult(), won=round.pick===i
 const detail=[item.style&&styleNames[item.style],item.ms&&(item.ms/1000).toFixed(1)+' s'].filter(Boolean).join(' · ')
 const ready=item.html
 const name=revealed?item.model:'方案 '+letter
 const actions=ready?(revealed?tiny('code'+i,'查看源码','code'):'')+tiny('full'+i,'放大预览','expand'):''
 const status=item.error?`<div class="loading"><strong>生成未完成</strong>${esc(item.error)}${btn('retry'+i,'重新生成')}</div>`:'<div class="loading"><div class="spinner"></div>正在生成网页…<span class="muted" data-wait="'+i+'">生成可能需要几分钟</span></div>'
 const result=won?'<span class="chosen">'+ic('trophy')+'你的选择</span>':'<span class="muted">'+(round.pick===-1?'平局':'备选方案')+'</span>'
 return `<article class="panel ${'abc'[i]} ${won?'win':''}"><div class="panelhead"><div class="meta"><span class="letter">${letter}</span><strong title="${esc(name)}">${esc(name)}</strong><span class="sub">${revealed?esc(detail):ic('lock',13)+' 身份隐藏'}</span></div><div class="tools">${actions}</div></div>
 <div class="frame" data-frame="${i}">${ready?'':status}</div>
 <div class="foot">${revealed?result+btn('save'+i,'导出 HTML','download'):btn('vote'+i,'选 '+letter+' <kbd>'+(i+1)+'</kbd>','heart','vote',round.items.every(x=>x.html)?'':'disabled')}</div></article>`
}
function render(){
 if(!round)return
 document.querySelectorAll('#stage .frame').forEach(x=>resize.unobserve(x))
 $('#prompt').toggleAttribute('data-verbatim',['本地导入','AI 对局'].includes(round.kind))
 $('#prompt').textContent=round.prompt;$('#tag').textContent=modeNames[round.mode]||round.kind
 $('#viewref').hidden=!sessionImage
 if(sessionImage)$('#viewref img').src=sessionImage
 else $('#viewref img').removeAttribute('src')
 const compare=round.mode==='match'&&!!sessionImage
 const pinned=compare?'<aside class="original"><div class="panelhead"><strong>'+ic('photo')+'参考原图</strong>'+tiny('viewref','放大原图','expand')+'</div><button class="refShot" data-act="viewref" title="放大原图"><img alt="待还原的参考原图"></button><div class="foot">对照构图、文字和细节</div></aside>':''
 $('#stage').classList.toggle('three',round.items.length===3||compare)
 $('#stage').classList.toggle('four',round.items.length===3&&compare)
 $('#stage').innerHTML=pinned+round.items.map((_,i)=>card(i)).join('')+(round.items.length===2&&!compare?'<div class="vs">VS</div>':'')
 if(compare)$('#stage .original img').src=sessionImage
 document.querySelectorAll('#stage .frame').forEach((b,i)=>{if(round.items[i].html)mount(b,round.items[i]);else if(round.items[i].partial)paint(b,round.items[i])})
 renderState()
}
function renderState(){
 const busy=round.items.some(x=>!x.html),done=hasResult(),sampleRound=round.kind==='示例对局'
 updateLaunch(busy,done)
 const root=$('#stats')
 if(root._round!==round||root._pick!==round.pick||root._mix!==round.mix){
  root.innerHTML=ArenaStats.render(round);root._round=round;root._pick=round.pick;root._mix=round.mix
 }
 updateCosts()
 renderFusionResult()
 const n=round.items.length
 const tie=btn('tie','平局 <kbd>'+(n+1)+'</kbd>','tie','soft')
 const remix=btn('mix',round.mix?'查看融合版 '+ABC[n]:'按项融合','mix','outline')
 const zones=btn('zones','框选融合','crop','primary')
 const again=sampleRound?btn('next','下一组示例','history','soft'):btn('again','再来一局','history','soft')
 $('#action').innerHTML=busy?btn('abort','结束本局','x'):
   (done?again:tie)+(done&&round.kind==='AI 对局'?btn('metrics','用量与表现','trophy'):'')+remix+zones
 document.querySelectorAll('#views button').forEach(b=>b.classList.toggle('active',b.dataset.act===(mobile?'phone':'desktop')))
}
function vote(pick){
 if(!round||hasResult()||pick>=round.items.length||round.items.some(x=>!x.html)||dialog.open)return
 round.pick=pick;save()
 // Keep the user's position and interactive state inside both previews.
 document.querySelectorAll('.panel').forEach((panel,i)=>{
  const template=document.createElement('template');template.innerHTML=card(i)
  panel.className=template.content.firstElementChild.className
  for(const key of ['.panelhead','.foot'])panel.querySelector(key).replaceWith(template.content.querySelector(key))
 })
 renderState()
}
function updateCosts(){
 if(round?.mode!=='cost'||!hasResult())return
 document.querySelectorAll('#stage .panel').forEach((panel,i)=>{
  let block=panel.querySelector('.price-line')
  if(!block){
   block=document.createElement('div');block.className='price-line'
   panel.querySelector('.foot').before(block)
  }
  const item=round.items[i]
  block.innerHTML='<span>折算费用 <b>'+esc(ArenaStats.shortCost(item))+'</b></span><span>用时 <b>'+(Number.isFinite(item.ms)?(item.ms/1000).toFixed(1)+' 秒':'未报告')+'</b></span>'
 })
}
$('#stats').addEventListener('submit',()=>queueMicrotask(updateCosts))
function download(data,name,type='text/html'){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:type+';charset=utf-8'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
function getItem(i){return i===round.items.length?round.mix:round.items[i]}
function showPage(i){
 show((i===round.items.length?'融合版':'方案 '+ABC[i])+' · '+(mobile?'手机预览':'桌面预览'),'<div class="frame" data-frame="'+i+'"></div>',true)
 mount($('#inside .frame'),getItem(i))
}
function source(i){
 show('方案 '+ABC[i]+' · HTML',`<div class="row">${btn('copy'+i,'复制源码','copy')}${btn('save'+i,'导出 HTML','download')}</div><pre>${esc(getItem(i).html)}</pre>`,true)
}
function info(){
 show('生成环境',`<div class="stack"><p>${connected?'已连接本机 AgentArena 服务。':'当前为离线体验版。解压完整版，双击 Start.cmd 可连接本机模型。'}</p>
 ${models.map(m=>'<p>'+esc(m==='codex'?'Codex · 已登录'+(codexChoices.length?' · '+ArenaLocale.t('融合模型')+' / '+codexChoices.join(', '):''):m.replace('ollama:','Ollama · '))+'</p>').join('')}
 <p class="muted">列表显示已发现的模型，实际可用性取决于运行环境。Codex 会将需求发送给模型服务，使用你的账号额度。Ollama 运行在本机。</p>
 ${connected?btn('scan','刷新列表','history'):btn('import','导入网页','plus')}</div>`)
}
function help(){
 show('3+1 怎么玩？',`<div class="stack"><p><b>三种比赛</b><br>创意赛看同题不同设计，点示例可直接体验。还原赛可打开参考图比细节。性价比赛先投票，再核对时间、用量和费用。后两项使用同一组实测回放，切换不扣费。</p>
 <p><b>盲选</b><br>点击页面里的按钮试用，切换桌面或手机预览。用数字键 1、2、3 选择对应方案，下一个数字表示平局。投票才会揭晓身份。</p>
 <p><b>融合工坊</b><br>选择组件或框选区域，先看本地预览。完整版可选 Codex 或 Ollama 生成。导出 HTML 可打开网页，下载说明仅保存要求和源码。</p>
 <p><b>用自己的需求开赛</b><br>在「新建对局」套用示例或输入需求，选择两到三方。可上传参考图，也可以直接导入可信的单文件 HTML 对比。</p>
 <p class="muted">历史只保存在当前浏览器，最多 20 局。空间不足会优先保留新记录。仅导入可信文件，导入页预览禁用脚本。</p>
 ${btn('demo','试试咖啡点单','battle','primary')}</div>`)
}
function list(){
 show('历史对局',saved.length?`<p class="muted">仅保存在当前浏览器 · 最近 ${saved.length} 局</p>`+saved.map((r,i)=>`<div class="item"><span><b${['本地导入','AI 对局'].includes(r.kind)?' data-verbatim':''}>${esc(r.prompt)}</b><small class="muted">${new Date(r.id).toLocaleDateString(ArenaLocale.lang)} · ${esc(r.kind)} · ${r.pick===undefined?'未投票':r.pick<0?'平局':'选了 '+ABC[r.pick]}${r.mix?' · 已融合':''}</small></span>${btn('open'+i,'查看')}</div>`).join(''):'<p>完成第一次投票后，对局将保存在这里。</p>')
}
function rank(){
 const counts=new Map()
 for(const r of saved.filter(r=>r.kind==='AI 对局'&&r.pick!==undefined)){
  r.items.forEach((item,i)=>{
   const name=item.model+' / '+(modeNames[item.mode]||'常规')+' · '+styleNames[item.style]
   const c=counts.get(name)||{n:0,w:0,t:0}
   c.n++;if(r.pick===i)c.w++;if(r.pick===-1)c.t++
   counts.set(name,c)
  })
 }
 const rows=[...counts].sort((a,b)=>b[1].w/b[1].n-a[1].w/a[1].n||b[1].n-a[1].n)
 show('我的排行榜',`<p class="muted">仅统计历史中的 AI 对局，按模型与风格组合计算。胜率 = 胜场 ÷ 出场次数，平局只计出场。</p><div><div class="stat"><span>模型 / 风格</span><span>出场</span><span>胜 / 平</span><span>胜率</span></div>`+rows.map(([name,c])=>`<div class="stat"><span>${esc(name)}</span><span>${c.n}</span><span>${c.w} / ${c.t}</span><span>${Math.round(c.w/c.n*100)}%</span></div>`).join('')+`</div><div class="stack">${rows.length?'':'<p style="margin-top:15px">还没有 AI 对局。示例和导入的作品不参与排名。</p>'}${btn('new','新建对局','plus','primary','style="margin-top:12px"')}</div>`)
}
let draft=''
function setup(local=false,previous=null){
 picker?.dispose();picker=null
 const modelOpts=models.map(m=>`<option value="${esc(m)}">${esc(m==='codex'?'Codex':m.substring(7))}</option>`).join('')
 const fields=[0,1,2].map(i=>local?`<div class="field stack"><label>作品 ${i+1}<input type="file" accept=".html,.htm" name="file${i}" required></label><input aria-label="作者或模型 ${i+1}" name="name${i}" maxlength="50" placeholder="揭晓名称（默认文件名）"></div>`:
 `<div class="field stack"><label>参赛者 ${i+1}<select name="model${i}">${modelOpts}</select></label><label>设计方向<select name="style${i}">${Object.entries(styleNames).map(([k,v])=>`<option value="${k}" ${k===['clean','bold','grid'][i]?'selected':''}>${v}</option>`).join('')}</select></label></div>`).join('')
 const available=local||!!models.length
 show('新建对局',`<form id="battle"><div class="seg">${btn('generate','AI 生成','battle',local?'':'active')}${btn('import','导入 HTML','code',local?'active':'')}</div>
 ${!local&&available?'<div id="modes"><div class="seg">'+Object.entries(modeNames).map(([m,label])=>'<button type="button" data-mode="'+m+'">'+label+'</button>').join('')+'</div><p class="muted" id="modeHint"></p></div>':''}
 <div class="brief-picks"><b>套用需求</b>${Object.entries(examples).map(([k,v])=>'<button type="button" data-fill="'+k+'">'+v.title+'</button>').join('')}</div>
 <label>网页需求<textarea name="prompt" required maxlength="3500" placeholder="例如：为一家独立咖啡店设计首页，提供豆单和预约入口。">${esc(draft)}</textarea></label>
 ${!local&&available?'<div id="upload"></div>':''}
 ${available?'<div class="countPick"><b>参赛方案</b><div class="seg"><button type="button" data-size="2">2 份</button><button type="button" data-size="3">3 份</button></div><small class="muted"></small></div><div class="row fields">'+fields+'</div>':'<p>需要本机生成服务。请解压完整版并双击 Start.cmd，或切换至「导入 HTML」进行离线盲选。</p>'}
 <p class="muted">${local?'请选择可信的单文件 HTML，每份最多 240 KB。预览会禁用脚本，投票前隐藏名称。':'每份方案各生成一次，随机排序。使用 Codex 会发送需求与所选截图，并消耗账号额度。截图不写入对局历史。'}</p>
 <p class="error"></p>
 ${available?'<button class="primary" type="submit">'+ic('battle')+'开始盲选</button>':btn('import','导入网页','plus','primary')}</form>`)
 const form=$('#battle')
 let qty=2
 const inputs=Array.from(form.querySelectorAll('select[name^=model]'))
 const notice=()=>{
  if(!inputs.length)return
  const values=inputs.slice(0,qty).map(x=>x.value)
  const duplicates=new Set(values).size!==qty
  const tip=form.querySelector('.countPick small')
  tip.textContent=nextMode==='match'&&duplicates?'同一模型重复参赛，每份单独计用量':'本次生成 '+qty+' 份网页'
  tip.classList.toggle('repeat',nextMode==='match'&&duplicates)
 }
 function preferDifferent(){
  if(nextMode!=='creative'){
   const options=nextMode==='match'||draftImage?vision:models
   inputs.forEach((el,i)=>{if(options[i])el.value=options[i]})
  }
  notice()
 }
 inputs.forEach(el=>el.addEventListener('change',notice))
 const chooseQty=n=>{
  qty=n
  form.querySelectorAll('.field').forEach((field,i)=>{
   field.hidden=i>=n
   field.querySelectorAll('select,input').forEach(el=>el.disabled=field.hidden)
  })
  for(const b of form.querySelectorAll('[data-size]')){
   b.classList.toggle('active',Number(b.dataset.size)===n);b.setAttribute('aria-pressed',String(Number(b.dataset.size)===n))
  }
  if(form.querySelector('.countPick small'))form.querySelector('.countPick small').textContent=local?'':('本次生成 '+n+' 份网页')
  notice()
  form.classList.toggle('trio',n===3)
  dialog.style.maxWidth=n===3?'min(94vw,760px)':''
  dialog.style.width=n===3?'min(94vw,760px)':''
  form.querySelector('.error').textContent=''
 }
 form.querySelectorAll('[data-size]').forEach(b=>b.onclick=()=>chooseQty(Number(b.dataset.size)))
 form.querySelectorAll('[data-fill]').forEach(b=>b.onclick=()=>{
  form.elements.prompt.value=ArenaLocale.t(examples[b.dataset.fill].prompt)
  form.elements.prompt.focus()
  form.querySelector('.error').textContent=''
 })
 chooseQty(previous?.length===3?3:2)
 if($('#upload')){
  const toggleMode=m=>{
   nextMode=m
   for(const b of document.querySelectorAll('[data-mode]')){
    b.classList.toggle('active',b.dataset.mode===m)
    b.setAttribute('aria-pressed',String(b.dataset.mode===m))
   }
   $('#modeHint').textContent={creative:'同一主题，不同构图。参考图只提供内容线索。',match:'使用同一张截图与相同要求，比较还原程度。',cost:'不同模型使用同一要求与输出目标，投票后比较耗时、用量与费用。'}[m]
   document.querySelectorAll('#battle select[name^=style]').forEach(el=>{
    el.closest('label').hidden=m!=='creative'
    el.querySelector('[value="auto"]').hidden=true
   })
   preferDifferent()
   $('#battle .error').textContent=''
  }
  document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>toggleMode(b.dataset.mode))
  toggleMode(nextMode)
  const refresh=(img)=>{
   draftImage=img
   const controls=$('#battle')
   controls.querySelector('.error').textContent=''
   for(const el of controls.querySelectorAll('select[name^=model]')){
    for(const opt of el.options){
     opt.disabled=!!img&&!vision.includes(opt.value)
     opt.textContent=(opt.value==='codex'?'Codex':opt.value.slice(7))+(opt.disabled?' · 不支持截图':'')
    }
    if(img&&!vision.includes(el.value))el.value=vision[0]||''
   }
   if(img&&!vision.length)controls.querySelector('.error').textContent='未检测到可读图的模型。请移除图片或连接支持截图的模型。'
   controls.querySelector('[type=submit]').disabled=!!img&&!vision.length
   controls.querySelector('textarea').required=!img
   preferDifferent()
  }
  picker=ArenaReference.attach($('#upload'),draftImage,refresh)
  refresh(draftImage)
  if(previous)previous.forEach((it,i)=>{
   if(models.includes(it.engine)&&(!draftImage||vision.includes(it.engine)))inputs[i].value=it.engine
   if(nextMode==='creative'&&art[it.style])form.elements['style'+i].value=it.style
  })
  notice()
 }
 $('#battle').onsubmit=async e=>{
  e.preventDefault()
  const form=e.currentTarget, fd=new FormData(form),prompt=fd.get('prompt').trim()||(!local&&draftImage?'以截图中的主题和内容为基础，设计一个可交互的响应式网页。':'')
  if(picker?.busy()){form.querySelector('.error').textContent='请等待参考图处理完成。';return}
  if(!prompt){form.querySelector('.error').textContent='请填写网页需求。';return}
  const indexes=Array.from({length:qty},(_,i)=>i)
  if(local){
   try{
    const items=await Promise.all(indexes.map(async i=>{
     const file=fd.get('file'+i)
     if(file.size>240*1024)throw Error('文件超过 240 KB，请精简后重试。')
     const html=await file.text()
     if(!/<(html|body|main|div|section|header|h1|p|svg)\b/i.test(html))throw Error('请选择包含网页内容的 HTML 文件。')
     return {html,model:fd.get('name'+i).trim()||file.name}
    }))
    if(form.isConnected)start('本地导入',prompt,items)
   }catch(err){form.querySelector('.error').textContent=err.message}
  }else{
   const items=indexes.map(i=>({engine:fd.get('model'+i),style:nextMode==='creative'?fd.get('style'+i):'auto',mode:nextMode}))
   const warn=t=>{form.querySelector('.error').textContent=t}
   if(nextMode==='match'&&!draftImage)return warn('还原赛需要一张参考图，请先添加截图。')
   if(nextMode==='cost'&&new Set(items.map(x=>x.engine)).size!==qty)return warn('性价比赛需要每份方案使用不同模型。可减少参赛数或先试创意赛。')
   if(nextMode==='creative'&&new Set(items.map(x=>x.style)).size!==qty)return warn('请为每份方案选择不同的设计方向。')
   if(items.some(it=>direction(it,prompt).length>4000))return warn('需求过长，请精简至 3200 字内。')
   if(draftImage&&items.some(item=>!vision.includes(item.engine)))return
   start('AI 对局',prompt,items,true,draftImage);indexes.forEach(i=>generate(i))
  }
 }
}
async function request(body,signal,partial){
 let r,data
 try{r=await fetch('/api/generate',{method:'POST',headers:{'Content-Type':'application/json',Accept:partial?'application/x-ndjson':'application/json'},body:JSON.stringify(body),signal})}
 catch{throw Error('无法连接生成服务，请重新启动 Start.cmd。')}
 if(r.headers.get('Content-Type')?.includes('application/x-ndjson')){
  const reader=r.body.pipeThrough(new TextDecoderStream()).getReader()
  let tail=''
  function handle(line){
   if(!line.trim())return
   const event=JSON.parse(line)
   if(event.type==='error')throw Error(event.error)
   if(event.type==='partial')partial?.(event.html)
   if(event.type==='done')data=event
  }
  try{
   while(true){
    const part=await reader.read()
    if(part.done)break
    const lines=(tail+part.value).split('\n')
    tail=lines.pop();lines.forEach(handle)
   }
   handle(tail)
  }finally{reader.releaseLock()}
  if(!data)throw Error('预览流已中断，请重新生成。')
 }else data=await r.json()
 if(!r.ok||!data.html)throw Error(data.error||'未收到完整的网页。')
 return data
}
function paint(box,item){
 const html=item.partial
 // Preview incomplete markup without scripts. Activate interactions on completion only.
 if(/<(?:h[1-6]|div|main|section|nav|button|article|header|p|span|svg|img|canvas)\b[^>]*>/i.test(html)){
  const plain=html.replace(/<script\b[\s\S]*?(?:<\/script\s*>|$)/gi,'')
  const safe=/<style\b/i.test(plain)?plain:'<style>body{margin:5%;font:22px/1.45 system-ui;color:#222437}h1{font-size:3em;line-height:1.05;letter-spacing:-.04em}button{padding:.55em 1em;border-radius:20px;border:0;font:inherit}svg{max-width:50%;height:auto}</style>'+plain
  let frame=box.querySelector('iframe')
  if(!frame){
   mount(box,{html:safe},true)
   frame=box.querySelector('iframe')
   frame.classList.add('draft-frame')
  }else frame.srcdoc=frame.srcdoc.split('<!--arena-->')[0]+'<!--arena-->'+safe.replace(/<!doctype[^>]*>|<meta\b[^>]*http-equiv[^>]*>/ig,'')
 }
 let track=box.querySelector('.live')
 if(!track){track=document.createElement('span');track.className='live';box.appendChild(track)}
 track.textContent='实时生成 · '+new TextEncoder().encode(html).length.toLocaleString()+' B'
}
async function generate(i){
 const current=round,item=current.items[i]
 const image=sessionImage
 item.error='';item.started=Date.now();item.ctrl=new AbortController();render()
 try{
  const result=await request({prompt:direction(item,current.prompt),engine:item.engine,style:item.mode==='creative'?'auto':item.style,image},item.ctrl.signal,html=>{
   if(current!==round||item.ctrl.signal.aborted)return
   item.partial=html
   paint($('#stage [data-frame="'+i+'"]'),item)
  })
  Object.assign(item,result)
 }catch(err){item.error=err.message}
 finally{delete item.ctrl;delete item.started;delete item.partial
  if(current===round){
   const old=$('#stage [data-frame="'+i+'"]')
   resize.unobserve(old)
   old.closest('.panel').outerHTML=card(i)
   if(item.html)mount($('#stage [data-frame="'+i+'"]'),item)
   if(current.items.every(x=>x.html))document.querySelectorAll('#stage .vote').forEach(b=>b.disabled=false)
   renderState()
  }
 }
}
setInterval(()=>{
 document.querySelectorAll('[data-wait]').forEach(el=>{
  const start=round?.items[Number(el.dataset.wait)]?.started
  if(start)el.textContent='已等待 '+Math.floor((Date.now()-start)/1000)+' 秒 · 最多 5 分钟'
 })
},1000)
function stop(){round?.items.forEach(x=>x.ctrl?.abort());job?.abort();job=null}
function renderFusionResult(){
 const host=$('#result'),item=round.mix,i=round.items.length
 if(!host)return
 if(item&&host._page===item.html&&host._item===item){
  host.querySelector('.frame').classList.toggle('mobile',mobile)
  return
 }
 const old=host.querySelector('.frame')
 if(old)resize.unobserve(old)
 host.hidden=!item;host._page=item?.html;host._item=item
 if(!item){host.replaceChildren();return}
 const controls=btn('resultEdit','调整组合','mix')+tiny('resultFull','放大预览','expand')+btn('resultDownload','导出 HTML','download','primary')
 host.innerHTML='<div class="panelhead"><div class="meta"><span class="letter">'+ABC[i]+'</span><h3>融合版</h3><span class="sub">'+esc(item.model||'')+'</span></div><div class="tools">'+controls+'</div></div><div class="frame" data-frame="'+i+'"></div>'
 mount(host.querySelector('.frame'),item)
}
function mix(){
 if(!round||round.items.some(x=>!x.html))return
 const i=round.items.length
 if(round.mix){
  show('融合版 · '+ABC[i]+(round.mix.model?' · '+round.mix.model:''),`<div class="frame" data-frame="${i}" style="height:min(64vh,700px)"></div><div class="center" style="padding:15px">${btn(round.mix.regions?'zones':'remix','调整组合','mix')}${btn('code'+i,'查看源码','code')}${btn('full'+i,'放大','expand')}${btn('save'+i,'导出 HTML','download','primary')}</div>`,true)
  dialog.style.maxWidth=mobile?'640px':'min(96vw,108vh)'
  mount($('#inside .frame'),round.mix);return
 }
 compose()
}
function compose(){
 if(round.kind==='示例对局'||replayType(round))return galleryCompose()
 const pick=round.pick>=0?round.pick:0
 show('融合工坊 · 按项融合',`<form id="mixform"><div class="labTitle"><p>选出各版的亮点，合成 ${ABC[round.items.length]} 版。</p>${btn('zones','框选融合','crop')}</div>
 ${['页面布局','配色与字体','按钮与交互'].map((label,i)=>`<label>${label}<select name="part${i}">${round.items.map((item,j)=>`<option value="${ABC[j]}" ${j===(pick+i)%round.items.length?'selected':''}>方案 ${ABC[j]}${hasResult()?" · "+esc(item.model):""}</option>`).join('')}</select></label>`).join('')}
 <label>其他要求（可选）<textarea name="notes" maxlength="700" placeholder="例如：让购买按钮在手机端保持可见。"></textarea></label>
 ${fusionPicker()}<p class="error" role="status"></p>
 <div class="row">${btn('brief','下载说明 (.md)','download')}<button class="primary" type="submit">${ic('mix')}用模型生成</button></div></form>`)
 const form=$('#mixform'),submit=form.querySelector('[type=submit]')
 const choice=bindFusion(form,false,submit)
 if(round.mix?.choices){
  for(const [key,value] of Object.entries(round.mix.choices))form.elements[key].value=value
 }
 form.onsubmit=e=>{
  e.preventDefault()
  const choices=Object.fromEntries([...new FormData(form)].filter(([k])=>k!=='fusionEngine'))
  generateFusion(form,submit,choice.value,spec(),{choices})
 }
}
function spec(){
 const fd=new FormData($('#mixform'))
 return localeBrief(['本地导入','AI 对局'].includes(round.kind)?round.prompt:ArenaLocale.t(round.prompt),[0,1,2].map(i=>fd.get('part'+i)),fd.get('notes'))
}
dialog.addEventListener('close',()=>{job?.abort();job=null})
function protect(){
 if(!round?.items.some(x=>!x.html))return false
 if(!confirm(ArenaLocale.t('当前对局未完成。结束后将丢弃所有生成进度，继续吗？')))return true
 stop();sample();return false
}
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-act]');if(!b||b.disabled)return
 const act=b.dataset.act
 if(act==='close'){dialog.close();return}
 if(act==='home'){window.scrollTo({top:0,behavior:'smooth'});return}
 if(act==='help')return help()
 if(act==='info')return info()
 if(act==='scan'){b.disabled=true;await scan();if(dialog.open)info();return}
 if(act==='history')return list()
 if(act==='rank')return rank()
 if(act==='metrics')return $('#stats').scrollIntoView({behavior:'smooth'})
 if(act==='viewref'&&sessionImage){
  show('本局参考图','<img class="large-ref" alt="同一张参考图">',true);$('.large-ref').src=sessionImage;return
 }
 if(act==='new'||act==='again'||act==='edit'||act==='import'||act==='generate'||act==='picture'){
  const oldPrompt=['AI 对局','本地导入'].includes(round?.kind)?round.prompt:ArenaLocale.t(round?.prompt||'')
  if(protect())return
  if(act==='import'||act==='generate'){if($('#battle'))draft=$('#battle textarea').value;else draft=''}
  else {
   draftImage=act==='edit'||act==='again'?sessionImage:null
   nextMode=act==='picture'?'match':laneNow()
   draft=act==='new'?'':act==='picture'?ArenaLocale.t('以截图中的主题和内容为基础，设计一个可交互的响应式网页。'):oldPrompt
  }
  await scanning
  const reuse=['edit','again'].includes(act)&&['AI 对局','本地导入'].includes(round.kind)
  setup(act==='import'||(act!=='generate'&&!models.length)||(reuse&&round.kind==='本地导入'),reuse?round.items:null)
  if(act==='picture')$('.ar-ref-open')?.click()
  return
 }
 if(act==='abort'||act==='demo'){if(!protect())sample();return}
 if(act.startsWith('open')){if(protect())return;sessionImage=null;round=saved[Number(act.slice(4))];if(round.kind==='示例对局')ArenaLocale.localizeExample(round);dialog.close();mobile=false;render();return}
 if(!round)return
 if(act==='phone'||act==='desktop'){
  mobile=act==='phone'
  document.querySelectorAll('#stage .frame').forEach(box=>box.classList.toggle('mobile',mobile))
  renderState();return
 }
 if(act==='next')return nextExample()
 if(act==='tie')return vote(-1)
 if(act==='resultEdit')return round.mix?.regions?regionEditor():compose()
 if(act==='resultFull')return showPage(round.items.length)
 if(act==='resultDownload')return download(round.mix.html,'AgentArena-'+ABC[round.items.length]+'.html')
 if(act==='zones')return regionEditor()
 if(act==='mix')return mix()
 if(act==='remix')return compose()
 if(act==='brief'){
  const md='# AgentArena · '+ArenaLocale.t('融合需求')+'\n\n'+spec()+round.items.map((x,i)=>'\n\n## '+ABC[i]+'\n\n````html\n'+x.html+'\n````').join('')
  return download(md,'AgentArena-remix.md','text/markdown')
 }
 const i=Number(act.slice(-1)), type=act.slice(0,-1)
 if(type==='vote')return vote(i)
 if(type==='full')return showPage(i)
 if(type==='retry')return generate(i)
 if(type==='code')return source(i)
 if(type==='save')return download(getItem(i).html,'AgentArena-'+ABC[i]+'.html')
 if(type==='copy'){
  try{await navigator.clipboard.writeText(getItem(i).html);b.textContent='已复制'}
  catch{const sel=getSelection();sel.selectAllChildren($('#inside pre'));b.textContent='请按 Ctrl+C'}
 }
})
document.addEventListener('keydown',e=>{
 if(e.repeat||e.altKey||e.ctrlKey||e.metaKey||dialog.open)return
 if(!round||e.target.closest('input,select,textarea,[contenteditable]'))return
 const n=Number(e.key)
 if(n>=1&&n<=round.items.length+1)vote(n===round.items.length+1?-1:n-1)
})
if(typeof ArenaStats==='undefined'&&location.port==='4765'){
 $('#hint').textContent='此端口仍是旧版服务，请从新版 Start.cmd 打开。'
 $('#stage').innerHTML='<a class="btn primary" href="http://127.0.0.1:4766/">打开新版 AgentArena</a>'
}else sample()


