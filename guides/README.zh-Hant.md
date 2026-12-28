# AgentArena 3+1 · 快速入門

**輸入一句需求或上傳一張參考圖，用 AI 快速產生 2–3 版可互動的網頁設計稿。** 還原賽對照原圖，創意賽比較同一需求的不同設計，性價比賽先看效果再比費用。最後用融合工坊挑出各版亮點，合成一份可直接開啟的 HTML。

[English](../README.md) · [简体中文](../README.zh-CN.md) · [繁體中文](README.zh-Hant.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Português](README.pt-BR.md) · [العربية](README.ar.md)

[體驗咖啡點餐](https://nickfast2025.github.io/AgentArena/?lang=zh-Hant#coffee) · [開啟融合工坊](https://nickfast2025.github.io/AgentArena/?lang=zh-Hant#mix) · [下載 ZIP](https://github.com/nickfast2025/AgentArena/archive/refs/heads/main.zip)

## 從三個設計做出第四版

1. 試用同一間咖啡店的三個網頁，點一杯飲品，再切換至手機預覽。
2. 先投票揭曉作者，或直接進入融合工坊。試試 A 的版面、B 的主圖與 C 的按鈕。
3. 預覽 D 版並匯出單一 HTML 檔案。若只有兩個設計，融合結果是 C 版。

[還原賽](https://nickfast2025.github.io/AgentArena/?lang=zh-Hant#match)可以對照參考截圖，[性價比賽](https://nickfast2025.github.io/AgentArena/?lang=zh-Hant#cost)則在投票後顯示耗時、用量與估算費用。兩者都是實測回放，不會再次呼叫模型。

[試試耳機框選](https://nickfast2025.github.io/AgentArena/?lang=zh-Hant#selection)。範例會在瀏覽器即時預覽。完整版可在框選或按項融合時選取 Codex 或 Ollama 模型，按下「使用模型產生」才送出。HTML 是成品，.md 是說明和原始碼。已收錄的模型會預填可修改的參考單價。

## 在本機使用

解壓縮後開啟 [Offline.html](../Offline.html) 即可使用內建範例。若要生成新網頁，請安裝 Node.js 22 或更新版本，並登入支援 app-server 的 Codex CLI，或在本機 11434 連接埠執行 Ollama 對話模型。

Windows 可雙擊 [Start.cmd](../Start.cmd)。也可以在專案根目錄執行 `node server.mjs`，再開啟[本機服務](http://127.0.0.1:4766/?lang=zh-Hant)。按 Ctrl+C 可停止服務。

Codex 會收到需求與選用的截圖。透過 Codex 融合會額外傳送所有參賽網頁的原始碼並使用帳號額度。請先移除敏感資訊。也可下載融合說明，留待稍後處理。匯出的 HTML 不受預覽沙盒限制，開啟前請檢查原始碼。

---

[MIT 授權條款](../LICENSE) · Copyright © 2026 nickfast2025
