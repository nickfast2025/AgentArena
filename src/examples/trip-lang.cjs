'use strict'

const copy = {
  en: {
    brand: 'Island Diaries', city: 'Dali', duration: '3 days, 2 nights', unit: 'per person',
    issue: ['DALI · YUNNAN', 'YUNNAN / № 03', 'TRAVEL NOTES / 03'],
    kicker: ['LAKE ERHAI', 'DALI · 25°N', 'FIELD NOTES'],
    headline: ['Dali by<br>the lake', 'Dali at<br>sunset', 'Off to<br>Dali!'],
    highlights: ['Lakeside cycling · Xizhou · Cangshan cable car', 'Indigo dyeing · Sailboats · Night market', 'Street food · Tie-dye · Lakeside cycling'],
    cta: ['View itinerary', 'See all 3 days', 'View the route'],
    alt: ['A cyclist passes a parasol by Lake Erhai, with snowcapped peaks and Bai villages across the water.', 'Birds fly over a white sail on Lake Erhai as the sun sets behind the Cangshan mountains.', 'A hand-drawn map linking Dali Old Town, Xizhou and Shuanglang along Lake Erhai.'],
    map: ['Dali Old Town', 'Xizhou', 'Shuanglang', 'Cangshan', 'Erhai'],
    close: 'Close itinerary', tabs: ['Day 1', 'Day 2', 'Day 3'], times: ['Morning', 'Afternoon', 'Evening'],
    days: [
      ['A walk through Dali Old Town', 'From Dali Station, head to the inn in the old town and leave your bags.', 'Walk from the South Gate along Fuxing Road. Try grilled rushan cheese on Renmin Road.', 'Browse the night market, then sit down to a Bai dinner in a courtyard.'],
      ['Xizhou and the shores of Lake Erhai', 'Ride the lakeside trail from Longkan Pier to Caicun.', 'Visit a traditional Bai home in Xizhou and try indigo tie-dyeing.', 'Watch sailboats return to Shuanglang as the sun sets behind the Cangshan mountains.'],
      ['A last look from Cangshan', 'Take the Gantong cable car up the mountain and hike a short stretch of the Jade Belt Trail.', 'Head down for cold rice noodles with chicken. Collect your bags and return to Dali Station.', 'For a relaxed departure, book a train after 6 pm.']
    ]
  },
  es: {
    brand: 'Diario isleño', city: 'Dali', duration: '3 días, 2 noches', unit: 'por persona',
    issue: ['DALI · YUNNAN', 'YUNNAN / N.º 03', 'DIARIO DE VIAJE / 03'],
    kicker: ['LAGO ERHAI', 'DALI · 25°N', 'APUNTES DE VIAJE'],
    headline: ['Dali en<br>bici', 'Ocaso<br>en Dali', '¡Rumbo<br>a Dali!'],
    highlights: ['Bici junto al lago · Xizhou · Teleférico', 'Teñido con añil · Veleros · Mercado nocturno', 'Sabores locales · Teñido con añil · Bicicleta'],
    cta: ['Ver la ruta', 'Ver itinerario', 'Ver el plan'],
    alt: ['Un ciclista pasa junto a una sombrilla a orillas del lago Erhai, entre picos nevados y aldeas bai.', 'Unas aves sobrevuelan un velero en el lago Erhai al caer el sol tras las montañas de Cangshan.', 'Mapa dibujado a mano de la ruta entre el casco antiguo de Dali, Xizhou y Shuanglang junto al lago Erhai.'],
    map: ['Dali antiguo', 'Xizhou', 'Shuanglang', 'Cangshan', 'Erhai'],
    close: 'Cerrar itinerario', tabs: ['Día 1', 'Día 2', 'Día 3'], times: ['Mañana', 'Tarde', 'Noche'],
    days: [
      ['Un paseo por el casco antiguo de Dali', 'Desde la estación de Dali, ve a la posada del casco antiguo y deja el equipaje.', 'Desde la Puerta Sur, recorre la calle Fuxing y prueba el queso rushan a la parrilla en la calle Renmin.', 'Explora el mercado nocturno y cena platos tradicionales bai en un patio.'],
      ['Xizhou y la orilla del lago Erhai', 'Pedalea por la senda del lago desde el muelle de Longkan hasta Caicun.', 'Visita una casa tradicional bai en Xizhou y aprende a teñir telas con añil.', 'Contempla el regreso de los veleros a Shuanglang y la puesta de sol tras las montañas de Cangshan.'],
      ['Despedida en Cangshan', 'Sube en el teleférico de Gantong y recorre un tramo del sendero del Cinturón de Jade.', 'Al bajar, prueba los fideos fríos de arroz con pollo. Recoge el equipaje y vuelve a la estación de Dali.', 'Para ir sin prisas, reserva un tren que salga después de las 18:00.']
    ]
  },
  'pt-BR': {
    brand: 'Diário da Ilha', city: 'Dali', duration: '3 dias, 2 noites', unit: 'por pessoa',
    issue: ['DALI · YUNNAN', 'YUNNAN / N.º 03', 'NOTAS DE VIAGEM / 03'],
    kicker: ['LAGO ERHAI', 'DALI · 25°N', 'DIÁRIO DE BORDO'],
    headline: ['Dali de<br>bicicleta', 'Entardecer<br>em Dali', 'Partiu<br>Dali!'],
    highlights: ['Pedal à beira do lago · Xizhou · Teleférico', 'Tingimento com índigo · Veleiros · Feira noturna', 'Sabores locais · Artesanato · Passeio de bicicleta'],
    cta: ['Ver roteiro', 'Ver os 3 dias', 'Ver a rota'],
    alt: ['Uma pessoa de bicicleta passa por um guarda-sol às margens do lago Erhai, entre picos nevados e vilarejos bai.', 'Aves sobrevoam um veleiro no lago Erhai enquanto o sol se põe atrás das montanhas de Cangshan.', 'Mapa desenhado à mão ligando o centro histórico de Dali, Xizhou e Shuanglang às margens do lago Erhai.'],
    map: ['Dali antiga', 'Xizhou', 'Shuanglang', 'Cangshan', 'Erhai'],
    close: 'Fechar roteiro', tabs: ['Dia 1', 'Dia 2', 'Dia 3'], times: ['Manhã', 'Tarde', 'Noite'],
    days: [
      ['Passeio pelo centro histórico de Dali', 'Saia da estação de Dali e deixe as malas na pousada no centro histórico.', 'Siga do Portão Sul pela rua Fuxing e experimente o queijo rushan grelhado na rua Renmin.', 'Passeie pela feira noturna e jante pratos tradicionais do povo bai em um pátio.'],
      ['Xizhou e as margens do lago Erhai', 'Pedale pela ciclovia à beira do lago, do píer de Longkan até Caicun.', 'Visite uma casa tradicional bai em Xizhou e aprenda a tingir tecidos com índigo.', 'Veja os veleiros voltarem ao porto de Shuanglang e o sol se pôr atrás das montanhas de Cangshan.'],
      ['Despedida nas montanhas de Cangshan', 'Suba pelo teleférico de Gantong e percorra um trecho da trilha do Cinturão de Jade.', 'Na descida, prove o macarrão de arroz frio com frango. Pegue as malas e siga para a estação de Dali.', 'Para voltar sem pressa, reserve um trem com saída após as 18h.']
    ]
  },
  ar: {
    brand: 'يوميات الجزيرة', city: 'دالي', duration: '٣ أيام وليلتان', unit: 'للشخص الواحد',
    issue: ['دالي · يونان', 'يونان · العدد ٣', 'دفتر الرحلات · ٣'],
    kicker: ['بحيرة إرهاي', 'دالي · ٢٥° شمالًا', 'من دفتر الرحلات'],
    headline: ['دالي على<br>ضفاف البحيرة', 'غروب<br>في دالي', 'هيا إلى<br>دالي!'],
    highlights: ['جولة بالدراجة · بلدة شيتشو · تلفريك تسانغشان', 'الصباغة بالنيلة · القوارب الشراعية · السوق الليلي', 'نكهات محلية · صباغة الأقمشة · جولة بالدراجة'],
    cta: ['عرض البرنامج', 'برنامج الأيام الثلاثة', 'عرض المسار'],
    alt: ['درّاج يمر بجوار مظلة على ضفة بحيرة إرهاي، وتحيط به القمم الثلجية وقرى شعب باي.', 'طيور تحلق فوق قارب شراعي في بحيرة إرهاي مع غروب الشمس خلف جبال تسانغشان.', 'خريطة مرسومة باليد تربط مدينة دالي القديمة بشيتشو وشوانغلانغ على ضفاف بحيرة إرهاي.'],
    map: ['دالي القديمة', 'شيتشو', 'شوانغلانغ', 'تسانغشان', 'إرهاي'],
    close: 'إغلاق البرنامج', tabs: ['اليوم الأول', 'اليوم الثاني', 'اليوم الثالث'], times: ['صباحًا', 'بعد الظهر', 'مساءً'],
    days: [
      ['نزهة في مدينة دالي القديمة', 'من محطة دالي نتوجه إلى النزل في المدينة القديمة لإيداع الأمتعة.', 'ننطلق من البوابة الجنوبية في نزهة على طول شارع فوشينغ ونتذوق جبن روشان المشوي في شارع رنمين.', 'نتجول في السوق الليلي، ثم نتناول عشاءً من أطباق شعب باي في فناء تقليدي.'],
      ['شيتشو وضفاف بحيرة إرهاي', 'نركب الدراجات من رصيف لونغكان إلى قرية تسايتسون على المسار المحاذي للبحيرة.', 'نزور منزلًا تقليديًا لشعب باي في شيتشو ونجرب صباغة الأقمشة بالنيلة.', 'نشاهد عودة القوارب إلى مرفأ شوانغلانغ وغروب الشمس خلف جبال تسانغشان.'],
      ['وداع دالي من جبال تسانغشان', 'نصعد بتلفريك غانتونغ ثم نمشي مسافة قصيرة على درب حزام اليشم.', 'بعد النزول نتذوق شعيرية الأرز الباردة بالدجاج ونستلم الأمتعة قبل التوجه إلى محطة دالي.', 'لرحلة عودة مريحة، يُنصح بحجز قطار يغادر بعد السادسة مساءً.']
    ]
  },
  ja: {
    brand: '島の旅日記', city: '大理', duration: '2泊3日', unit: '1名あたり',
    issue: ['大理 · 雲南省', '雲南省 ／ 第3号', '旅の手帖 ／ 03'],
    kicker: ['洱海のほとり', '大理 · 北緯25度', '大理の旅ノート'],
    headline: ['大理の<br>湖畔へ', '大理で<br>夕涼み', '大理へ<br>出発！'],
    highlights: ['湖畔サイクリング・喜洲古鎮・蒼山ロープウェイ', '喜洲の藍染め・洱海の帆船・古城の夜市', '古城の食べ歩き・絞り染め・湖畔サイクリング'],
    cta: ['日程を見る', '3日間の旅程', '旅程を見る'],
    alt: ['雪山とペー族の集落を望む洱海のほとり。パラソルの横を自転車が通り過ぎる。', '蒼山に日が沈む頃、洱海に浮かぶ白い帆の上を鳥が飛ぶ。', '洱海に沿って大理古城、喜洲、双廊を結ぶ手描きの旅の地図。'],
    map: ['大理古城', '喜洲', '双廊', '蒼山', '洱海'],
    close: '旅程を閉じる', tabs: ['1日目', '2日目', '3日目'], times: ['午前', '午後', '夕方'],
    days: [
      ['大理古城を散策', '大理駅から古城の宿へ移動し、荷物を預けます。', '南門から復興路を歩き、人民路で名物の焼きチーズ「乳扇」を味わいます。', '古城の夜市を巡り、中庭でペー族の郷土料理を楽しみます。'],
      ['喜洲と洱海のほとり', '龍龕埠頭から才村まで、湖沿いの遊歩道を自転車で走ります。', '喜洲古鎮でペー族の伝統家屋を見学し、藍の絞り染めを体験します。', '双廊の湖畔で港に戻る帆船を眺め、蒼山に沈む夕日を見送ります。'],
      ['蒼山からの眺めを楽しむ', '感通ロープウェイで山に上がり、玉帯路を少し歩きます。', '下山後は鶏肉入りの冷たい米麺を味わい、荷物を受け取って大理駅へ。', '帰りの列車は18時以降の便がおすすめです。']
    ]
  },
  'zh-Hant': {
    brand: '島嶼日記', city: '大理', duration: '三天兩夜', unit: '每人',
    issue: ['大理 · 雲南', '雲南 ／ 第 03 期', '旅行筆記 ／ 03'],
    kicker: ['洱海湖畔', '大理 · 北緯 25°', '大理旅行手記'],
    headline: ['去大理<br>吹吹風', '大理慢遊<br>向晚而行', '出發吧！<br>大理見'],
    highlights: ['洱海單車遊 · 喜洲古鎮 · 蒼山纜車', '喜洲紮染 · 洱海帆影 · 古城夜市', '古城尋味 · 喜洲紮染 · 環湖騎行'],
    cta: ['查看行程', '查看三日行程', '查看行程表'],
    alt: ['雪峰與白族村落環抱洱海，騎單車的人經過湖畔的陽傘。', '蒼山落日下的洱海，群鳥掠過一艘白帆小船。', '手繪旅行地圖，沿洱海串起大理古城、喜洲和雙廊。'],
    map: ['大理古城', '喜洲', '雙廊', '蒼山', '洱 海'],
    close: '關閉行程', tabs: ['第一天', '第二天', '第三天'], times: ['上午', '下午', '傍晚'],
    days: [
      ['初見大理 · 古城漫步', '抵達大理站，搭車前往古城客棧寄放行李。', '從南門沿復興路散步，到人民路嚐嚐烤乳扇。', '逛古城夜市，在小院品嚐白族風味晚餐。'],
      ['環洱海 · 喜洲與湖畔', '從龍龕碼頭出發，沿生態廊道騎單車到才村。', '前往喜洲古鎮，參觀白族民居，體驗藍白紮染。', '抵達雙廊，在湖畔等帆船歸港，欣賞蒼山落日。'],
      ['登蒼山 · 雲間告別', '搭感通纜車上山，沿玉帶路短程健行。', '下山吃一碗涼雞米線，取行李後前往大理站。', '行程結束，建議預訂 18 點以後的回程班次。']
    ]
  }
}

