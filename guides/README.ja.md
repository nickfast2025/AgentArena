# AgentArena 3+1 クイックスタート

**短い説明や参考画像から、AI で操作できるウェブページを一度に 2〜3 案作れます。** 元画像との再現度、同じ依頼に対するデザイン、仕上がりに対する費用の 3 つの観点で比べます。合成スタジオで各案の好きな部分を選び、1 つの HTML ファイルにまとめられます。

[English](../README.md) · [简体中文](../README.zh-CN.md) · [繁體中文](README.zh-Hant.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Português](README.pt-BR.md) · [العربية](README.ar.md)

[カフェのデモ](https://nickfast2025.github.io/AgentArena/?lang=ja#coffee) · [統合ワークショップ](https://nickfast2025.github.io/AgentArena/?lang=ja#mix) · [ZIP をダウンロード](https://github.com/nickfast2025/AgentArena/archive/refs/heads/main.zip)

## 3 案の長所を集めて 4 案目を作る

1. 同じカフェの 3 つのページでドリンクを選び、スマートフォン表示でも試します。
2. 投票して作者を確認するか、そのまま統合画面を開きます。A のレイアウト、B のイラスト、C のボタンを組み合わせてみましょう。
3. D 案を確認し、単一の HTML ファイルとして書き出します。元のデザインが 2 案なら、統合結果は C 案です。

[再現性の比較](https://nickfast2025.github.io/AgentArena/?lang=ja#match)では元の画像を見ながら確認できます。[費用対効果の比較](https://nickfast2025.github.io/AgentArena/?lang=ja#cost)では、投票後に時間、使用量、推定費用が表示されます。どちらも実測結果の再生なので、モデルを再実行しません。

[ヘッドホンの範囲選択を試す](https://nickfast2025.github.io/AgentArena/?lang=ja#selection)。サンプルはブラウザーでプレビューできます。完全版では範囲と部品のどちらを選ぶ場合も、合成モデルに Codex または Ollama を指定できます。「モデルで生成」を押すと送信されます。完成ページは HTML、指示とソースは .md で保存します。登録済みモデルの参考単価は変更できます。

## ローカルで使う

ZIP を展開して [Offline.html](../Offline.html) を開くと、付属のサンプルを試せます。新しいページの生成には Node.js 22 以降と、ログイン済みで app-server に対応した Codex CLI、またはローカルのポート 11434 で動作する Ollama のチャットモデルが必要です。

Windows では [Start.cmd](../Start.cmd) をダブルクリックします。ターミナルを使う場合は、プロジェクトのルートで `node server.mjs` を実行し、[ローカルページ](http://127.0.0.1:4766/?lang=ja)を開きます。停止するには Ctrl+C を押します。

Codex には指示と指定した画像が送信されます。Codex で統合すると全案のソースも送信され、追加で利用枠を消費します。機密情報は事前に取り除いてください。統合指示だけをダウンロードすることもできます。書き出した HTML はプレビューのサンドボックス外で動くため、開く前にソースを確認してください。

---

[MIT ライセンス](../LICENSE) · Copyright © 2026 nickfast2025
