'use strict'
const examples={
 coffee:{title:'咖啡点单',prompt:'为松间咖啡设计中文首页，展示招牌饮品、价格和营业时间，支持选饮品并加入模拟购物袋。',hint:'点进菜单，加一杯饮品，再选出你喜欢的页面。',authors:['暖调日式','橙绿撞色','玫瑰画报']},
 notes:{title:'会议助手',prompt:'为 EchoNote 设计智能会议助手首页，可在同一场示例会议中查看转写、摘要，勾选待办。',hint:'打开会议，切到待办，试着勾选一项。',authors:['蓝白工作台','暗色声波','手绘小助手']},
 trip:{title:'大理旅行',prompt:'为「岛屿日记」设计大理三天两晚旅行页，展示人均价格和亮点，可切换查看每天的行程。',hint:'打开行程，看看第二天去哪儿。',authors:['洱海晨光','日落海报','旅行手帐']},
 headphones:{title:'耳机商城',prompt:'为 Forma H1 降噪耳机设计英文产品首页，突出外观、降噪卖点和购买入口。',hint:'试试购买按钮，比较两版商品详情。',authors:['极简瑞士风','霓虹未来派']}
}
const launches=[
 ['creative','创意赛','同一需求，比设计','<path d="m12 2 1.7 6.3L20 10l-6.3 1.7L12 18l-1.7-6.3L4 10l6.3-1.7Z"/><path d="M5 16v5m-2.5-2.5h5M20 2v4m-2-2h4"/>'],
 ['match','还原赛','对照原图，比还原度','<path d="M3 8V4h5m8 0h5v4M3 16v4h5m8 0h5v-4M7 8h10v8H7zM12 6v12"/>'],
 ['cost','性价比赛','看效果，比花费','<path d="M3 19.5h18M5 16v-4m6 4V9m6 7v-5M4 8l6-4 5 3 5-5m-4 0h4v4"/>'],
 ['blend','融合工坊','框选亮点，合成新版','<path d="M3 5h3c5 0 6 14 12 14h3m-4-4 4 4-4 4M3 19h3q2.5 0 4-4m4-6q2-4 4-4h3m-4-4 4 4-4 4"/>']
]
function buildLaunch(){
 $('#launch').innerHTML=launches.map(([id,title,desc,path],i)=>(i===3?'<div class="join" aria-hidden="true">+</div>':'')+'<button type="button" class="lane '+id+'" data-lane="'+id+'"><span class="laneIcon"><svg width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">'+path+'</svg></span><span><b>'+title+'</b><small>'+desc+'</small></span><svg class="go" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M5 19 19 5M6 5h13v13"/></svg></button>').join('')
 $('#sampleTray').innerHTML='<b>快速体验</b>'+Object.entries(examples).map(([id,x])=>'<button data-example="'+id+'">'+x.title+'</button>').join('')
}
function switchExample(key,updateURL=true){
 if(!Object.hasOwn(examples,key))key='coffee'
 const entry=examples[key]
 if(updateURL)pointTo(key)
 start('示例对局',entry.prompt,ArenaLocale.getPages(key).map((html,i)=>({html,model:entry.authors[i],sampleKey:key})),false)
}
function replayMode(mode){
 pointTo(mode)
 const pair=structuredClone(testedPages).map(x=>({...x,mode}))
 const prompt='参考 Forma H1 的产品截图，设计英文耳机首页，突出耳机轮廓与主标题，点击购买按钮显示详情。'
 start('实测回放',prompt,pair,true,referenceImage)
}
function pointTo(key){
 try{history.replaceState(null,'','#'+key)}catch{}
}
function showDemoRoute(){
 const key=location.hash.slice(1)
 if(key==='match'||key==='cost')return replayMode(key)
 switchExample(key,false)
 if(key==='mix')queueMicrotask(()=>mix())
}
function laneNow(){
 return round.mode||(round.kind==='API 回放'?'match':'creative')
}
function updateLaunch(busy,done){
 if(!$('#launch button'))buildLaunch()
 const sample=round.kind==='示例对局',mode=laneNow()
 const current=round.sampleKey||(sample?'headphones':'')
 for(const el of document.querySelectorAll('[data-lane]')){
  const lane=el.dataset.lane
  if(lane!=='blend')el.setAttribute('aria-pressed',String(lane===mode&&round.kind!=='本地导入'))
  else {
   el.disabled=busy
   el.querySelector('small').textContent=busy?'方案完成后可融合':round.mix?'查看融合版 '+ABC[round.items.length]:'框选亮点，合成新版'
  }
 }
 for(const el of document.querySelectorAll('[data-example]'))el.setAttribute('aria-pressed',String(el.dataset.example===current))
 const hint=$('#hint')
 if(busy)hint.textContent='各方案独立生成，全部完成后可投票和融合。'
 else if(done)hint.textContent=(round.pick<0?'本局平局':('已选 '+ABC[round.pick]))+' · '+(round.mix?'融合版 '+ABC[round.items.length]+' 已就绪，可查看或导出。':mode==='cost'?'下方可对比用量、时间和折算费用。':'打开融合工坊，把各版喜欢的部分组合起来。')
 else if(sample)hint.textContent='免费试玩 · '+examples[current].hint
 else if(round.kind==='实测回放')hint.textContent='实测回放 · '+(mode==='match'?'对照原图，选出还原得更好的一版。':'先盲选，投票后揭晓用时与折算费用。')
 else hint.textContent='先体验页面，投票揭晓身份，或直接融合。'
 if(round.fromImage&&!sessionImage)hint.textContent+=' 原参考图未保留。'
 $('#launch .blend').classList.toggle('ready',!!round.mix)
 $('#tag').textContent=sample?'示例需求':modeNames[round.mode]||round.kind
 $('#tag').title=round.kind
}
function initGallery(){
 $('#launch').addEventListener('click',async e=>{
  const key=e.target.closest('[data-lane]')?.dataset.lane
  if(!key)return
  if(key==='blend')return openFusion()
  if(protect())return
  if(laneNow()===key&&round.kind!=='本地导入'){
   if(key==='creative'&&round.kind!=='示例对局')return switchExample('coffee')
   await scanning
   if(models.length){
    nextMode=key;draft=ArenaLocale.t(round.prompt);draftImage=key==='match'?sessionImage:null;setup(false)
   }else if(key==='creative')nextExample()
   else replayMode(key)
  }else if(key==='creative')switchExample('coffee')
  else replayMode(key)
 })
 $('#sampleTray').addEventListener('click',e=>{
  const key=e.target.closest('[data-example]')?.dataset.example
  if(key&&!protect())switchExample(key)
 })
}
function nextExample(){
 const keys=Object.keys(examples)
 switchExample(keys[(keys.indexOf(round.sampleKey||'headphones')+1)%keys.length])
}
function openFusion(){
 if(!round||round.items.some(x=>!x.html))return
 if(round.mix||round.kind==='示例对局')return mix()
 regionEditor()
}
// Only used with bundled example documents. Retain the base page's event handlers.
function galleryRemix(sources,base,parts={}){
 const docs=sources.map(s=>new DOMParser().parseFromString(s,'text/html'))
 const doc=docs[base],from=k=>docs[parts[k]??base]
 const q=(d,s)=>d.querySelector(s)
 if(!docs.every(d=>q(d,'svg.hero-art')&&q(d,'h1')&&q(d,'button.cta')))throw Error('此组示例缺少可替换的组件。')
 const colors=(d,key)=>{
  const style=q(d,'style').textContent
  const m=style.match(new RegExp('--'+key+'\\s*:\\s*(#[a-f\\d]{3,8})','i'))
  if(!m)throw Error('示例缺少配色信息。')
  return m[1]
 }
 const css=doc.createElement('style')
 css.textContent=':root{'+['bg','ink','accent','buttonText'].map(k=>'--'+k+':'+colors(from('palette'),k)).join(';')+'}'
 if(parts.button!==undefined){
  const d=from('button')
  css.textContent+='main button.cta{background:'+colors(d,'accent')+';color:'+colors(d,'buttonText')+';border-radius:'+['999px','10px','20px'][parts.button]+';box-shadow:0 0 0 1px color-mix(in srgb,var(--ink) 22%,transparent)}'
 }
 doc.head.append(css)
 for(const selector of ['svg.hero-art','.line[data-drink]']){
  const n=q(doc,selector)
  if(n)n.replaceWith(q(from('visual'),selector).cloneNode(true))
 }
 for(const [role,s] of [['headline','h1'],['button','button.cta']])q(doc,s).innerHTML=q(from(role),s).innerHTML
 return '<!doctype html>\n'+doc.documentElement.outerHTML
}
function galleryCompose(){
 const count=round.items.length,tri=count===3
 const startIndex=round.pick>=0?round.pick:0
 const fields={layout:'基础布局',visual:'主视觉',headline:'标题',palette:'配色',button:'主按钮'}
 const replay=replayType(round)
 if(!tri&&replay!=='studio')fields.nav='顶部导航'
 const preset=round.mix?.parts||{layout:startIndex,visual:(startIndex+1)%count,headline:startIndex,palette:startIndex,button:(startIndex+count-1)%count,nav:startIndex}
 const controls=Object.entries(fields).map(([key,title])=>'<fieldset><legend>'+title+'</legend><div>'+round.items.map((it,i)=>'<label><input type="radio" name="'+key+'" value="'+i+'" '+((preset[key]??preset.layout??startIndex)===i?'checked':'')+'><span>'+ABC[i]+'</span></label>').join('')+'</div></fieldset>').join('')
 show('融合工坊 · '+ABC[count]+' 版预览','<div class="workbench"><div class="mix-window"><div class="frame" data-frame="'+count+'"></div></div><form id="samplemix"><div class="labTitle"><b>按项融合</b>'+btn('zones','框选融合','crop','outline')+'</div><p class="muted">选 A、B'+(tri?'、C':'')+' 的组件，实时预览。本地预览不消耗额度。</p>'+controls+fusionPicker()+'<p class="error" role="status"></p><button class="primary" type="submit">'+ic('mix')+'生成融合版 '+ABC[count]+'</button></form></div>',true)
 const form=$('#samplemix'),submit=form.querySelector('[type=submit]')
 const choice=bindFusion(form,true,submit)
 let current
 function preview(){
  const parts=Object.fromEntries(Array.from(form.querySelectorAll('input:checked'),el=>[el.name,Number(el.value)]))
  const remix=replay?remixReplay:tri?galleryRemix:demoRemix
  try{
   current={html:remix(round.items.map(it=>it.html),parts.layout,parts),model:'示例融合',parts}
   mount($('#inside .frame'),current)
   form.querySelector('.error').textContent=''
   form.querySelector('[type=submit]').disabled=false
  }catch(err){current=null;form.querySelector('.error').textContent=err.message;form.querySelector('[type=submit]').disabled=true}
 }
 form.onchange=e=>{if(e.target!==choice)preview()}
 form.onsubmit=e=>{
  e.preventDefault();if(!current||job)return
  if(choice.value==='preview')return finishFusion(current)
  const parts=current.parts
  const prompt=ArenaLocale.t(round.prompt)+'\n'+Object.entries(fields).map(([k,v])=>ArenaLocale.t(v)+' → '+ABC[parts[k]]).join('\n')
  generateFusion(form,submit,choice.value,prompt,{parts})
 }
 preview()
}
