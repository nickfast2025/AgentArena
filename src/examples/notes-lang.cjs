'use strict'
// Values match complete text nodes or accessible names so no inline script,
// CSS variable or element hook changes in translated or mixed pages.
const columns = ['zh-CN', 'en', 'ja', 'es', 'zh-Hant', 'pt-BR', 'ar']
const rows = [
  ['EchoNote · 智能会议笔记', 'EchoNote · AI meeting notes', 'EchoNote · AI議事録', 'EchoNote · Notas de reuniones con IA', 'EchoNote · 智慧會議筆記', 'EchoNote · Notas de reunião com IA', 'EchoNote · ملاحظات اجتماعات ذكية'],
  ['会议转写', 'Transcripts', '文字起こし', 'Transcripción', '會議逐字稿', 'Transcrição', 'التفريغ النصي'],
  ['智能摘要', 'Summaries', 'AI要約', 'Resumen', '智慧摘要', 'Resumo', 'الملخص'],
  ['行动清单', 'Action items', 'タスク管理', 'Tareas', '待辦清單', 'Tarefas', 'المهام'],
  ['查看示例 ↗', 'View demo ↗', 'デモを見る ↗', 'Ver ejemplo ↗', '查看範例 ↗', 'Ver exemplo ↗', 'عرض مثال ↖'],

  ['AI 智能会议助手', 'AI meeting assistant', 'AI会議アシスタント', 'Asistente de reuniones con IA', 'AI 會議助理', 'Assistente de reuniões com IA', 'مساعد الاجتماعات الذكي'],
  ['把会议变成', 'From talk', '会議から', 'De la voz', '把會議變成', 'Da conversa', 'من الحوار'],
  ['下一步行动。', 'to action.', '次の一歩へ。', 'a la acción.', '下一步行動。', 'à ação.', 'إلى التنفيذ.'],
  ['自动转写会议，提炼关键决策，', 'Get a transcript, key decisions and', '会話を文字にして決定事項を要約。', 'Obtén la transcripción, los acuerdos', '自動產生逐字稿，整理重要決議，', 'Transcreva reuniões, resuma decisões', 'نحوّل الكلام إلى نص ونلخّص القرارات'],
  ['把每项待办交给对应的人。', 'a clear owner for every task.', 'タスクごとに担当者も明確に。', 'y un responsable para cada tarea.', '讓每項待辦都有明確的負責人。', 'e defina quem fará cada tarefa.', 'ونوضّح المسؤول عن كل مهمة.'],
  ['体验会议笔记', 'Try meeting notes', '議事録を試す', 'Probar las notas', '體驗會議筆記', 'Testar as notas', 'جرّب الملاحظات'],
  ['春季新品发布会筹备的录音、转写和智能待办示意图', 'Spring launch audio, transcript and action items', '春の新製品発表会に向けた会議の録音、文字起こしとタスク', 'Audio, transcripción y tareas del lanzamiento de primavera', '春季新品發表會籌備會議的錄音、逐字稿和待辦清單', 'Áudio, transcrição e tarefas do lançamento de primavera', 'تسجيل اجتماع إطلاق منتجات الربيع ونصّه وقائمة المهام'],
  ['林', 'L', '林', 'L', '林', 'L', 'ل'],
  ['林可', 'Leo', '林', 'Leo', '林可', 'Léo', 'ليث'],
  ['发布会定在 3 月 18 日晚八点，采用', 'The launch goes live on March 18', '発表会は3月18日20時から', 'La presentación será el 18 de marzo', '發表會訂在 3 月 18 日晚間八點，採用', 'O lançamento será em 18 de março,', 'سنطلق المنتجات يوم 18 مارس'],
  ['线上直播。', 'at 8 pm.', 'ライブ配信します。', 'a las 20:00, en directo.', '線上直播。', 'ao vivo, às 20h.', 'في الثامنة مساءً عبر بث مباشر.'],
  ['陈', 'M', '森', 'M', '陳', 'M', 'م'],
  ['陈宇', 'Mia', '森', 'Mía', '陳宇', 'Mia', 'مها'],
  ['那我负责直播间…', 'I’ll run the stream…', '配信は私が…', 'Me ocupo del directo…', '那我負責直播間…', 'Eu cuido da transmissão…', 'سأتولى البث…'],
  ['转写中', 'Live', '録音中', 'En vivo', '轉錄中', 'Ao vivo', 'مباشر'],
  ['智能待办', 'Action items', 'タスク', 'Tareas', '智慧待辦', 'Tarefas', 'قائمة المهام'],
  ['陈宇 · 测试直播设备', 'Mia · Test the equipment', '森 · 配信機材のテスト', 'Mía · Probar el equipo', '陳宇 · 測試直播設備', 'Mia · Testar o equipamento', 'مها · اختبار أجهزة البث'],
  ['周然 · 交付海报终稿', 'Kai · Deliver final poster', '原 · ポスターの納品', 'Kai · Entregar el cartel', '周然 · 交付海報定稿', 'Caio · Entregar o cartaz', 'نور · تسليم الملصق'],

  ['Voice intelligence', 'Voice intelligence', 'AI音声認識', 'Inteligencia de voz', '智慧語音辨識', 'Inteligência de voz', 'تقنية الصوت الذكية'],
  ['声音落下，', 'Voices fade.', '声が消えても', 'La voz pasa.', '聲音落下，', 'A voz passa.', 'تنتهي الجلسة،'],
  ['重点留下。', 'Ideas stay.', '要点は残る。', 'La idea queda.', '重點留下。', 'A ideia fica.', 'وتبقى الأفكار.'],
  ['实时转写每一句，自动整理会议摘要。', 'Live transcripts and clear summaries.', 'リアルタイムで文字起こしと要約。', 'Transcribe y resume en directo.', '即時轉錄發言，自動整理會議摘要。', 'Transcrição ao vivo e resumo automático.', 'تفريغ مباشر للكلام وملخص تلقائي.'],
  ['散会时，行动清单已经就绪。', 'Your to-do list is ready when you are.', '会議の終了と同時にタスクが揃います。', 'Al terminar, ya tienes tus tareas.', '散會時，待辦清單已經備妥。', 'Ao final, suas tarefas já estão prontas.', 'وعند نهاية الاجتماع، تجد مهامك جاهزة.'],
  ['体验一场会议', 'Explore a meeting', '会議を体験する', 'Explorar la reunión', '體驗一場會議', 'Explorar reunião', 'استكشف اجتماعًا'],
  ['立体音频声波', 'A three-dimensional audio waveform', '立体的な音声波形', 'Onda de audio tridimensional', '立體音訊波形', 'Onda sonora tridimensional', 'موجة صوتية ثلاثية الأبعاد'],

  ['你的会议搭子', 'Your meeting buddy', '会議の相棒', 'Tu aliado en las reuniones', '你的會議好夥伴', 'Seu parceiro de reuniões', 'رفيقك في الاجتماعات'],
  ['只管聊，', 'You talk.', 'お話はお任せ。', 'Tú habla.', '儘管聊，', 'Você fala.', 'تحدّث براحتك.'],
  ['我来记。', 'I take notes.', 'メモは僕に。', 'Yo apunto.', '我來記。', 'Eu anoto.', 'سأدوّن لك.'],
  ['转写发言，整理摘要，列好待办。', 'Transcripts, summaries and to-dos.', '会話を文字にして、要点とタスクを整理。', 'Transcripciones, resúmenes y tareas.', '轉錄發言、整理摘要、列出待辦。', 'Transcrições, resumos e tarefas.', 'نص الاجتماع وملخصه والمهام في مكان واحد.'],
  ['让好点子跟着你走出会议室。', 'Take your best ideas with you.', 'ひらめきを会議室に置き忘れない。', 'Llévate las ideas que importan.', '讓好點子跟著你走出會議室。', 'Leve as boas ideias com você.', 'خذ أفكارك معك بعد الاجتماع.'],
  ['试试智能笔记', 'Try AI notes', 'AI議事録を試す', 'Probar notas con IA', '試試智慧筆記', 'Testar notas com IA', 'جرّب التدوين الذكي'],
  ['戴着耳机的小花和它的待办清单伙伴', 'A flower wearing headphones with a smiling checklist', 'ヘッドホンをつけたお花と笑顔のチェックリスト', 'Una flor con auriculares y su lista de tareas sonriente', '戴著耳機的小花和它的待辦清單夥伴', 'Uma flor de fones de ouvido e sua lista de tarefas sorridente', 'زهرة ترتدي سماعات بجوار قائمة مهام مبتسمة'],

  ['春季新品发布会筹备', 'Spring launch planning', '春の新製品発表会の準備', 'Lanzamiento de primavera', '春季新品發表會籌備', 'Lançamento de primavera', 'التحضير لإطلاق منتجات الربيع'],
  ['关闭', 'Close', '閉じる', 'Cerrar', '關閉', 'Fechar', 'إغلاق'],
  ['周一 10:00 · 3 人参会 · 演示片段', 'Mon, 10 am · 3 participants · Sample clip', '月曜 10:00 · 参加者3名 · サンプル音声の抜粋', 'Lunes, 10:00 · 3 personas · Ejemplo', '週一 10:00 · 3 人與會 · 示範片段', 'Segunda, 10h · 3 pessoas · Exemplo', 'الاثنين 10:00 · 3 مشاركين · نموذج'],
  ['转写原文', 'Transcript', '文字起こし', 'Transcripción', '逐字稿', 'Transcrição', 'النص'],
  ['会议摘要', 'Summary', '要約', 'Resumen', '會議摘要', 'Resumo', 'الملخص'],
  ['行动项', 'Tasks', 'タスク', 'Tareas', '待辦事項', 'Tarefas', 'المهام'],
  ['林可　00:08', 'Leo · 00:08', '林　00:08', 'Leo · 00:08', '林可　00:08', 'Léo · 00:08', 'ليث · 00:08'],
  ['发布会定在 3 月 18 日晚八点，采用线上直播。我今天把流程表发到群里。', 'The launch goes live on March 18 at 8 pm. I’ll share the run sheet in our group chat today.', '発表会は3月18日20時からライブ配信します。今日中に進行表をグループチャットで共有します。', 'La presentación será el 18 de marzo a las 20:00, en directo. Hoy compartiré el programa en el chat del grupo.', '發表會訂在 3 月 18 日晚間八點，採用線上直播。我今天會把流程表傳到群組。', 'O lançamento será em 18 de março, ao vivo, às 20h. Vou mandar o roteiro no grupo hoje.', 'سنطلق المنتجات يوم 18 مارس في الثامنة مساءً عبر بث مباشر. سأرسل جدول الفعالية إلى المجموعة اليوم.'],
  ['陈宇　00:34', 'Mia · 00:34', '森　00:34', 'Mía · 00:34', '陳宇　00:34', 'Mia · 00:34', 'مها · 00:34'],
  ['那我负责直播间，周三之前把设备测试完。', 'I’ll run the stream and test the equipment before Wednesday.', '配信は私が担当します。水曜までに機材のテストを済ませます。', 'Me ocupo del directo y probaré el equipo antes del miércoles.', '那我負責直播間，週三前會完成設備測試。', 'Eu cuido da transmissão e vou testar o equipamento antes de quarta.', 'سأتولى إدارة البث وأختبر الأجهزة قبل يوم الأربعاء.'],
  ['周然　00:51', 'Kai · 00:51', '原　00:51', 'Kai · 00:51', '周然　00:51', 'Caio · 00:51', 'نور · 00:51'],
  ['我来做预热海报，周五交终稿。主视觉沿用春季系列的薄荷绿。', 'I’ll design the teaser poster and deliver it on Friday. I’ll use the mint green from the spring collection.', '告知ポスターは私が作成して金曜に納品します。メインカラーは春のシリーズと同じミントグリーンにします。', 'Diseñaré el cartel promocional y lo entregaré el viernes. Usaré el verde menta de la colección de primavera.', '我來設計預告海報，週五交定稿。主視覺會沿用春季系列的薄荷綠。', 'Vou criar o cartaz de divulgação e entregar a versão final na sexta. Vou usar o verde-menta da coleção de primavera.', 'سأصمم الملصق الدعائي وأسلّم النسخة النهائية يوم الجمعة. سأستخدم اللون الأخضر النعناعي من مجموعة الربيع.'],
  ['时间与形式', 'When and where', '日時と形式', 'Fecha y formato', '時間與形式', 'Data e formato', 'الموعد وطريقة العرض'],
  ['春季新品发布会定于 3 月 18 日 20:00 线上直播。', 'The spring product launch will stream live on March 18 at 8 pm.', '春の新製品発表会は3月18日20時からライブ配信します。', 'La presentación de primavera se emitirá en directo el 18 de marzo a las 20:00.', '春季新品發表會訂於 3 月 18 日 20:00 線上直播。', 'O lançamento da coleção de primavera será transmitido ao vivo em 18 de março, às 20h.', 'يُبثّ إطلاق منتجات الربيع مباشرة يوم 18 مارس الساعة 8 مساءً.'],
  ['视觉方向', 'Visual direction', 'デザイン方針', 'Diseño', '視覺方向', 'Identidade visual', 'الهوية البصرية'],
  ['预热海报沿用春季系列的薄荷绿，周五完成终稿。', 'The teaser poster will use the spring collection’s mint green. Final artwork is due Friday.', '告知ポスターは春のシリーズのミントグリーンを使用。金曜に納品予定です。', 'El cartel usará el verde menta de la colección de primavera. La entrega es el viernes.', '預告海報沿用春季系列的薄荷綠，週五完成定稿。', 'O cartaz usará o verde-menta da coleção de primavera. A entrega final é na sexta.', 'سيحمل الملصق اللون الأخضر النعناعي لمجموعة الربيع، وموعد تسليمه يوم الجمعة.'],
  ['后续安排', 'Next steps', '今後の対応', 'Próximos pasos', '後續安排', 'Próximos passos', 'الخطوات التالية'],
  ['林可同步流程，陈宇测试直播设备，周然交付海报。', 'Leo shares the run sheet, Mia tests the equipment and Kai delivers the poster.', '林が進行表を共有し、森が配信機材をテスト、原がポスターを納品します。', 'Leo comparte el programa, Mía prueba el equipo y Kai entrega el cartel.', '林可分享流程表，陳宇測試直播設備，周然交付海報。', 'Léo compartilha o roteiro, Mia testa o equipamento e Caio entrega o cartaz.', 'يرسل ليث الجدول، وتختبر مها الأجهزة، وتسلّم نور الملصق.'],
  ['林可 · 发送流程表 · 今天', 'Leo · Share run sheet · Today', '林 · 進行表を共有 · 本日', 'Leo · Enviar el programa · Hoy', '林可 · 傳送流程表 · 今天', 'Léo · Enviar o roteiro · Hoje', 'ليث · إرسال الجدول · اليوم'],
  ['陈宇 · 测试直播设备 · 周三前', 'Mia · Test equipment · Before Wed', '森 · 配信機材をテスト · 水曜まで', 'Mía · Probar el equipo · Antes del miércoles', '陳宇 · 測試直播設備 · 週三前', 'Mia · Testar equipamento · Antes de quarta', 'مها · اختبار أجهزة البث · قبل الأربعاء'],
  ['周然 · 交付海报终稿 · 周五', 'Kai · Deliver poster · Friday', '原 · ポスターを納品 · 金曜', 'Kai · Entregar el cartel · Viernes', '周然 · 交付海報定稿 · 週五', 'Caio · Entregar o cartaz · Sexta', 'نور · تسليم الملصق · الجمعة'],
  ['勾选即可标记完成。', 'Check a box to mark a task complete.', 'チェックを入れると完了になります。', 'Marca una tarea para darla por hecha.', '勾選即可標記為已完成。', 'Marque uma tarefa para concluir.', 'ضع علامة على المهمة عند إنجازها.']
]

