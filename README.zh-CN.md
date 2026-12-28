# AgentArena 3+1 · AI 网页设计工具

**写一句需求或上传一张参考图，用 AI 快速生成高质量的网页效果图。** 一次看 2–3 版，既能并排比较，也能切换到手机预览，直接点击试用。

## 3 种比赛，1 个融合工坊

| 选一个模式体验 | 怎么用 |
| --- | --- |
| [还原赛](https://nickfast2025.github.io/AgentArena/?lang=zh-CN#match) | **对照原图，比谁还原得更像。** 把参考截图和各版网页并排看，检查布局、配色和细节。 |
| [创意赛](https://nickfast2025.github.io/AgentArena/?lang=zh-CN#coffee) | **同一份需求，比谁设计得更好。** 先隐藏模型名称，试用不同风格的方案，再选出最喜欢的一版。 |
| [性价比赛](https://nickfast2025.github.io/AgentArena/?lang=zh-CN#cost) | **先看效果，再比花费。** 投票后揭晓模型、耗时和估算费用，看看哪一版最值。 |
| [＋ 融合工坊](https://nickfast2025.github.io/AgentArena/?lang=zh-CN#mix) | **每版都有亮点？把它们合成一版。** 选 A 的布局、B 的插画、C 的按钮，或直接框选想保留的部分，合成可交互的 D 版网页。 |

**第一次用**　[免登录试做咖啡店首页](https://nickfast2025.github.io/AgentArena/?lang=zh-CN#mix) → 把「主视觉」从 B 切到 C 看变化 → 点「生成融合版 D」→「导出 HTML」。下载后双击，就能在浏览器里试着点一杯咖啡。

**用自己的需求生成**　[下载完整版](https://github.com/nickfast2025/AgentArena/releases/latest/download/AgentArena.zip)，[连接 Codex 或 Ollama](#用自己的需求生成网页)，点「新建对局」。在线示例和实测回放无需模型额度。

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](guides/README.zh-Hant.md) · [日本語](guides/README.ja.md) · [Español](guides/README.es.md) · [Português](guides/README.pt-BR.md) · [العربية](guides/README.ar.md)

[![并排试用三版咖啡店首页](docs/preview-zh.png)](https://nickfast2025.github.io/AgentArena/?lang=zh-CN#coffee)

## 从三版网页里选出喜欢的部分

在[咖啡店示例](https://nickfast2025.github.io/AgentArena/?lang=zh-CN#coffee)里点「按项融合」，可以分别指定布局、主视觉、标题、配色和主按钮来自哪一版。下图用了 A 的布局、B 的插画和 C 的按钮。改动选择，左侧预览就会更新。

[![从 A、B、C 中选取组件，实时预览 D 版](docs/fusion-zh.png)](https://nickfast2025.github.io/AgentArena/?lang=zh-CN#mix)

想保留更小的细节？打开[已框选四处的耳机示例](https://nickfast2025.github.io/AgentArena/?lang=zh-CN#selection)，删除 A 的「右耳罩」选区，观察 C 版有什么变化。每版最多框选四处。两版融合得到 C，三版融合得到 D。

- **导出 HTML** 保存完整网页。示例的点单和付款均为模拟操作。
- **下载说明 (.md)** 保存框选要求和原始源码，方便交给开发者继续修改。

还可以试试[会议助手](https://nickfast2025.github.io/AgentArena/?lang=zh-CN#notes)、[大理三日游](https://nickfast2025.github.io/AgentArena/?lang=zh-CN#trip)和[耳机商城](https://nickfast2025.github.io/AgentArena/?lang=zh-CN#headphones)。还原赛和性价比赛展示同一轮耳机页面实测，另有[创意对比](https://nickfast2025.github.io/AgentArena/?lang=zh-CN#creative)和[选中 B 的对局](https://nickfast2025.github.io/AgentArena/?lang=zh-CN#forma)可以回放。

## 用自己的需求生成网页

1. **准备模型。** 安装 Node.js 22 或更新版本。登录支持 app-server 的新版 Codex CLI，或在本机 `127.0.0.1:11434` 启动 Ollama 并准备好对话模型。无需安装 npm 依赖。
2. **启动完整版。** 解压 [AgentArena.zip](https://github.com/nickfast2025/AgentArena/releases/latest/download/AgentArena.zip)。Windows 用户双击 [Start.cmd](Start.cmd)，其他系统可在项目目录运行 `node server.mjs`。保留终端窗口，打开 [本机对战台](http://127.0.0.1:4766/?lang=zh-CN)。
3. **生成和对比。** 点「新建对局」→「AI 生成」，选择比赛，填写需求，选 2–3 份方案及模型，点「开始盲选」。还原赛要上传参考图，创意赛可以用同一模型搭配不同设计方向，性价比赛需要不同模型。
4. **融合并导出。** 喜欢某一版就直接导出。想组合多版，点「按项融合」或「框选融合」，选好要保留的部分和融合模型，点「用模型生成」。试用满意后再导出 HTML。

试试把这条需求粘贴到「创意赛」。

> 为一家街角咖啡店设计手机和电脑都能用的首页。突出招牌冷萃、价格和营业时间。点击「选一杯」能选择饮品、加入购物袋并看到合计。

每份方案单独请求一次，使用模型融合会再请求一次。要停止服务，在终端按 Ctrl+C。

### 其他运行方式

- [在线体验](https://nickfast2025.github.io/AgentArena/?lang=zh-CN)或下载 [AgentArena-Offline.html](https://github.com/nickfast2025/AgentArena/releases/latest/download/AgentArena-Offline.html) 离线体验。两者和完整版都能导入可信的单文件 HTML，每份上限 240 KiB。
- 自行部署静态站点可使用 [docs/index.html](docs/index.html)。[所有版本和发布说明](https://github.com/nickfast2025/AgentArena/releases)。
- 已安装 Git 和 Node.js 的用户也可以从源码启动。

```sh
git clone https://github.com/nickfast2025/AgentArena.git
cd AgentArena
node server.mjs
```

### 可选设置

| 可选环境变量 | 用途 |
| --- | --- |
| `ARENA_CODEX_PATH` | 无法自动找到 Codex 时，指定可执行文件的完整路径 |
| `ARENA_CODEX_MODEL` | 指定 Codex 使用的模型 |
| `PORT` | 修改默认端口 4766 |

如果能看到模型却生成失败，请检查 Codex 登录状态或 Ollama 模型文件。每次生成最多等待 5 分钟，失败的方案可以单独重试。

## 数据流向与使用限制

- **生成网页**　使用 Codex 时，需求和所选参考图会提交给模型服务。用 Codex 融合还会提交全部参赛网页源码和组件或选区要求，额外消耗一次账号额度。Ollama 请求发往本机服务，使用截图时需选择支持视觉输入的模型。
- **组合页面**　完整版的框选和按项融合都可以选 Codex 型号或本机 Ollama 模型。点击「用模型生成」才会发出请求。导入自己的网页后，需要选模型才能生成融合版，也可以先离线保存融合说明。框选根据首屏定位完整组件，动态内容可能识别不准，请核对选区类别。模型生成效果可能与本地预览有差异。
- **预览和导出**　预览沙盒限制外部资源，导入网页的脚本会停用，已完成的生成页可以运行内联脚本。单独打开导出的 HTML 时，预览沙盒的限制不再生效。请先检查源码。
- **参考截图**　支持 PNG、JPEG、WebP，最大 16 MiB、3,200 万像素，转换后为最长边不超过 1,440 像素的 JPEG。截图不写入对局历史。请先移除图片、需求和源码中的密钥与敏感资料。
- **历史和排名**　浏览器按访问地址保存最近最多 20 局，容量不足时会减少。个人排行榜只统计历史里已投票的 AI 对局。服务仅供个人本机运行，如需公开展示，请部署静态体验版。

## 如何读懂结果

首段 HTML 耗时记录生成服务收到第一段网页内容的时间。总用时包含等待，输出速度按整个请求时长计算，token 数量来自模型服务。

已收录的模型会预填[标准短上下文参考价](https://developers.openai.com/api/docs/pricing/)，普通输入、缓存输入和输出分别按每百万 token 的美元单价估算。可以自行修改，免费填 0，也可以按模型恢复默认值。未知单价留空。服务商提供单次账单时，可以另外记录实付。订阅用量本身无法确定实付金额。合计只统计当前展示的结果，排除本地推理、失败重试和旧融合版。输出目标不限制实际计费。

AgentArena 面向单文件 HTML 原型，不会改写项目目录、创建 Git 分支或自动提交。

## 语言

首次打开时自动匹配浏览器语言，也可以用顶部菜单切换。浏览器会记住选择。带语言参数的链接优先，例如 [`?lang=ja#trip`](https://nickfast2025.github.io/AgentArena/?lang=ja#trip)。支持 `en`、`zh-CN`、`zh-Hant`、`ja`、`es`、`pt-BR`、`ar`。阿拉伯语界面从右向左排列。耳机网页按原始设计要求保留英文。

## 从源码构建

修改 [src/](src/) 里的前端源码后，在仓库根目录运行 `node build.cjs`。构建脚本会更新 `app.js`、`style.css`、`Offline.html` 和 GitHub Pages 的 `docs/index.html`，只需安装 Node.js。

---

[MIT 许可证](LICENSE) · Copyright © 2026 nickfast2025
