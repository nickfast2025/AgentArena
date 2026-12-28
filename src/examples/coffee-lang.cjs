'use strict'

const languages = {
  'pt-BR': {
    brand:'Pine Coffee', tag:'HANGZHOU', menu:'Cardápio', bag:'Sacola', close:'Fechar', day:'Todos os dias', address:'Songlin 17, Hangzhou',
    titles:['Uma pausa<br>pro café.','Muito gelo.<br>Mais sabor.','Primavera<br>na xícara.'],
    labels:['MANHÃS SEM PRESSA','CLUBE DO CAFÉ GELADO','DA ESTAÇÃO ✳ 03'],
    ctas:['Provar o especial','Provar a sugestão','Escolher a bebida'],
    alt:['Latte de osmanto com uma folha desenhada na espuma','Copo de café extraído a frio com cubos de gelo','Café gelado com espuma de leite e pétalas de rosa'],
    drinks:['Latte de aveia e osmanto','Cold brew da casa','Café coado de origem única','Americano gelado','Café gelado com espuma de rosas'],
    signature:'Destaque', disclaimer:'Cardápio de demonstração. Nenhum pedido ou pagamento será feito.', list:'Cardápio', less:'Retirar uma unidade de', more:'Adicionar uma unidade de', empty:'A sacola está vazia.', choose:'Escolha uma bebida para começar.',
    done:'Concluir', see:'Ver cardápio', add:'Adicionar à sacola', back:'Voltar', units:"n+(n===1?' bebida':' bebidas')"
  },
  ar: {
    brand:'باين كوفي', tag:'PINE COFFEE', menu:'القائمة', bag:'السلة', close:'إغلاق', day:'يوميًا', address:'هانغتشو، 17 شارع سونغلين',
    titles:['على مهلك،<br>خذ رشفة.','ثلج أكثر،<br>نكهة أغنى!','رشفة من<br>الربيع.'],
    labels:['صباح هادئ','نادي القهوة الباردة','مشروب الموسم ✳ 03'],
    ctas:['جرّب مشروبنا المميز','جرّب اختيار اليوم','اختر مشروبك'],
    alt:['لاتيه الأوسمانثوس مع رسم ورقة على الرغوة','كوب طويل من القهوة الباردة مع مكعبات الثلج','قهوة مثلجة مع رغوة الحليب وبتلات الورد'],
    drinks:['لاتيه الشوفان بالأوسمانثوس','قهوة باين الباردة','قهوة مقطّرة أحادية المنشأ','أمريكانو مثلج','قهوة مثلجة برغوة الورد'],
    signature:'اختيارنا', disclaimer:'قائمة تجريبية فقط. لن يُرسَل طلب أو يُخصم أي مبلغ.', list:'قائمة المشروبات', less:'تقليل الكمية من', more:'زيادة الكمية من', empty:'السلة فارغة.', choose:'اختر مشروبًا للبدء.',
    done:'تم', see:'عرض القائمة', add:'أضف إلى السلة', back:'رجوع', units:"'الكمية '+n"
  },
  en: {
    brand:'Pine Coffee', tag:'HANGZHOU', menu:'Menu', bag:'Bag', close:'Close', day:'Daily', address:'17 Songlin Rd, Hangzhou',
    titles:['Slow down.<br>Sip slowly.','Ice cold.<br>Full flavor.','A sip of<br>spring.'],
    labels:['SLOW MORNINGS','COLD BREW CLUB','PINE SEASONAL ✳ 03'],
    ctas:['Try our signature','Try the special','Pick a drink'],
    alt:['Osmanthus latte with a leaf in the foam','A tall Pine cold brew with ice cubes','Iced coffee topped with milk foam and rose petals'],
    drinks:['Osmanthus oat latte','Pine cold brew','Single-origin pour-over','Iced Americano','Rose cloud iced coffee'],
    signature:'Signature', disclaimer:'Demo menu only. No orders or payments.', list:'Drinks menu', less:'Remove one', more:'Add one', empty:'Your bag is empty.', choose:'Choose a drink to start.',
    done:'Done', see:'Browse menu', add:'Add to bag', back:'Back', units:"n+(n===1?' drink':' drinks')"
  },
  ja: {
    brand:'松間珈琲', tag:'PINE COFFEE', menu:'メニュー', bag:'カート', close:'閉じる', day:'毎日営業', address:'杭州・松林路17号',
    titles:['ひと息、<br>珈琲時間。','氷たっぷり、<br>ごくり！','花香る、<br>春の一杯。'],
    labels:['ゆったりとした朝','水出しコーヒー部','季節の一杯 ✳ 03'],
    ctas:['看板の一杯を選ぶ','本日のおすすめ','一杯を選ぶ'],
    alt:['葉のラテアートを描いた金木犀ラテ','氷をたっぷり入れた松間の水出しコーヒー','バラの花びらとミルクフォームをのせたアイスコーヒー'],
    drinks:['金木犀のオーツラテ','松間の水出し珈琲','シングルオリジンのハンドドリップ','アイスアメリカーノ','バラの泡立ちアイス珈琲'],
    signature:'一押し', disclaimer:'体験用メニューです。注文や決済は行われません。', list:'ドリンクメニュー', less:'一杯減らす', more:'一杯追加', empty:'カートは空です。', choose:'ドリンクをお選びください。',
    done:'完了', see:'メニューを見る', add:'カートに追加', back:'戻る', units:"'合計 '+n+' 杯'"
  },
  es: {
    brand:'Pine Coffee', tag:'HANGZHOU', menu:'Carta', bag:'Bolsa', close:'Cerrar', day:'Todos los días', address:'Songlin 17, Hangzhou',
    titles:['Sin prisa,<br>con café.','Mucho hielo.<br>Más sabor.','Primavera<br>en tu taza.'],
    labels:['MAÑANAS SIN PRISA','CLUB DEL CAFÉ FRÍO','DE TEMPORADA ✳ 03'],
    ctas:['Probar el especial','Probar la bebida','Elegir una bebida'],
    alt:['Latte de osmanto con una hoja dibujada en la espuma','Vaso alto de café de extracción en frío con hielo','Café helado con espuma de leche y pétalos de rosa'],
    drinks:['Latte de avena y osmanto','Cold brew de la casa','Café de filtro de origen único','Americano con hielo','Café frío con espuma de rosas'],
    signature:'Especial', disclaimer:'Menú de prueba. No se realizan pedidos ni cobros.', list:'Carta de bebidas', less:'Quitar una unidad de', more:'Añadir una unidad de', empty:'Tu bolsa está vacía.', choose:'Elige una bebida para empezar.',
    done:'Listo', see:'Ver la carta', add:'Añadir a la bolsa', back:'Volver', units:"n+(n===1?' bebida':' bebidas')"
  },
  'zh-Hant': {
    brand:'松間咖啡', tag:'PINE COFFEE', menu:'菜單', bag:'購物袋', close:'關閉', day:'每日營業', address:'杭州 · 松林路 17 號',
    titles:['慢一點，<br>喝杯咖啡。','放肆冰爽，<br>盡情暢飲！','花香入杯，<br>春天回甘。'],
    labels:['悠閒早晨','冷萃俱樂部','季節限定 ✳ 03'],
    ctas:['來杯招牌','試試今日推薦','選杯喜歡的'],
    alt:['桂花拿鐵與葉形拉花','一大杯漂著冰塊的松間冷萃','以玫瑰花瓣裝飾的奶泡冰咖啡'],
    drinks:['桂花燕麥拿鐵','松間冷萃','手沖單品','冰美式','玫瑰雲朵冰咖啡'],
    signature:'招牌', disclaimer:'體驗菜單，不會下單或扣款。', list:'松間菜單', less:'減少', more:'增加', empty:'購物袋還是空的', choose:'請先選擇飲品',
    done:'完成', see:'前往菜單', add:'加入購物袋', back:'返回', units:"'共 '+n+' 杯'"
  }
}