module.exports = function translateNotes(html, lang, letter) {
  const column=columns.indexOf(lang)
  if(column<=0)return html
  const strings=new Map(rows.map(row=>[row[0],row[column]]))
  const localized=html.replace('lang="zh-CN"','lang="'+lang+'"')
    .replace(/>([^<>]+)</g,(match,text)=>strings.has(text)?'>'+strings.get(text)+'<':match)
    .replace(/aria-label="([^"]+)"/g,(match,text)=>strings.has(text)?'aria-label="'+strings.get(text)+'"':match)
  const latin=['es','en','pt-BR'].includes(lang)
  const title=lang==='es'?'min(5.3vw,9.6vh)':latin?'min(6.05vw,10.45vh)':'min(5.6vw,10.4vh)'
  const localeCss=`
  h1{font-size:${title};line-height:1.12;letter-spacing:${latin?'-.055em':'-.045em'}}
  .copy p{font-size:clamp(14px,1.75vw,26px)}
  .tabs button{white-space:nowrap;flex:1 0 auto}
  .content label{display:flex;align-items:baseline;gap:10px;line-height:1.4}
  .content label input{margin:0;flex:none;align-self:center}
  .row button{flex:none}
  ${letter==='c'&&latin?'h1:after{width:5.1em}':''}
  ${lang==='ja'?'body{font-family:"Yu Gothic UI","Hiragino Sans",Meiryo,sans-serif}':''}
  ${lang==='zh-Hant'?'body{font-family:"Microsoft JhengHei","PingFang TC",sans-serif}':''}
  ${lang==='ar'?'.copy,nav,.navBtn,dialog{direction:rtl}.logo{direction:ltr}h1,h2,.tag,button{letter-spacing:0}h1{line-height:1.34}.cta:after{transform:scaleX(-1)}.hero-art text{direction:rtl;text-anchor:end}.hero-art text[font-size="12"]{direction:ltr;text-anchor:start}.copy{width:41.5%}.tag{transform:none}':''}
  @media(max-aspect-ratio:10/11){
    h1{font-size:min(${lang==='es'?'11vw':'12vw'},5.55svh)}
    .copy{width:94%}
    .copy p{font-size:clamp(14px,1.8svh,18px)}
    .tabs{gap:6px}.tabs button{font-size:14px}
  }
  @media(max-width:355px){.tabs button{font-size:12px}.navBtn{padding:5px 8px}.logo{font-size:19px}.copy p{font-size:13px}}
  `
  return localized.replace('</style>', localeCss+'</style>')
    .replace('x="61" y="38" font-size="19"', 'x="56" y="38" font-size="17"')
}