module.exports = function (html, lang, letter) {
  const t = copy[lang], i = 'abc'.indexOf(letter)
  if (!t || i < 0) return html
  const rtl = lang === 'ar', latin = ['en','es','pt-BR'].includes(lang)
  const font = latin || rtl ? 'Arial,sans-serif' : lang === 'ja' ? '"Yu Gothic","Meiryo",sans-serif' : '"Microsoft JhengHei","PingFang TC",sans-serif'
  const heading = i === 1
    ? (latin ? 'Georgia,"Times New Roman",serif' : lang === 'ja' ? '"Yu Mincho","MS Mincho",serif' : 'PMingLiU,"Songti TC",serif')
    : i === 2 && !latin ? (lang === 'ja' ? '"Yu Mincho",serif' : '"DFKai-SB","KaiTi",serif') : font
  const css = `
body,.kicker b{font-family:${font}}
.brand{font-family:${i === 1 ? heading : font};letter-spacing:.015em}
h1{font-family:${heading};font-size:min(${latin ? '8.5vw' : '8vw'},13.6vh,118px);letter-spacing:${latin ? '-.05em' : '-.025em'};line-height:1.05}
.kicker,.kicker b{letter-spacing:.04em}.spots{font-size:clamp(13px,1.55vw,21px);line-height:1.55;letter-spacing:0}
.buy{gap:2vw}.price{display:grid;grid-template-columns:auto auto;align-items:baseline;gap:2px 6px;line-height:1.1}
.price em{font-size:14px}.price small{grid-column:1 / -1;letter-spacing:.015em;font-size:13px}
.cta{font-size:clamp(14px,1.65vw,22px);padding:15px 19px}.cta:after{margin-left:9px}.close{flex:none}
article p{display:grid;grid-template-columns:minmax(4.5em,auto) 1fr;gap:10px;line-height:1.5}
@media(max-width:720px){
  .brand{font-size:clamp(14px,4.6vw,20px)}.issue{letter-spacing:.07em;font-size:clamp(8px,2.45vw,11px)}
  .hero-art{width:min(84vw,40svh)}.copy{padding:3svh 0 0}
  h1{font-size:min(${latin ? '13vw' : '11.8vw'},6.25svh);margin:1.8svh 0 2svh;text-align:center}
  h1 br{display:block}.spots{text-align:center;font-size:clamp(13px,3.55vw,17px);max-width:100%}
  .buy{margin-top:2.5svh}.price b{font-size:27px}.price em,.price small{font-size:12px}
  .cta{padding:13px 14px;font-size:15px}.cta:after{margin-left:6px}
  article p{display:block}article b{display:block;margin-bottom:3px}
  ${i === 2 ? 'h1:after{width:78%;left:11%}.hero-art{margin-top:0}.spots{margin-top:2svh}' : ''}
}
${lang === 'pt-BR' ? 'h1{font-size:min(6.7vw,12vh,108px)}@media(max-width:720px){h1{font-size:min(12vw,5.8svh)}}' : ''}
${rtl ? `
main,.price{direction:ltr}header,.copy,.price small,.kicker,.spots,.buy{direction:rtl}
${i === 1 ? '' : '@media(min-width:721px){.copy{width:40%;margin-left:0}}'}
.brand,.kicker,.kicker b,h1,.issue,.price small{font-family:Arial,sans-serif;letter-spacing:0}
h1{font-size:min(6.8vw,11vh,100px);line-height:1.28}.cta:after{margin:0 10px 0 0;content:"↖"}.price small{text-align:center}
.issue,.kicker{font-size:16px}.spots{font-size:clamp(15px,1.7vw,23px)}
@media(max-width:720px){.issue,.kicker{font-size:13px}.spots{font-size:15px}h1{font-size:min(11.4vw,5.6svh)}.cta{font-size:14px}}
` : ''}`
  const placeTags = latin || rtl
    ? [[77,379,106],[225,150,54],[346,198,86],[82,121,84],[229,328,52]]
    : null
  let mapIndex = 0
  const trip = t.city + ' · ' + t.duration
  return html
    .replace('lang="zh-CN"', 'lang="' + lang + '"' + (rtl ? ' dir="rtl"' : ''))
    .replace(/<title>.*?<\/title>/, '<title>' + t.brand + ' · ' + trip + '</title>')
    .replace('</style>', css + '\n</style>')
    .replace('岛屿日记', t.brand)
    .replace(/<div class="issue">.*?<\/div>/, '<div class="issue">' + t.issue[i] + '</div>')
    .replace(/role="img" aria-label="[^"]*"/, 'role="img" aria-label="' + t.alt[i] + '"')
    .replace(/<text ([^>]+)>[^<]*<\/text>/g, (_, attrs) => {
      const n = mapIndex++
      if (!placeTags) return '<text ' + attrs + '>' + t.map[n] + '</text>'
      const [x, y, width] = placeTags[n]
      if (rtl) return `<text x="${x + width/2}" y="${y}" font-family="Arial,sans-serif" font-size="18" direction="rtl" text-anchor="middle"${n === 4 ? ' transform="rotate(-23 229 328)"' : ''}>${t.map[n]}</text>`
      return `<text x="${x}" y="${y}" font-family="Arial,sans-serif" font-size="17" textLength="${width}" lengthAdjust="spacingAndGlyphs"${n === 4 ? ' transform="rotate(-23 229 328)"' : ''}>${t.map[n]}</text>`
    })
    .replace(/<div class="kicker">.*?<\/div>/, '<div class="kicker"><b>' + t.duration + '</b>' + t.kicker[i] + '</div>')
    .replace(/<h1>.*?<\/h1>/, '<h1>' + t.headline[i] + '</h1>')
    .replace(/<p class="spots">.*?<\/p>/, '<p class="spots">' + t.highlights[i] + '</p>')
    .replace('<em>¥</em><b>1,680</b> / 人', '<em>CNY</em><b>' + (lang === 'es' ? '1680' : lang === 'pt-BR' ? '1.680' : rtl ? '١٬٦٨٠' : '1,680') + '</b><small>' + t.unit + '</small>')
    .replace(/(<button class="cta" type="button">)[^<]*/, '$1' + t.cta[i])
    .replace('大理 · 三天两晚', trip).replace('关闭行程', t.close)
    .replace(/<div class="tabs">.*?<\/div>/, '<div class="tabs">' + t.tabs.map(s => '<button>' + s + '</button>').join('') + '</div>')
    .replace(/const plan=[^\n]+/, 'const plan=' + JSON.stringify(t.days))
    .replace("['上午','下午','傍晚']", JSON.stringify(t.times))
}