function typography(lang, design) {
  const latin = ['en','es','pt-BR'].includes(lang)
  const serif = design!=='b'
  const family = latin ? 'Arial,Helvetica,sans-serif' : lang==='ar'?'Tahoma,Arial,sans-serif':lang==='ja' ? '"Yu Gothic","Meiryo",sans-serif' : '"Microsoft JhengHei","PingFang TC",sans-serif'
  const headings = !serif ? family : latin ? 'Georgia,"Times New Roman",serif' : lang==='ar'?'"Times New Roman",Tahoma,serif':lang==='ja' ? '"Yu Mincho","Hiragino Mincho ProN",serif' : '"PMingLiU","Songti TC",serif'
  const hero = lang==='es'?6.15:lang==='ja'?6.1:6.65
  return `
body,.brand,.label{font-family:${family}}
.brand{letter-spacing:-.015em}
.copy{width:39vw}
h1{font-family:${headings};font-size:min(${hero}vw,11.25vh);line-height:${latin?1.01:1.2};letter-spacing:${latin?'-.05em':'-.035em'};white-space:nowrap}
.cta{letter-spacing:0;gap:1.45em}
.line{font-size:clamp(13px,${lang==='es'?1.46:1.58}vw,26px);gap:.7em;letter-spacing:0}
.line b{white-space:nowrap;font-size:1.13em}
.controls{flex:none}
@media(min-aspect-ratio:6/5){.hero-art{width:min(48vw,74vh);top:51%}}
dialog .row b{font-size:15px}
dialog .row>div:first-child{min-width:0}
@media(max-aspect-ratio:6/5){
 .copy{width:100%}
 h1{font-size:min(12.7vw,6.35svh)}
 .line{font-size:clamp(13px,${lang==='es'?3.45:3.8}vw,19px)}
 .hero-art{width:min(88vw,42svh)}
 footer{font-size:clamp(10px,2.85vw,14px);letter-spacing:0;gap:8px}
 footer span:last-child{text-align:right}
 nav{gap:3.8vw}
 .brand{gap:5px}
 .brand small{font-size:9px}
}
@media(max-width:410px){
 dialog{padding:19px}
 dialog .row{padding:13px 0}
 dialog h2{font-size:21px}
 dialog .row b{font-size:14px}
 .controls{gap:7px}
}
${lang==='ar'?`
main,.hero-art,.brand small,footer b{direction:ltr}
header,footer,.copy,dialog{direction:rtl}
.brand,.label,h1,.line,.cta,footer,dialog{letter-spacing:normal}
.brand small{letter-spacing:.08em}
footer b,footer span{unicode-bidi:isolate}
.cta:after{content:"↖"}
h1{line-height:1.23;font-size:min(7.2vw,11vh);-webkit-text-stroke:0}
.label{font-size:clamp(14px,1.5vw,24px)}
.line b{font-family:inherit;unicode-bidi:isolate}
#close{float:left}
@media(max-aspect-ratio:6/5){h1{font-size:min(13vw,6.1svh)}footer span:last-child{text-align:left}}
`:''}
${lang==='pt-BR'?`
.line{font-size:clamp(13px,1.48vw,22px)}
@media(max-aspect-ratio:6/5){.line{font-size:clamp(12px,3.27vw,17px)}}
`:''}
`
}

