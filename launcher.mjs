import { spawn } from 'node:child_process'
const port = Number(process.env.PORT || 4766)
const url = 'http://127.0.0.1:' + port + '/'
async function ready() {
  try {
    const r = await fetch(url+'api/engines',{signal:AbortSignal.timeout(3500),redirect:'error'})
    const data=await r.json()
    return r.ok && typeof data.codex==='boolean' && Array.isArray(data.ollama)
  }catch{return false}
}
const running=await ready()
if(!running) await import('./server.mjs')
for(let n=0;n<12;n++){
  if(process.exitCode)break
  if(running||await ready()){
    console.log('AgentArena: '+url)
    console.log(running?'Using the existing local server.':'Keep this window open. Press Ctrl+C to stop.')
    if(process.platform==='win32'&&!process.env.ARENA_NO_OPEN)spawn('explorer.exe',[url],{windowsHide:true,stdio:'ignore'}).on('error',()=>console.log('Open the link above.')).unref()
    break
  }
  await new Promise(resolve=>setTimeout(resolve,350))
}
