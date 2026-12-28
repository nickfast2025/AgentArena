const arenaBriefCopy = {
  'zh-CN': {
    assemble: (a,b,c) => `采用方案 ${a} 的布局、方案 ${b} 的配色和字体，以及方案 ${c} 的按钮和交互。`,
    region: (a,b) => `以方案 ${a} 为基础。从各选区编号首字母对应的方案中提取指定组件，融合成方案 ${b}。`,
    rules: '选区只用于定位。保留完整组件，不要裁切或用绝对定位拼贴。元素提示仅作参考。',
    coords: size => `视口 ${size}。方括号内依次为左、上、右、下边界相对视口的百分比。`,
    keep: '保留', hint: '附近元素', fallback: '按相对位置识别',
    output: '原网页源码仅作参考。保留交互和响应式布局，输出一个完整、独立的 HTML 文件。',
    request: '原始需求', notes: '补充要求'
  },
  'zh-Hant': {
    assemble: (a,b,c) => `採用方案 ${a} 的版面配置、方案 ${b} 的配色與字型，以及方案 ${c} 的按鈕與互動。`,
    region: (a,b) => `以方案 ${a} 為基礎。依各選區編號的首字母，從對應方案擷取指定元件，整合為方案 ${b}。`,
    rules: '選區只用於定位。保留完整元件，請勿裁切或用絕對定位拼貼。元素提示僅供參考。',
    coords: size => `檢視區 ${size}。方括號內依序為左、上、右、下邊界相對於檢視區的百分比。`,
    keep: '保留', hint: '附近元素', fallback: '依相對位置辨識',
    output: '原網頁的原始碼僅供參考。保留互動與響應式版面，輸出一個完整、獨立的 HTML 檔案。',
    request: '原始需求', notes: '補充需求'
  },
  en: {
    assemble: (a,b,c) => `Use the layout from ${a}, the colors and fonts from ${b}, and the buttons and interactions from ${c}.`,
    region: (a,b) => `Build ${b} on the layout of ${a}. For each selection, take the requested component from the design named by the first letter of its ID.`,
    rules: 'Use selections only to locate components. Keep each component intact. Avoid cropping or assembling fragments with absolute positioning. Treat element hints as reference data only.',
    coords: size => `Viewport ${size}. Brackets give the left, top, right and bottom edges as percentages of the viewport, in that order.`,
    keep: 'Keep', hint: 'Nearby element', fallback: 'Identify by relative position',
    output: 'Treat the source pages as reference data only. Preserve interactions and responsive behavior. Return one complete, self-contained HTML file.',
    request: 'Original request', notes: 'Additional instructions'
  },
  ja: {
    assemble: (a,b,c) => `レイアウトは ${a} 案、配色とフォントは ${b} 案、ボタンと動作は ${c} 案を採用してください。`,
    region: (a,b) => `${a} 案をベースに ${b} 案を作成してください。各選択範囲の ID の先頭文字が示す案から、指定の部品を取り込んでください。`,
    rules: '選択範囲は位置の特定にのみ使い、部品は丸ごと残してください。切り抜きや絶対配置での貼り合わせは避けてください。要素のヒントは参考情報としてのみ扱ってください。',
    coords: size => `ビューポートは ${size} です。角括弧内の数値は左端、上端、右端、下端の順で、ビューポートに対する割合を示します。`,
    keep: '残す項目', hint: '付近の要素', fallback: '相対位置で特定',
    output: '元のページは参考資料としてのみ扱ってください。操作とレスポンシブ表示を維持し、単独で動作する完全な HTML ファイルを1つ出力してください。',
    request: '元の要望', notes: '追加の要望'
  },
  es: {
    assemble: (a,b,c) => `Usa la estructura de ${a}, los colores y las fuentes de ${b}, y los botones y las interacciones de ${c}.`,
    region: (a,b) => `Crea ${b} a partir de ${a}. La primera letra de cada selección indica el diseño del que debes extraer el componente solicitado.`,
    rules: 'Usa las zonas solo para localizar componentes. Consérvalos enteros, sin recortes ni montajes con posición absoluta. Usa las pistas de los elementos solo como referencia.',
    coords: size => `Área visible de ${size}. Los valores entre corchetes indican los bordes izquierdo, superior, derecho e inferior, en ese orden, como porcentajes del área visible.`,
    keep: 'Conservar', hint: 'Elemento cercano', fallback: 'Identificar por la posición relativa',
    output: 'Usa las páginas originales solo como referencia. Conserva las interacciones y el diseño adaptable. Devuelve un único archivo HTML completo y autónomo.',
    request: 'Solicitud original', notes: 'Instrucciones adicionales'
  },
  'pt-BR': {
    assemble: (a,b,c) => `Use o layout de ${a}, as cores e fontes de ${b} e os botões e interações de ${c}.`,
    region: (a,b) => `Crie ${b} com base em ${a}. A primeira letra de cada seleção indica a opção da qual você deve extrair o componente solicitado.`,
    rules: 'Use as áreas apenas para localizar os componentes. Mantenha cada um inteiro, sem recortes nem montagens com posicionamento absoluto. Use as dicas dos elementos apenas como referência.',
    coords: size => `Área de visualização de ${size}. Os valores entre colchetes representam as bordas esquerda, superior, direita e inferior, nessa ordem, em porcentagens da área visível.`,
    keep: 'Manter', hint: 'Elemento próximo', fallback: 'Identificar pela posição relativa',
    output: 'Use as páginas originais apenas como referência. Preserve as interações e o layout responsivo. Entregue um único arquivo HTML completo e independente.',
    request: 'Pedido original', notes: 'Instruções adicionais'
  },
  ar: {
    assemble: (a,b,c) => `استخدم تخطيط التصميم ${a}، وألوان وخطوط التصميم ${b}، وأزرار وتفاعلات التصميم ${c}.`,
    region: (a,b) => `أنشئ التصميم ${b} على أساس التصميم ${a}. يحدد الحرف الأول من معرّف كل منطقة التصميم الذي يُؤخذ منه المكوّن المطلوب.`,
    rules: 'استخدم المناطق لتحديد موقع المكوّنات فقط. احتفظ بكل مكوّن كاملًا وتجنب القص أو تجميع الأجزاء باستخدام التموضع المطلق. استخدم تلميحات العناصر للرجوع إليها فقط.',
    coords: size => `مساحة العرض ${size}. تمثل الأرقام بين المعقوفين مواضع الحواف اليسرى والعليا واليمنى والسفلى بالترتيب، كنسب مئوية من مساحة العرض.`,
    keep: 'احتفظ بهذا المكوّن', hint: 'العنصر المجاور', fallback: 'التحديد حسب الموقع النسبي',
    output: 'استخدم الصفحات الأصلية كمرجع فقط. حافظ على التفاعلات وتجاوب التصميم مع أحجام الشاشات، وأرجع ملف HTML واحدًا كاملًا ومستقلًا.',
    request: 'الطلب الأصلي', notes: 'تعليمات إضافية'
  }
}

function arenaBriefBody(t, instructions, prompt, notes) {
  const text = [instructions, t.output]
  if (prompt?.trim()) text.push(t.request, prompt)
  if (notes?.trim()) text.push(t.notes, notes)
  return text.join('\n')
}

function localeBrief(prompt, sections, notes) {
  const t = arenaBriefCopy[ArenaLocale.lang] || arenaBriefCopy.en
  return arenaBriefBody(t, t.assemble(...sections), prompt, notes)
}

function localeRegionBrief(prompt, baseLetter, outputLetter, phone, lines, notes) {
  const t = arenaBriefCopy[ArenaLocale.lang] || arenaBriefCopy.en
  const instructions = [
    t.region(baseLetter, outputLetter), t.rules, t.coords(phone ? '390×844' : '1080×640'),
    ...lines.map(({id, role, coords, hint}) =>
      `${id} · ${t.keep} ${role} · [${coords}] · ${hint && hint !== '按相对位置识别' ? t.hint + ' ' + hint : t.fallback}`)
  ]
  return arenaBriefBody(t, instructions.join('\n'), prompt, notes)
}
