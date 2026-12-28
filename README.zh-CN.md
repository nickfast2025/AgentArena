# AgentArena 3+1 · AI 网页盲测与融合

**同一份需求，并排试用 2–3 版 AI 生成的网页。先盲选，再把喜欢的部分合成一份可交互的 HTML。**

- **3 种比赛**　创意赛比设计，还原赛对照原图，性价比赛投票后揭晓模型、耗时和估算费用。
- **1 个融合工坊**　选 A 的布局、B 的插画、C 的按钮，或直接框选想保留的区域。预览满意后，导出单文件 HTML。

[免登录体验](https://nickfast2025.github.io/AgentArena/?lang=zh-CN#coffee) · [直接进入融合工坊](https://nickfast2025.github.io/AgentArena/?lang=zh-CN#mix) · [版本下载和发布说明](https://github.com/nickfast2025/AgentArena/releases)

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](guides/README.zh-Hant.md) · [日本語](guides/README.ja.md) · [Español](guides/README.es.md) · [Português](guides/README.pt-BR.md) · [العربية](guides/README.ar.md)

[![AgentArena 咖啡点单示例，三种设计并排展示](docs/preview-zh.png)](https://nickfast2025.github.io/AgentArena/?lang=zh-CN#coffee)

## 先试一次 3+1

1. 打开[咖啡点单](https://nickfast2025.github.io/AgentArena/?lang=zh-CN#coffee)，在三版网页里各点一杯饮品，看看购物袋金额是否正确，再切换成手机预览。
2. 可以先投票揭晓作者，也可以直接打开[融合工坊](https://nickfast2025.github.io/AgentArena/?lang=zh-CN#mix)。试试 A 的布局、B 的主图和 C 的按钮。
3. 预览 **D 版**，满意后导出单文件 HTML。两份方案融合时，结果是 **C 版**。

[![融合工坊将 A 的布局、B 的插画和 C 的按钮合成 D 版咖啡店首页](docs/fusion-zh.png)](https://nickfast2025.github.io/AgentArena/?lang=zh-CN#mix)

打开[已框选四处的耳机示例](https://nickfast2025.github.io/AgentArena/?lang=zh-CN#selection)，挪动选区或切换到按项融合，即可看见本地预览，不消耗额度。确认后，成品会保留在参赛方案下方。**导出 HTML** 保存可打开的网页，**下载说明 (.md)** 保存要求和源码。点单、购物和付款均为演示。

## 三种比赛，一个融合工坊

| 入口 | 怎么玩 |
| --- | --- |
| 创意赛 | 用同一份需求探索不同设计。试试[会议助手](https://nickfast2025.github.io/AgentArena/?lang=zh-CN#notes)、[大理三日游](https://nickfast2025.github.io/AgentArena/?lang=zh-CN#trip)和[耳机商城](https://nickfast2025.github.io/AgentArena/?lang=zh-CN#headphones)。 |
| 还原赛 | [对照原图与两份网页](https://nickfast2025.github.io/AgentArena/?lang=zh-CN#match)。自己开赛时，每份方案收到相同的截图和还原要求。 |
| 性价比赛 | [先盲选，再看耗时、用量与费用](https://nickfast2025.github.io/AgentArena/?lang=zh-CN#cost)。自己开赛时，选择不同模型，设定相同的输出目标。 |
| 融合工坊 | 按项挑选组件，或在每张预览里框选最多四处。方案生成完就可以开始，无需先投票。 |

还原赛和性价比赛从两个角度展示同一轮 Forma H1 实测。页面使用已记录的结果和折算费用，打开回放不会重新调用模型。另有两份早期记录，分别是[创意方向对比](https://nickfast2025.github.io/AgentArena/?lang=zh-CN#creative)和[选中 B 的对局](https://nickfast2025.github.io/AgentArena/?lang=zh-CN#forma)。

## 选择运行方式

| 想做什么 | 如何开始 |
| --- | --- |
| 试用示例、查看对局回放 | 打开[在线体验站](https://nickfast2025.github.io/AgentArena/?lang=zh-CN)，无需登录。 |
| 断网时对比网页 | 保存 [AgentArena-Offline.html](https://github.com/nickfast2025/AgentArena/releases/latest/download/AgentArena-Offline.html)，双击用浏览器打开。 |
| 选择模型生成或融合网页 | 下载并解压 [AgentArena.zip](https://github.com/nickfast2025/AgentArena/releases/latest/download/AgentArena.zip)，按下方说明启动本机服务。 |

三个版本均支持导出作品、导入可信的单文件 HTML，每份上限 240 KiB。自行部署静态体验站时，使用 [docs/index.html](docs/index.html)。

**在本机生成新网页。** 需要 Node.js 22 或更新版本。模型可选择已登录、支持 app-server 的新版 Codex CLI，或运行在 `127.0.0.1:11434` 且能正常推理的 Ollama 对话模型。无需安装 npm 依赖。

Windows 用户解压后双击 [Start.cmd](Start.cmd)，运行期间保留启动窗口。已安装 Git 和 Node.js 的用户也可以在终端运行以下命令。

```sh
git clone https://github.com/nickfast2025/AgentArena.git
cd AgentArena
node server.mjs
```

打开 [127.0.0.1:4766](http://127.0.0.1:4766/?lang=zh-CN)，点击「新建对局」，选两份或三份方案。创意赛允许同一模型使用不同设计方向，每份方案分别请求一次。要停止服务，在运行服务的终端按 Ctrl+C。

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
