// Inputs are the two bundled Forma examples only. Never use imported or generated pages here.
function demoRemix(sources,base,parts={}){
  const docs=sources.map(html=>new DOMParser().parseFromString(html,'text/html'));
  const get=(doc,selector)=>doc.querySelector(selector);
  const doc=docs[Number(base)];
  const from=key=>docs[Number(parts[key]??base)];
  const isB=d=>!!get(d,'.product');
  const centered=isB(doc), dark=isB(from('palette')), silver=isB(from('visual'));
  const arrowUp=isB(from('button')), navB=isB(from('nav')), titleB=isB(from('headline'));
  const q=selector=>get(doc,selector);
  if(docs.length!==2||!docs.some(d=>get(d,'#set')&&get(d,'.choices'))||!docs.some(d=>get(d,'.product')&&get(d,'.word'))) throw Error('仅支持内置 Forma H1 示例。');
  if(Object.keys(parts).every(key=>from(key)===doc))return sources[Number(base)];
  const swap=(selector,part)=>{
    const item=get(from(part),selector).cloneNode(true);
    q(selector).replaceWith(item);
    return item;
  };
  // Keep the composition of the base and attach its positioning to the new artwork.
  const artwork=swap('svg.hero,svg.product','visual');
  artwork.setAttribute('class',centered?'product':'hero');
  if(silver&&!navB){
    const mark=get(from('visual'),'#logo').cloneNode(true);
    get(artwork,'defs').append(mark);
  }
  const header=swap('header','nav');
  const cta=swap('#buy,button[data-tab="buy"]','button');
  cta.id='purchase';
  cta.className=centered?'cta':'buy';
  if(centered!==titleB){
    const title=swap('h1','headline');
    swap('.copy p,footer p','headline');
    if(centered) get(title,'br').replaceWith(doc.createTextNode(' '));
    else title.firstChild.after(doc.createElement('br'));
  }
  if(!centered&&silver){
    q('#color').textContent='Lunar silver';
    const finishes=[['Lunar silver','#b5aec4'],['Mist','#8eb5ba'],['Rose','#cd999f']];
    q('.choices').querySelectorAll('button').forEach((b,i)=>{
      b.setAttribute('aria-label',finishes[i][0]);
      b.style.setProperty('--swatch',finishes[i][1]);
    });
  }
  if(centered&&!dark){
    q('.word').querySelectorAll('stop').forEach((s,i)=>s.setAttribute('stop-color',['#ff9555','#ff6929','#ee4710'][i]));
  }
  const style=doc.createElement('style');
  style.textContent=`
  :root{color-scheme:${dark?'dark':'light'};--accent:${dark?'#c6acff':'#f4551b'}}
  body{color:${dark?'#faf8ff':'#181817'};background:${dark?'#09080d':'#f6f5ef'}}
  main{background:${dark?'radial-gradient(ellipse 47% 65% at '+(centered?'52%':'72%')+' 54%,#75509e 0%,#392855 39%,#1d142d 68%,transparent),linear-gradient(120deg,#0a090f,#100c19 57%,#09080d)':'radial-gradient(ellipse at '+(centered?'50%':'74%')+' 52%,#dedcd3 0,transparent 51%),linear-gradient(115deg,#f9f8f3,#efeee7)'}}
  main p{color:${dark?'#d6cde2':'#555450'}}
  h1 span{color:var(--accent)}
  .kicker:before{background:var(--accent)}
  .word{filter:none}
  .hero,.product{transition:filter .32s}
  ${!silver&&dark?'.hero,.product{filter:drop-shadow(0 0 25px #d7aaff65) brightness(1.15)}':''}
  .choices button[aria-pressed=true]{outline-color:currentColor}
  header{top:0;left:0;right:0;width:100%;padding:clamp(14px,2.2vw,34px) 5vw;display:flex;align-items:center;justify-content:space-between}
  header nav{color:inherit;gap:clamp(11px,3.1vw,44px);margin:0;display:flex;align-items:center}
  header button{padding:0}
  .mark,.brand{display:flex;align-items:center;gap:8px;font-weight:700;font-size:clamp(21px,2.5vw,40px);letter-spacing:-.065em}
  .mark svg,.brand svg{width:1.1em;height:1.1em}
  #bag{display:flex;align-items:center;gap:6px}
  #bag svg{width:1.4em;height:1.4em}
  .bag{display:grid;place-items:center;width:41px;height:41px;position:relative;border:1px solid ${dark?'#ffffff50':'#0003'};border-radius:50%}
  .bag b{position:absolute;top:-3px;right:-4px;color:${dark?'#111':'#fff'};background:var(--accent);border-radius:50%;width:18px;text-align:center;line-height:18px;font-size:12px}
  .bag b:empty{display:none}
  #purchase{background:${arrowUp?'#c6acff':'#171715'};color:${arrowUp?'#130d1e':'#fff'};gap:1.25em;font-weight:${arrowUp?700:500};border:1px solid ${arrowUp===dark?'transparent':'#948b9c75'}}
  #purchase:hover{transform:translateY(-2px);opacity:.85}
  #purchase svg{width:1.25em;height:1.25em}
  ${!centered&&titleB?'h1{font-size:9.5vw}h1 span{font-weight:400}':''}
  ${centered&&!titleB?'h1 span{margin:0;font-weight:700}footer p{font-size:clamp(13px,1.38vw,20px)}':''}
  dialog{width:min(420px,92vw);background:${dark?'#1b1625':'#faf9f5'};color:inherit;padding:34px;border-radius:24px;border:1px solid #8884}
  dialog p{color:inherit;line-height:1.5;white-space:pre-line;font-size:16px}
  dialog h2{margin:0 0 16px;font-size:29px}
  dialog #dismiss{margin:0!important;display:block;position:absolute;right:19px;top:15px;font-size:23px}
  dialog #action{font-size:16px;margin-top:20px;background:${dark?'#c6acff':'#171715'};color:${dark?'#130d1e':'#fff'};padding:13px 20px;border-radius:32px}
  @media(max-width:650px){
    header{padding:19px 5vw}
    header nav{font-size:12px;gap:11px}
    #bag span{display:none}
    .brand,.mark{font-size:18px;gap:4px}
    .bag{height:34px;min-width:34px;width:34px}
    ${!centered&&titleB?'h1{font-size:16vw}':''}
    ${centered?'.product{width:min(88vw,50svh);top:40%} .word{top:41%}footer{gap:14px;bottom:5%}footer p{margin-top:5px}':''}
  }
  @media(max-aspect-ratio:6/5),(max-width:700px){
    .hero{margin:9px auto 14px;width:min(78vw,46svh)}
    .choices{margin-top:4px}
  }
  @media(max-width:370px){nav button[data-tab=design]{display:none}}
  `;
  doc.head.append(style);
  header.querySelectorAll('button').forEach(b=>b.dataset.tab=b.dataset.tab||({details:'specs',about:'story',bag:'bag'})[b.id]);
  cta.dataset.tab='buy';
  q('dialog').innerHTML='<button aria-label="Close" id="dismiss">×</button><h2></h2><p></p><button id="action"></button>';
  // A common controller supports either navigation, CTA and product combination.
  function bind(silver){
    const find=s=>document.querySelector(s);
    const bag=[], modal=find('dialog'), count=find('header b');
    const colors=[...document.querySelectorAll('.choices button')];
    let finish=silver?'Lunar silver':'Graphite';
    colors.forEach((swatch,i)=>swatch.onclick=()=>{
      finish=swatch.getAttribute('aria-label');
      find('#color').textContent=finish;
      colors.forEach(b=>b.setAttribute('aria-pressed',String(b===swatch)));
      const filters=silver?['','hue-rotate(-87deg) saturate(1.5)','hue-rotate(95deg) saturate(1.7)']:['','brightness(1.8) sepia(.6) hue-rotate(43deg)','brightness(2.2) sepia(1) hue-rotate(-24deg) saturate(1.7)'];
      (find('#set')||find('.hero')).style.filter=filters[i];
    });
    function show(key){
      const specs=finish+' · Over-ear\nAdaptive noise cancellation\n40 mm drivers · 40 hours of playback\nBluetooth 5.4 · USB-C fast charging';
      const pages={
        sound:['Sound','Adaptive noise cancellation softens the world outside, so you can hear every detail.','View tech specs','specs'],
        story:['Our story','Forma began with a question. How much can we take away and still hear every detail? The H1 is our first answer.'],
        design:['Design',finish+' ear cups, a soft suspension band and cushioned edges create a gentle over-ear seal.','Explore H1','buy'],
        specs:['Tech specs',specs,'Explore H1 · $349','buy'],
        buy:['Forma H1',specs,'Add to bag · $349','add'],
        bag:bag.length?['Your bag',bag.map(c=>'Forma H1 · '+c+'    $349').join('\n')+'\n\nTotal   $'+349*bag.length+'\nDemo store. Checkout is disabled.','Empty bag','clear']:['Your bag','Your bag is empty.','Explore H1','buy']
      };
      const [title,copy,label,next]=pages[key];
      find('dialog h2').textContent=title;
      find('dialog p').textContent=copy;
      find('#action').textContent=label||'Got it';
      find('#action').onclick=()=>{
        if(next==='add'||next==='clear'){
          if(next==='add')bag.push(finish);else bag.length=0;
          count.textContent=bag.length||(count.id?'0':'');
          show('bag');
        }else if(next)show(next);
        else modal.close();
      };
      if(!modal.open)modal.showModal();
    }
    document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>show(b.dataset.tab));
    find('#dismiss').onclick=()=>modal.close();
  }
  q('script').textContent='('+bind.toString()+')('+silver+');';
  return '<!doctype html>\n'+doc.documentElement.outerHTML;
}
