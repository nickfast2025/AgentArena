// Only the two built-in, known pairs can use these offline component adapters.
function replayType(r){
 if(!r||!['实测回放','API 回放','创意实测'].includes(r.kind)||r.items.length!==2)return ''
 const pair=known=>known.every(s=>r.items.some(it=>it.html===s.html))
 return pair(testedPages)?'forma':pair(studioPages)?'studio':''
}
function headphonePart(box,svg){
 if(!svg||svg.kind!=='visual')return 'visual'
 const w=box.w/svg.w,h=box.h/svg.h
 if(w>.72&&h>.55||h>.74)return 'visual'
 const x=(box.x+box.w/2-svg.x)/svg.w,y=(box.y+box.h/2-svg.y)/svg.h
 return y<.33?'band':x<.48?'leftCup':'rightCup'
}
// A reproducible, editable example of refining one drawing with parts of another.
function selectionExample(){
 const box=(id,x,y,w,h)=>({id,x,y,w,h})
 const picks=[
  [box('a1',.095,.182,.279,.654),box('a2',.637,.024,.309,.438),box('a3',.675,.67,.301,.33)],
  [box('b1',.103,.191,.84,.727)]
 ]
 const parts={layout:0,headline:0,band:0,rightCup:0,visual:1}
 const html=remixReplay(round.items.map(it=>it.html),0,parts)
 return {html,parts,regions:{base:0,picks,phone:false},model:'示例框选融合'}
}
function remixHeadphones(docs,base,parts){
 const q=i=>docs[i].querySelector('main svg')
 const primary=parts.visual??base
 const svg=q(primary).cloneNode(true)
 svg.setAttribute('role','img')
 svg.setAttribute('aria-label','Graphite Forma H1 over-ear headphones')
 if(['band','leftCup','rightCup'].every(k=>parts[k]===undefined||parts[k]===primary))return svg
 // Both drawings use the same 510-unit canvas. Keep the original vector layers
 // (including their gradients and shadow) instead of cropping screen pixels.
 const layer=i=>{
  const s=q(i),solid=s.querySelector('#shell')
  const [left,right]=s.querySelectorAll(':scope > g')
  const paths=[...s.querySelectorAll(':scope > path')]
  return {defs:s.querySelector('defs'),shadow:s.querySelector('ellipse'),left,
   band:solid?paths.slice(0,1):paths.slice(0,2),right:[right,paths.at(-1)]}
 }
 const layers=docs.map((_,i)=>layer(i))
 const at=k=>layers[parts[k]??primary]
 const nodes=[...layers.map(x=>x.defs),layers[primary].shadow,...at('band').band,at('leftCup').left,...at('rightCup').right]
 svg.setAttribute('viewBox','0 0 510 520')
 svg.replaceChildren(...nodes.map(el=>el.cloneNode(true)))
 return svg
}
function remixReplay(sources,base,parts){
 const docs=sources.map(s=>new DOMParser().parseFromString(s,'text/html'))
 const doc=docs[base],from=k=>docs[parts[k]??base]
 const find=(d,s)=>d.querySelector(s)
 const put=(sel,key)=>find(doc,sel).replaceWith(find(from(key),sel).cloneNode(true))
 const css=doc.createElement('style')
 if(replayType(round)==='forma'){
  const first=d=>!!find(d,'#detailsBox')
  const a=first(from('palette')),btn=first(from('button')),title=first(from('headline'))
  put('header','nav')
  for(const el of ['small','h1','p'])put('main section '+el,'headline')
  put('main button','button');put('dialog','button')
  find(doc,'main svg').replaceWith(remixHeadphones(docs,base,parts))
  css.textContent='body{background:'+(a?'radial-gradient(ellipse at 73% 53%,#deddd4,#f5f4ee 68%)':'radial-gradient(ellipse at 76% 48%,#dfddd5,#f8f7f2 65%)')+'}header{display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:14px}header strong,header b{font-size:26px}header span{text-align:right}main h1{line-height:.89;letter-spacing:'+(title?'-.085em':'-.075em')+'}main p{font-size:'+(title?'16px':'18px')+'}main small:before{content:'+(title?'""':'none')+';display:inline-block;width:29px;border-top:2px solid #df571f;margin:0 10px 4px 0}main button{padding:'+(btn?'17px 25px':'19px 27px')+';font:16px Arial}main button:hover{background:#ba4116}dialog{width:min(90%,400px);color:#181816}dialog b{font-size:25px}dialog button{cursor:pointer}main svg{display:block;max-height:74vh}main{min-height:calc(100svh - '+(first(doc)?'90px':'135px')+')}@media(max-width:700px){header span{font-size:11px}header b,header strong{font-size:21px}main{display:flex;flex-direction:column;gap:16px;min-height:auto}main section,main>div,main svg{width:100%}main svg{max-height:45svh}main h1{font-size:clamp(56px,16vw,92px);margin:16px 0 22px}main p{font-size:16px}}'
 }else{
  const dark=d=>!!find(d,'.stage')
  const visual=d=>find(d,'figure svg,svg.product')
  const art=visual(from('visual')).cloneNode(true)
  art.setAttribute('class',dark(doc)?'product':'')
  visual(doc).replaceWith(art)
  if(from('headline')!==doc){
   const headline=find(doc,'main h1')
   if(dark(doc)){
    const text=find(headline,'text')
    if(text){text.textContent='QUIETER';text.setAttribute('textLength','945')}
    find(doc,'footer b').textContent='A quieter world.'
   }else{
    headline.innerHTML='Sound,<br>uninterrupted.'
    headline.style.fontSize='clamp(34px,5.15vw,76px)'
   }
  }
  const night=dark(from('palette')),purple=dark(from('button'))
  css.textContent='body,main,dialog{background:'+(night?'#140e22':'#faf7f2')+';color:'+(night?'#faf6ff':'#21201d')+'}main p,figcaption,dialog p,footer b,.stage .tag{color:'+(night?'#d6c9ea':'#554d46')+'}main .buy,#buy{background:'+(purple?'#b88bff':'#191917')+';color:'+(purple?'#10091b':'white')+';border-radius:'+(purple?'6px':'60px')+';border:1px solid #89849388}header button{color:inherit;background:none}dialog .price{color:inherit}'
 }
 doc.head.append(css)
 return '<!doctype html>\n'+doc.documentElement.outerHTML
}
