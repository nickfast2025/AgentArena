// Browser-only compositions never call a model. Send sources only on explicit submit.
function fusionPicker(){
 return '<div class="fusion-choice"><label>融合模型<select name="fusionEngine"></select></label><p class="muted" data-engine-hint></p></div>'
}
const fusionSelections=new WeakMap()
function bindFusion(root,local,button,refresh){
 const select=root.querySelector('[name=fusionEngine]'),hint=root.querySelector('[data-engine-hint]')
 const original=button.innerHTML
 function update(){
  const value=select.value,preview=value==='preview'
  button.hidden=!value
  button.innerHTML=preview?original:ic('mix')+'用模型生成'
  hint.textContent=!models.length?(connected?'请登录 Codex 或启动 Ollama 后刷新。':'AI 融合请在本机启动完整版。'):
   preview?'预览在浏览器完成，不消耗额度。':
   value.startsWith('ollama:')?'将把需求和全部网页源码交给本机 Ollama。':
   '生成时会把需求和所有参赛网页的完整源码发送给 Codex，使用账号额度。请确认源码不含敏感信息。'
  if(!models.length&&!connected){
   const a=document.createElement('a')
   a.href='https://github.com/nickfast2025/AgentArena/archive/refs/heads/main.zip'
   a.textContent='下载完整版';a.target='_blank';a.rel='noopener noreferrer'
   hint.append(' ',a)
  }
  refresh?.()
 }
 function populate(){
  const previous=fusionSelections.get(round)||select.value
  select.replaceChildren()
  if(local)select.add(new Option('本地预览 · 无需模型','preview'))
  if(models.includes('codex')){
   select.add(new Option('Codex · 默认模型','codex'))
   for(const id of codexChoices)select.add(new Option('Codex · '+id,'codex:'+id))
  }
  for(const id of models)if(id.startsWith('ollama:'))select.add(new Option('Ollama · '+id.slice(7),id))
  if(!select.length)select.add(new Option('未连接模型',''))
  if(previous&&Array.from(select.options).some(o=>o.value===previous))select.value=previous
  select.disabled=select.length===1
  update()
 }
 select.onchange=()=>{fusionSelections.set(round,select.value);update()}
 populate()
 if(!offline&&!connected)scanning.then(()=>{if(root.isConnected&&connected)populate()})
 return select
}
function finishFusion(result){
 round.mix=result
 save();renderState();disposeZones();mix()
}
async function generateFusion(root,button,value,prompt,selection={}){
 if(job||!value||value==='preview')return
 const error=root.querySelector('.error')
 if(prompt.length>4000){error.textContent='合计超过 4000 字，请精简需求或导出融合说明。';return}
 const selectedModel=value.startsWith('codex:')?value.slice(6):undefined
 const engine=selectedModel?'codex':value
 const ctrl=job=new AbortController()
 const sources=round.items.map(x=>x.html)
 error.textContent='';root.inert=true;button.textContent='正在融合 · 关闭可取消'
 try{
  const result=await request({engine,selectedModel,style:'auto',prompt,sources},ctrl.signal,html=>{
   button.textContent='正在融合 · '+html.length+' 字符'
  })
  if(job===ctrl&&root.isConnected&&dialog.open)finishFusion({...result,...selection,engine,selectedModel})
 }catch(err){
  if(job!==ctrl||!root.isConnected)return
  root.inert=false;error.textContent=err.message;button.textContent='重试'
 }finally{if(job===ctrl)job=null}
}
