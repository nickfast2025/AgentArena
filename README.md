# AgentArena 3+1 · AI Web Design

**Turn a brief or screenshot into two or three interactive web mockups in one go.** Try each design on desktop and mobile, then combine the best parts into one HTML file.

**用 AI 快速生成多版高质量网页效果图。** 对照原图比还原度，同一需求比设计，看效果比花费，再把各版亮点合成一页。[中文指南](README.zh-CN.md) · [中文体验](https://nickfast2025.github.io/AgentArena/?lang=zh-CN#mix)

## Three ways to compare, one Fusion Studio

| Try a mode | What to look for |
| --- | --- |
| [Reproduction](https://nickfast2025.github.io/AgentArena/?lang=en#match) · [还原赛](https://nickfast2025.github.io/AgentArena/?lang=zh-CN#match) | **Which page looks closest to the original?** Compare layout, colors and details against the same screenshot. |
| [Creative](https://nickfast2025.github.io/AgentArena/?lang=en#coffee) · [创意赛](https://nickfast2025.github.io/AgentArena/?lang=zh-CN#coffee) | **Which design fits the brief best?** Try each version and pick a favorite before seeing the model names. |
| [Value](https://nickfast2025.github.io/AgentArena/?lang=en#cost) · [性价比赛](https://nickfast2025.github.io/AgentArena/?lang=zh-CN#cost) | **Which result is worth the cost?** Vote first, then compare models, generation time and estimated cost. |
| [+ Fusion Studio](https://nickfast2025.github.io/AgentArena/?lang=en#mix) · [融合工坊](https://nickfast2025.github.io/AgentArena/?lang=zh-CN#mix) | **Want a bit of each?** Pick A’s layout, B’s illustration and C’s button, or draw boxes around the parts to keep. Try the result as a fourth page. |

**Try it without signing in.** Open the [coffee shop remix](https://nickfast2025.github.io/AgentArena/?lang=en#mix). Switch **Artwork** from B to C to see it change. Click **Create fusion D**, then **Export HTML**. Open the file and try adding a drink to the bag.

**Generate your own designs.** [Download the full version](https://github.com/nickfast2025/AgentArena/releases/latest/download/AgentArena.zip), [connect Codex or Ollama](#generate-from-your-own-brief) and select **New round**. The online examples and recorded runs use no model credits.

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](guides/README.zh-Hant.md) · [日本語](guides/README.ja.md) · [Español](guides/README.es.md) · [Português](guides/README.pt-BR.md) · [العربية](guides/README.ar.md)

[![Three interactive coffee shop designs side by side](docs/preview.png)](https://nickfast2025.github.io/AgentArena/?lang=en#coffee)

## Mix your favorite parts

In the [coffee shop demo](https://nickfast2025.github.io/AgentArena/?lang=en#coffee), select **Mix parts** to choose the layout, artwork, headline, colors and button separately. The preview updates as you make each choice.

[![Fusion Studio combines A’s layout, B’s illustration and C’s button into D](docs/fusion-en.png)](https://nickfast2025.github.io/AgentArena/?lang=en#mix)

For finer control, open [the headphone demo with four areas selected](https://nickfast2025.github.io/AgentArena/?lang=en#selection). Remove A’s right earcup selection and watch design C change. You can mark up to four areas per page. Two entries produce C and three produce D.

- **Export HTML** saves the working page. All shopping interactions in the examples are simulated.
- **Download brief (.md)** saves instructions and source code to hand off to a developer.

Other examples include a [meeting assistant](https://nickfast2025.github.io/AgentArena/?lang=en#notes), a [three-day trip to Dali](https://nickfast2025.github.io/AgentArena/?lang=en#trip) and a [headphone store](https://nickfast2025.github.io/AgentArena/?lang=en#headphones). Reproduction and Value replay the same recorded headphone comparison. You can also revisit a [creative comparison](https://nickfast2025.github.io/AgentArena/?lang=en#creative) and a [round where B won](https://nickfast2025.github.io/AgentArena/?lang=en#forma).

## Generate from your own brief

1. **Connect a model.** Install Node.js 22 or later. Sign in to a recent Codex CLI with app-server support or run Ollama with a chat model at `127.0.0.1:11434`. No npm installation is needed.
2. **Start AgentArena.** Extract [AgentArena.zip](https://github.com/nickfast2025/AgentArena/releases/latest/download/AgentArena.zip). On Windows, double-click [Start.cmd](Start.cmd). On other systems, run `node server.mjs` in the project directory. Keep the terminal open and visit [the local arena](http://127.0.0.1:4766/?lang=en).
3. **Compare designs.** Select **New round** → **Generate with AI**. Pick a mode, enter your brief, choose two or three entries and their models, then click **Start blind vote**. Reproduction requires a screenshot. Creative can run one model with different design directions. Value requires different models.
4. **Keep a winner or combine entries.** Export a design directly, or open **Mix parts** or **Mix regions**. Select what to keep, choose a remix model and click **Generate with model**. Try the result before exporting the HTML.

Try this brief in Creative mode.

> Design a responsive homepage for a neighborhood coffee shop. Feature a signature cold brew, its price and the opening hours. Let visitors pick a drink, add it to a bag and see the total.

Each entry makes a separate request. Generating a remix with a model makes one more. Press Ctrl+C in the server terminal to stop the service.

### Other ways to run AgentArena

- Open the [hosted demo](https://nickfast2025.github.io/AgentArena/?lang=en) or save [AgentArena-Offline.html](https://github.com/nickfast2025/AgentArena/releases/latest/download/AgentArena-Offline.html) for offline use. All three versions can import trusted single-file HTML pages up to 240 KiB each.
- For static hosting, use [docs/index.html](docs/index.html). See [downloads and release notes](https://github.com/nickfast2025/AgentArena/releases).
- With Git and Node.js installed, you can also start from source.

```sh
git clone https://github.com/nickfast2025/AgentArena.git
cd AgentArena
node server.mjs
```

### Optional settings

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
