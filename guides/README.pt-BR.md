# AgentArena 3+1 · Guia rápido

**Com uma descrição curta ou uma captura de tela, use IA para criar dois ou três protótipos interativos de uma página.** Compare a fidelidade ao original, o design para o mesmo pedido ou o custo-benefício de cada versão. No Estúdio de fusão, escolha as melhores partes e exporte tudo em um único arquivo HTML.

[English](../README.md) · [简体中文](../README.zh-CN.md) · [繁體中文](README.zh-Hant.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Português](README.pt-BR.md) · [العربية](README.ar.md)

[Testar a cafeteria](https://nickfast2025.github.io/AgentArena/?lang=pt-BR#coffee) · [Combinar propostas](https://nickfast2025.github.io/AgentArena/?lang=pt-BR#mix) · [Baixar ZIP](https://github.com/nickfast2025/AgentArena/archive/refs/heads/main.zip)

## Crie uma quarta opção a partir de três

1. Peça uma bebida em cada uma das três versões da cafeteria. Confira também a visualização para celular.
2. Vote para descobrir a autoria ou abra o editor de combinação. Experimente o layout de A, a ilustração de B e o botão de C.
3. Confira a versão D e exporte um único arquivo HTML. Se houver duas propostas iniciais, o resultado será C.

Na [comparação de fidelidade](https://nickfast2025.github.io/AgentArena/?lang=pt-BR#match), confira as páginas ao lado da imagem original. Na [comparação de custo-benefício](https://nickfast2025.github.io/AgentArena/?lang=pt-BR#cost), vote para ver o tempo, o uso e o custo estimado. Os dois exemplos reproduzem uma execução anterior sem consultar os modelos novamente.

[Teste a seleção de áreas nos fones](https://nickfast2025.github.io/AgentArena/?lang=pt-BR#selection). A prévia dos exemplos funciona no navegador. Na versão completa, escolha um modelo do Codex ou do Ollama nos dois editores. O pedido só é enviado ao clicar em “Gerar com modelo”. O HTML contém a página e o .md guarda as instruções e o código. Você pode editar as tarifas de referência dos modelos conhecidos.

## Uso local

Extraia o ZIP e abra [Offline.html](../Offline.html) para usar os exemplos. Para gerar novas páginas, instale o Node.js 22 ou superior. Entre no Codex CLI com suporte a app-server ou rode um modelo de conversa do Ollama na porta local 11434.

No Windows, clique duas vezes em [Start.cmd](../Start.cmd). Outra opção é executar `node server.mjs` na raiz do projeto e abrir a [página local](http://127.0.0.1:4766/?lang=pt-BR). Pressione Ctrl+C para encerrar.

O Codex recebe as instruções e a captura de tela opcional. Combinar com o Codex também envia o código de todas as propostas e consome uma solicitação adicional. Remova os dados sensíveis antes de enviar. Você também pode baixar só as instruções de combinação. O HTML exportado é executado fora do ambiente isolado da prévia. Revise o código antes de abri-lo.

---

[Licença MIT](../LICENSE) · Copyright © 2026 nickfast2025