module.exports = function localizeCoffee(html, lang, letter) {
  if (lang==='zh-CN') return html
  const t=languages[lang], design=letter.toLowerCase(), idx='abc'.indexOf(design)
  if (!t || idx<0) throw new Error('Unsupported Pine Coffee variant')
  const suffix=lang==='ar'?'يوان':lang==='ja'||lang==='zh-Hant'?'元':''
  const jsTotal=suffix?"+' · '+items.reduce((v,x,i)=>v+x*drinks[i][1],0)+' "+suffix+"'": "+' · CNY '+items.reduce((v,x,i)=>v+x*drinks[i][1],0)"
  const translations = {
    'lang="zh-CN"':'lang="'+lang+'"'+(lang==='ar'?' dir="rtl"':''),
    '松间咖啡 · PINE COFFEE':t.brand+' · '+t.list,
    '松间咖啡<small>PINE COFFEE':t.brand+'<small>'+t.tag,
    '体验菜单 · 不会下单或扣费':t.disclaimer,
    '松间菜单':t.list, '菜单</button>':t.menu+'</button>', '购物袋还是空的':t.empty, '购物袋':t.bag,
    '请先选择饮品':t.choose, '每日营业':t.day, '杭州 · 松林路 17 号':t.address, '关闭':t.close,
    '招牌 · ':t.signature+' · ', '减少':t.less+' ', '增加':t.more+' ',
    '去看菜单':t.see, '完成':t.done, '加入购物袋':t.add, '返回':t.back,
    "'共 '+n+' 杯 · ¥'+items.reduce((v,x,i)=>v+x*drinks[i][1],0)":t.units+jsTotal,
    "¥'+price+'":suffix?"'+price+' "+suffix:"CNY '+price+'"
  }
  ;['桂花燕麦拿铁','松间冷萃','手冲单品','冰美式','玫瑰云朵冰咖'].forEach((name,i)=>translations[name]=t.drinks[i])
  html=html.replace(/<h1>.*?<\/h1>/,'<h1>'+t.titles[idx]+'</h1>')
           .replace(/(<div class="label">).*?<\/div>/,'$1'+t.labels[idx]+'</div>')
           .replace(/(<button class="cta"[^>]*>).*?<\/button>/,'$1'+t.ctas[idx]+'</button>')
           .replace(/(<svg class="hero-art"[^>]*aria-label=")[^"]+"/,'$1'+t.alt[idx]+'"')
           .replace(/¥(\d+)/g,suffix?'$1 '+suffix:'CNY $1')
  for(const original of Object.keys(translations).sort((a,b)=>b.length-a.length)) {
    html=html.replaceAll(original,translations[original])
  }
  return html.replace('</style>',typography(lang,design)+'</style>')
}
