# AgentArena 3+1

**Blind-test AI-generated web pages and combine your favorite parts into one interactive HTML file.**

- **3 ways to compare** — Try two or three pages side by side. Judge the design, check it against a screenshot, or vote before revealing model names, time and estimated cost.
- **1 Fusion Studio** — Pick A’s layout, B’s illustration and C’s button, or draw boxes around the parts you want. Preview the result and export it as HTML.

**AI 网页盲测与融合。** 比设计、还原度和成本，框选各版亮点，合成可交互的网页。[中文体验](https://nickfast2025.github.io/AgentArena/?lang=zh-CN#coffee) · [中文说明](README.zh-CN.md)

[Try without signing in](https://nickfast2025.github.io/AgentArena/?lang=en#coffee) · [Open Fusion Studio](https://nickfast2025.github.io/AgentArena/?lang=en#mix) · [Downloads and release notes](https://github.com/nickfast2025/AgentArena/releases)

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](guides/README.zh-Hant.md) · [日本語](guides/README.ja.md) · [Español](guides/README.es.md) · [Português](guides/README.pt-BR.md) · [العربية](guides/README.ar.md)

[![AgentArena with three interactive coffee shop designs](docs/preview.png)](https://nickfast2025.github.io/AgentArena/?lang=en#coffee)

## Make your first remix

1. Open the [coffee shop](https://nickfast2025.github.io/AgentArena/?lang=en#coffee). Try ordering a drink in each design. Check the total, then switch to the phone preview.
2. Pick a favorite to reveal the styles, or go straight to the [remix studio](https://nickfast2025.github.io/AgentArena/?lang=en#mix). Try A’s layout, B’s illustration and C’s button.
3. Check the result in **D** and export the standalone HTML file. With two entries, the remix is **C**.

Try [a headphone remix with four areas already selected](https://nickfast2025.github.io/AgentArena/?lang=en#selection). Change an area or switch to individual components. The browser updates the preview without calling a model. Confirm the remix to keep an interactive page below the entries. **Export HTML** saves the page. **Download brief (.md)** saves instructions and source code. All shopping interactions are simulated.

## Three ways to compare, one way to combine

| Mode | What to try |
| --- | --- |
| Creative | Compare different directions for the same brief. Try a [meeting assistant](https://nickfast2025.github.io/AgentArena/?lang=en#notes), a [three-day trip to Dali](https://nickfast2025.github.io/AgentArena/?lang=en#trip) or a [headphone store](https://nickfast2025.github.io/AgentArena/?lang=en#headphones). |
| Reproduction | [Compare two pages with the reference](https://nickfast2025.github.io/AgentArena/?lang=en#match). For a new round, give each entry the same screenshot and instructions. |
| Value | [Vote before seeing cost and timing](https://nickfast2025.github.io/AgentArena/?lang=en#cost). For a new round, use different models with the same output target. |
| Fusion Studio | Choose components or mark up to four regions on each preview. You can start as soon as the entries finish, even before voting. |

The screenshot and value demos replay one recorded Forma H1 run from two perspectives. They show recorded outputs and estimated costs. Opening a replay never reruns the models. Older recordings include a [creative comparison](https://nickfast2025.github.io/AgentArena/?lang=en#creative) and a [round where B was chosen](https://nickfast2025.github.io/AgentArena/?lang=en#forma).

## Choose your setup

| What you want to do | Where to start |
| --- | --- |
| Try the examples or review a replay | Open the [hosted demo](https://nickfast2025.github.io/AgentArena/?lang=en). No sign-in is needed. |
| Compare pages without a connection | Save [AgentArena-Offline.html](https://github.com/nickfast2025/AgentArena/releases/latest/download/AgentArena-Offline.html) and open it in your browser. |
| Generate and remix with a model | Extract [AgentArena.zip](https://github.com/nickfast2025/AgentArena/releases/latest/download/AgentArena.zip) and follow the local setup below. |

All three versions can import trusted single-file HTML pages up to 240 KiB each and export your work. You can also host the static file in [docs/index.html](docs/index.html).

**Generate new pages locally.** Install Node.js 22 or later. Use a recent, signed-in Codex CLI with app-server support, or run Ollama with a working chat model at `127.0.0.1:11434`. No npm installation is needed.

On Windows, extract the full archive, double-click [Start.cmd](Start.cmd) and keep the console open. Alternatively, run these commands from a terminal with Git and Node.js installed.

```sh
git clone https://github.com/nickfast2025/AgentArena.git
cd AgentArena
node server.mjs
```

Open [127.0.0.1:4766](http://127.0.0.1:4766/?lang=en) and start a new round. Choose two or three entries. Creative mode lets you run one model with different design directions. Each entry makes a separate request. Use Ctrl+C in the server terminal to stop it.

| Optional environment variable | Purpose |
| --- | --- |
| `ARENA_CODEX_PATH` | Full path to the Codex executable if auto-detection fails |
| `ARENA_CODEX_MODEL` | Override the Codex model |
| `PORT` | Change the local port from 4766 |

If a model appears but fails to generate, check its login or local model files. Each request has a five-minute timeout. You can retry individual entries.

## What runs where

- **Generation.** Codex receives your brief and any reference image. A Codex remix receives the brief, selected components or regions and all source pages. Each request uses your account allowance. Ollama requests go to the local endpoint. Image input requires a vision-capable model.
- **Remixing.** Both editors in the full version let you select a Codex model or a local Ollama model. Only **Generate with model** sends the request. Custom pages need a model for a new design. You can also save the brief offline. Area selection maps the first viewport to whole components. Check the labels, especially for dynamic content. AI output may differ from the preview.
- **Previews.** The sandbox restricts external resources. Imported scripts are disabled in preview. Finished generated pages can run inline scripts. Exported HTML runs outside this sandbox when opened separately. Inspect the source before opening or sharing it.
- **Data.** Images must be PNG, JPEG or WebP, up to 16 MiB and 32 megapixels. They are converted to JPEG with a maximum long edge of 1,440 pixels. Reference images are excluded from history. Remove secrets and sensitive information from images, prompts and source files.
- **Storage.** Up to 20 rounds are kept in this browser per origin, subject to storage space. Only voted live AI rounds in that history count toward the personal leaderboard. Keep the local server private. Publish the static demo only.

## Read the results

Time to first HTML measures when the service received the first fragment. Total time includes waiting. Output speed uses the full request duration. Token counts come from the model provider.

Known models start with [standard short-context reference rates](https://developers.openai.com/api/docs/pricing/) in USD per million uncached input, cached input and output tokens. Edit them in your browser, enter zero for free usage or reset each model to its defaults. Unknown rates stay blank. Record actual payments separately from a provider bill. Subscription usage alone cannot establish a dollar price. Totals cover displayed generations and exclude local inference, failed attempts and superseded remixes. An output target does not cap charges.

AgentArena works with self-contained HTML prototypes. It does not edit project directories or create Git branches.

## Languages

The interface follows your browser language on first use. The top menu remembers your choice. A link with a language code takes priority, for example [`?lang=ja#trip`](https://nickfast2025.github.io/AgentArena/?lang=ja#trip). Supported codes are `en`, `zh-CN`, `zh-Hant`, `ja`, `es`, `pt-BR` and `ar`. Arabic uses a right-to-left layout. The headphone pages stay in English to match their original brief.

## Build from source

Edit the front end in [src/](src/) and run `node build.cjs` from the repository root. The build refreshes `app.js`, `style.css`, `Offline.html` and the GitHub Pages demo in `docs/index.html`. Node.js is the only build dependency.

---

[MIT License](LICENSE) · Copyright © 2026 nickfast2025
