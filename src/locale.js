'use strict'
const ArenaLocale=(()=>{
 const names={'zh-CN':'简体中文',en:'English','zh-Hant':'繁體中文',ja:'日本語',es:'Español','pt-BR':'Português (BR)',ar:'العربية'}
 const ids=Object.keys(names)
 const pick=document.getElementById('locale')
 const startup=new URL(location.href)
 function detect(value){
  if(!value)return null
  if(ids.includes(value))return value
  if(/^zh-(?:hant|hk|tw|mo)/i.test(value))return 'zh-Hant'
  const short=value.toLowerCase().split('-')[0]
  return ids.find(x=>x.split('-')[0]===short)
 }
 let preferred
 try{preferred=localStorage.getItem('arena-language')}catch{}
 const publicDemo=location.protocol.startsWith('http')&&!['localhost','127.0.0.1'].includes(location.hostname)
 let lang=detect(startup.searchParams.get('lang'))||detect(preferred)||(publicDemo?(detect(navigator.language)||'en'):'zh-CN')
 const db=new Map()
 for(const row of localeRows)if(row[0]&&!db.has(row[0]))db.set(row[0],row)
 const rx=new RegExp([...db.keys()].sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^$()|[\]\\]/g,'\\$&')).join('|'),'gu')
 function t(value,code=lang){
  if(!value||code==='zh-CN'||!/[一-龥]/.test(value))return value
  const col=ids.indexOf(code)
  return value.replace(rx,k=>db.get(k)[col]||k)
 }
 const originals=new WeakMap()
 function replace(node,attr){
  const prev=attr?node.getAttribute(attr):node.nodeValue
  if(!prev)return
  let memo=originals.get(node)
  const last=memo?.[attr]
  const source=last?.result===prev?last.source:prev
  if(!/[一-龥]/.test(source))return
  const result=t(source)
  if(prev!==result){
   if(!memo)originals.set(node,memo={})
   memo[attr]={source,result}
   if(attr)node.setAttribute(attr,result)
   else node.nodeValue=result
  }
 }
 function visit(n){
  if(n.nodeType===3){
   if(!n.parentElement||n.parentElement.closest('pre,script,style,textarea,#locale,[data-verbatim]'))return
   replace(n,'')
  }else if(n.nodeType===1){
   if(n.matches('pre,script,style,textarea,iframe,[data-verbatim],#locale')){
    if(n.matches('textarea,iframe'))for(const a of ['placeholder','title','aria-label'])replace(n,a)
    return
   }
   for(const a of ['title','alt','aria-label','placeholder'])if(n.hasAttribute(a))replace(n,a)
   for(const child of n.childNodes)visit(child)
  }
 }
 function refresh(){
  pick.value=lang
  document.documentElement.lang=lang
  document.documentElement.dir=lang==='ar'?'rtl':'ltr'
  document.title='AgentArena 3+1 · '+t('网页对战台')
  visit(document.body)
 }
 pick.innerHTML=ids.map(code=>'<option lang="'+code+'" value="'+code+'">'+names[code]+'</option>').join('')
 refresh()
 new MutationObserver(changes=>{
  for(const change of changes){
   if(change.type==='attributes')replace(change.target,change.attributeName)
   else if(change.type==='characterData')visit(change.target)
   else change.addedNodes.forEach(visit)
  }
 }).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['title','alt','placeholder','aria-label'],characterData:true})
 pick.onchange=()=>{
  const value=pick.value
  if(!ids.includes(value))return
  lang=value
  try{localStorage.setItem('arena-language',lang)}catch{}
  try{const url=new URL(location.href);url.searchParams.set('lang',lang);history.replaceState(null,'',url)}catch{}
  refresh()
  if(round?.kind==='示例对局'){
   localizeExample(round)
   render()
  }else if(round)renderState()
 }
 function localizeExample(r){
  const key=r.sampleKey||'headphones'
  const pages=getPages(key)
  if(!pages||r.items.length!==pages.length)return
  r.items.forEach((item,i)=>item.html=pages[i])
  if(r.mix?.parts&&!r.mix.engine&&key!=='headphones')r.mix.html=galleryRemix(pages,r.mix.regions?.base??r.mix.parts.layout,r.mix.parts)
 }
 function getPages(key){return localizedPages[lang]?.[key]||exhibitPages[key]}
 return {get lang(){return lang},t,localizeExample,getPages}
})()
