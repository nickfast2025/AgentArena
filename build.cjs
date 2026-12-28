const fs=require('fs')
const get=f=>fs.readFileSync('src/'+f,'utf8')
const {info,live,merged}=require('./src/replays.json')
const bundle=(name,s)=>fs.writeFileSync(name,s)
const rows=['main','extra','form','stats','region','fusion'].flatMap(part=>get('l10n-'+part+'.txt').replace(/^\uFEFF/,'').split(/\r?\n/).filter(Boolean).map(r=>r.split('|')))
for(const row of rows)if(row.length!==7||row.some(x=>!x))throw Error('Invalid row '+row[0])
const examples=Object.fromEntries(['coffee','notes','trip'].map(key=>[key,['a','b','c'].map(letter=>get('examples/'+key+'-'+letter+'.html'))]))
const translations={}
for(const lang of ['en','zh-Hant','ja','es','pt-BR','ar']){
 translations[lang]={}
 for(const key of Object.keys(examples)){
  const translate=require('./src/examples/'+key+'-lang.cjs')
  translations[lang][key]=examples[key].map((html,i)=>translate(html,lang,'abc'[i]))
 }
}
const localization='const localeRows='+JSON.stringify(rows).replaceAll('<','\\u003c')+',localizedPages='+JSON.stringify(translations).replaceAll('<','\\u003c')
examples.headphones=['a','b'].map(letter=>fs.readFileSync('demo/'+letter+'.html','utf8'))
const data='const exhibitPages='+JSON.stringify(examples).replaceAll('<','\\u003c')+',testedPages='+JSON.stringify(info).replaceAll('<','\\u003c')+',referenceImage="data:image/jpeg;base64,'+fs.readFileSync('src/reference.jpg').toString('base64')+'"'
let core=get('core-v3.js')
const lines=[
 'else if(location.hash==="#creative"){',
 ' start("创意实测","以同一张 Forma H1 耳机截图为主题，用英文设计可交互的耳机产品首页。",structuredClone(studioPages),true)',
 '}else if(["#forma","#selection"].includes(location.hash)){',
 ' start("API 回放","参考同一张截图的产品名称和构图，为 Forma H1 耳机设计英文首页。",structuredClone(testedPages),false,referenceImage)',
 ' round.pick=1;render()',
 ' if(location.hash==="#selection"){round.mix=selectionExample();renderState();queueMicrotask(()=>regionEditor())}',
 '}else if(["#fusion","#regions"].includes(location.hash)){',
 ' round='+JSON.stringify(merged)+';round.id=Date.now();render();scanning.then(()=>{if(location.hash==="#regions")regionEditor();else mix()})',
 '}else showDemoRoute()'
]
core=core.replace("if(typeof ArenaStats==='undefined'","function enterArena(){\nif(typeof ArenaStats==='undefined'")
core=core.replace('}else sample()',()=>'}'+lines.join('\n')+'\n}\nenterArena()\nwindow.addEventListener("hashchange",()=>{if(!protect()){dialog.close();sessionImage=null;mobile=false;enterArena()}})')
bundle('app.js',[get('zone.js'),get('demoRemix.js'),data,'const studioPages='+JSON.stringify(live).replaceAll('<','\\u003c'),localization,get('locale.js'),get('briefs.js'),get('fusion.js'),get('replay-remix.js'),get('gallery.js'),core,get('regions.js')].join('\n;\n'))
bundle('style.css',[get('core-v3.css'),get('zone.css'),get('regions.css'),get('gallery.css'),get('locale.css')].join('\n'))

{
const fs=require('node:fs')
const get=p=>fs.readFileSync(p,'utf8')

const html=get('index.html').replace('<!doctype html>', '<!doctype html>\n<!--\n'+get('LICENSE')+'-->').replace(/<link rel="stylesheet" href="([\w.]+)">/g,(_,path)=>'<style>'+get(path)+'</style>').replace(/<script src="([\w.]+)"><\/script>/g,(_,path)=>(path==='app.js'?'<script>window.ARENA_OFFLINE=true;</script>':'')+'<script>'+get(path).replace(/<\/script/ig,'<\\/script')+'</script>')
fs.mkdirSync('docs',{recursive:true})
fs.writeFileSync('docs/index.html',html)
fs.writeFileSync('Offline.html',html)


}
