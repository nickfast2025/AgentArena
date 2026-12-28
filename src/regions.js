// A fixed, script-free viewport per source. Only our nonce-bound measuring code runs.
function regionFrame(host,source,phone,receive){
 const f=document.createElement('iframe')
 const nonce=Array.from(crypto.getRandomValues(new Uint8Array(18)),x=>x.toString(16).padStart(2,'0')).join('')
 const fw=phone?390:1080,fh=phone?844:640
 f.title='框选用静态预览';f.tabIndex=-1;f.setAttribute('sandbox','allow-scripts')
 f.setAttribute('referrerpolicy','no-referrer')
 const csp="default-src 'none';style-src 'unsafe-inline';img-src data: blob:;font-src data:;base-uri 'none';form-action 'none';script-src 'nonce-"+nonce+"'"
 function measure(){
  const records=[]
  const groups={button:'button,[role=button],input[type=submit],.cta',nav:'header,nav,[role=navigation]',headline:'h1,h2,.title,.headline',visual:'img,svg,canvas,figure,video,picture,[role=img],.product,.hero-image,.artwork',text:'p,li,small,article,a,section'}
  for(const [kind,sel] of Object.entries(groups)){
   for(const el of document.querySelectorAll(sel)){
    if(records.length>=280)break
    const b=el.getBoundingClientRect()
    if(b.width<8||b.height<8||b.bottom<0||b.right<0||b.top>=innerHeight||b.left>=innerWidth||getComputedStyle(el).visibility==='hidden')continue
    if(kind==='visual'&&el.closest('header,button,nav'))continue
    const tag=el.localName+(el.id?'#'+el.id:el.getAttribute('class')?'.'+el.getAttribute('class').trim().split(/\s+/)[0]:'')
    records.push({kind,inNav:!!el.closest('header,nav,[role=navigation]'),tag:tag.slice(0,50),label:(el.getAttribute('aria-label')||el.getAttribute('alt')||el.innerText||'').trim().replace(/\s+/g,' ').slice(0,48),x:b.x/innerWidth,y:b.y/innerHeight,w:b.width/innerWidth,h:b.height/innerHeight})
   }
  }
  parent.postMessage({type:'arena-layout',records},'*')
 }
 const message=e=>{if(e.source===f.contentWindow&&e.data?.type==='arena-layout')receive(e.data.records)}
 window.addEventListener('message',message)
 const clean=source.replace(/<!doctype[^>]*>|<meta\b[^>]*>|<script\b[\s\S]*?(?:<\/script\s*>|$)/gi,'')
 f.srcdoc='<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="'+csp+'"><script nonce="'+nonce+'">'+measure.toString()+';window.addEventListener("load",()=>{requestAnimationFrame(measure);setTimeout(measure,200)});window.addEventListener("resize",measure)<\/script><style>*,*::before,*::after{transition:none!important;animation-duration:0s!important;animation-delay:0s!important}</style>'+clean
 host.appendChild(f)
 const size=()=>{
  const s=Math.min(host.clientWidth/fw,host.clientHeight/fh)
  Object.assign(f.style,{width:fw+'px',height:fh+'px',transform:'scale('+s+')',top:(host.clientHeight-s*fh)/2+'px',left:(host.clientWidth-s*fw)/2+'px',pointerEvents:'none'})
 }
 const ro=new ResizeObserver(size);ro.observe(host);size()
 return ()=>{ro.disconnect();window.removeEventListener('message',message)}
}
function regionHit(box,nodes){
 let best=null,score=0
 for(const el of nodes){
  const dx=Math.min(box.x+box.w,el.x+el.w)-Math.max(box.x,el.x)
  const dy=Math.min(box.y+box.h,el.y+el.h)-Math.max(box.y,el.y)
  if(dx<=0||dy<=0)continue
  const a=dx*dy,cover=a/(box.w*box.h),overlap=a/(el.w*el.h)
  const cent=Math.abs(el.x+el.w/2-box.x-box.w/2)<=el.w/2&&Math.abs(el.y+el.h/2-box.y-box.h/2)<=el.h/2
  const s=(cover*.52+overlap*.27+(cent?.21:0))*(el.kind==='text'?.68:1)*(el.tag==='svg.word'?.35:1)
  if(s>score){score=s;best=el}
 }
 return best
}
let zoneCleanup=null
function disposeZones(){if(zoneCleanup){const f=zoneCleanup;zoneCleanup=null;f()}}
dialog.addEventListener('close',()=>{if(!dialog.open)disposeZones()})
function regionEditor(){
 if(job||!round||![2,3].includes(round.items.length)||round.items.some(x=>!x?.html))return
 disposeZones()
 const gallery=['coffee','notes','trip'].includes(round.sampleKey)
 const replay=replayType(round)
 const demo=gallery||!!replay||round.kind==='示例对局'
 let current
 const savedZones=round.mix?.regions
 const phone=savedZones?.phone??mobile
 const sources=round.items.map(x=>x.html)
 const size=sources.length,output=ABC[size],letters=sources.map((_,i)=>ABC[i]).join('、')
 const picks=sources.map((_,i)=>structuredClone(savedZones?.picks?.[i]??[]))
 const mappings=sources.map(()=>[]),layers=[],cleanup=[]
 const roles={visual:'主视觉',headline:'标题与文案',button:'按钮与交互',nav:'顶部导航',palette:'配色'}
 if(gallery){
  delete roles.nav
  roles.headline='标题'
  roles.button='主按钮'
 }
 if(replay==='forma')Object.assign(roles,{band:'头梁',leftCup:'左耳罩',rightCup:'右耳罩'})
 if(replay==='studio')delete roles.nav
 if(!demo){roles.text='内容区块';roles.custom='自定义区域'}
 const preferred=savedZones?.base??round.pick
 const base=Number.isInteger(preferred)&&preferred>=0&&preferred<size?preferred:0
 const panel=(_,i)=>'<section class="ze-panel '+['first','second','third'][i]+'"><div class="ze-heading"><span class="letter">'+ABC[i]+'</span><b>方案 '+ABC[i]+'</b><button type="button" data-reset="'+i+'">清空</button></div><div class="ze-preview'+(phone?' narrow':'')+'"></div><div class="ze-rows"></div></section>'
 const options=sources.map((_,i)=>'<option value="'+i+'">沿用方案 '+ABC[i]+'</option>').join('')
 const live=demo?'<section class="ze-live"><div class="ze-heading"><span class="letter">'+output+'</span><b>本地实时预览</b></div><div class="frame" data-frame="'+size+'"></div></section>':''
 show('框选融合','<div class="ze"><div class="ze-info"><p>在预览上拖框或点选，每版最多 4 处。</p><span>'+(phone?'手机 · 390 × 844':'桌面 · 1080 × 640')+'</span><button type="button" class="outline" id="ze-parts">切换到按项融合</button></div>'+
  '<div class="ze-both'+(size===3?' ze-three':'')+'">'+sources.map(panel).join('')+live+'</div>'+
  '<div class="ze-config"><label>基础布局<select id="ze-base">'+options+'</select></label>'+
  (demo?'<p class="muted">'+(gallery?'可替换主视觉、标题、主按钮和配色，导航沿用基础布局。':'示例会替换选中的完整组件，可离线生成。')+'</p>':'<label>补充要求（可选）<input id="ze-note" maxlength="400" placeholder="例如：保留按钮的点击效果，统一标题字重"></label>')+
  '</div>'+fusionPicker()+'<div id="ze-warn" class="error" role="status"></div><div class="ze-foot"><span class="muted"></span><div class="ze-actions"><button id="ze-spec" class="outline">下载说明 (.md)</button>'+
  '<button id="ze-go" class="primary">'+ic('mix')+'生成 '+output+' 版</button></div></div></div>',true)
 const ui=$('.ze'),areas=ui.querySelectorAll('.ze-panel')
 const query=s=>ui.querySelector(s)
 query('#ze-parts').onclick=()=>{if(!job){disposeZones();compose()}}
 query('#ze-base').value=String(base)
 if(!demo)query('#ze-note').value=savedZones?.notes||''
 const go=query('#ze-go'),choice=bindFusion(ui,demo,go,()=>queueMicrotask(()=>{if(ui.isConnected)update()}))
 query('#ze-base').onchange=update
 zoneCleanup=()=>{if(demo)resize.unobserve(query('.ze-live .frame'));layers.forEach(x=>x.dispose());cleanup.forEach(fn=>fn())}
 function describe(i,b){
  const el=regionHit(b,mappings[i])
  const kind=el?.kind
  let role=b.override||(kind==='text'&&demo?'headline':kind)
  if(gallery&&!b.override&&el?.inNav)role='palette'
  if(replay==='forma'&&!b.override&&kind==='visual')role=headphonePart(b,el)
  if(!Object.hasOwn(roles,role))role=demo?'palette':'custom'
  return {role,el}
 }
 function update(){
  const count=picks.reduce((sum,list)=>sum+list.length,0)
  query('.ze-foot span').textContent='已选 '+count+' 处 · '+(choice.value==='preview'?'本地组合，无需模型':choice.value?'用模型生成':'下载说明 (.md)')
  const warn=query('#ze-warn')
  warn.textContent=''
  if(demo){
   const seen=new Map()
   picks.forEach((arr,i)=>arr.forEach(b=>{
    const {role}=describe(i,b)
    if(seen.has(role)&&seen.get(role)!==i)warn.textContent='方案 '+ABC[seen.get(role)]+' 和 '+ABC[i]+' 都选中了「'+roles[role]+'」，请调整类别或删除一处。'
    seen.set(role,i)
   }))
   const frame=query('.ze-live .frame')
   try{
    const layout=Number(query('#ze-base').value),parts=Object.fromEntries(seen)
    const remix=replay?remixReplay:gallery?galleryRemix:demoRemix
    const html=count?remix(sources,layout,parts):sources[layout]
    if(!warn.textContent&&current?.html!==html)mount(frame,{html})
    if(!warn.textContent)current={html,model:'示例框选融合',parts:{...parts,layout}}
   }catch(err){warn.textContent=err.message}
   frame.inert=!!warn.textContent
  }
  const valid=count>0&&!warn.textContent
  if(query('#ze-go'))query('#ze-go').disabled=!valid
  query('#ze-spec').disabled=!valid
 }
 function draw(i){
  const host=areas[i].querySelector('.ze-rows')
  host.replaceChildren()
  if(!picks[i].length)host.innerHTML='<span class="muted">在上方框选要保留的部分</span>'
  picks[i].forEach((b,n)=>{
   const {role,el}=describe(i,b)
   const row=document.createElement('div')
   row.className='ze-entry'
   const hint=el?(el.label||el.tag):'选中区域'
   row.innerHTML='<b>'+ABC[i]+(n+1)+'</b><select aria-label="'+ABC[i]+(n+1)+' 保留内容">'+Object.entries(roles).map(([k,v])=>'<option value="'+k+'">'+v+'</option>').join('')+'</select><span title="'+esc(hint)+'">'+esc(hint)+'</span><button title="删除选区">'+ic('x',14)+'</button>'
   const select=row.querySelector('select')
   select.value=role;select.onchange=()=>{b.override=select.value;update()}
   row.querySelector('button').onclick=()=>layers[i].remove(b.id)
   host.appendChild(row)
  })
  update()
 }
 areas.forEach((area,i)=>{
  const host=area.querySelector('.ze-preview')
  cleanup.push(regionFrame(host,sources[i],phone,list=>{mappings[i]=list;draw(i)}))
  layers[i]=ArenaZone.attach(host,list=>{
   const old=picks[i]
   picks[i]=list.map(b=>({...b,override:old.find(x=>x.id===b.id)?.override}))
   draw(i)
  },picks[i])
  area.querySelector('[data-reset]').onclick=()=>layers[i].clear()
  draw(i)
 })
 const state=()=>({base:Number(query('#ze-base').value),picks:structuredClone(picks),notes:query('#ze-note')?.value||'',phone})
 function brief(){
  const curr=state()
  const lines=picks.flatMap((list,i)=>list.map((b,n)=>{
   const {role,el}=describe(i,b)
   const coords=[b.x,b.y,b.x+b.w,b.y+b.h].map(x=>(100*x).toFixed(1)+'%').join(', ')
   return {id:ABC[i]+(n+1),role:ArenaLocale.t(roles[role]),coords,hint:el?JSON.stringify([el.tag,el.label]):''}
  }))
  return localeRegionBrief(['本地导入','AI 对局'].includes(round.kind)?round.prompt:ArenaLocale.t(round.prompt),ABC[curr.base],output,phone,lines,curr.notes)
 }
 query('#ze-spec').onclick=()=>download('# AgentArena · '+ArenaLocale.t('框选融合')+'\n\n'+brief()+sources.map((s,i)=>'\n\n## '+ABC[i]+'\n\n~~~~html\n'+s+'\n~~~~').join(''),'AgentArena-regions.md','text/markdown')
 go.onclick=()=>{
  if(job||go.disabled)return
  const regions=state()
  if(choice.value==='preview'&&current)return finishFusion({...current,regions})
  generateFusion(ui,go,choice.value,brief(),{regions})
 }
}
