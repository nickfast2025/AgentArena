# AgentArena 3+1 · Guía rápida

**Crea con IA dos o tres prototipos web interactivos a partir de una descripción breve o una captura de pantalla.** Compara la fidelidad al original, el diseño para un mismo encargo o la calidad en relación con el coste. En el Estudio de fusión puedes combinar lo mejor de cada propuesta y exportar un único archivo HTML.

[English](../README.md) · [简体中文](../README.zh-CN.md) · [繁體中文](README.zh-Hant.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Português](README.pt-BR.md) · [العربية](README.ar.md)

[Probar la cafetería](https://nickfast2025.github.io/AgentArena/?lang=es#coffee) · [Combinar diseños](https://nickfast2025.github.io/AgentArena/?lang=es#mix) · [Descargar ZIP](https://github.com/nickfast2025/AgentArena/archive/refs/heads/main.zip)

## Crea una cuarta propuesta a partir de tres

1. Pide una bebida en cada una de las tres versiones de la cafetería. Comprueba la vista móvil.
2. Vota para descubrir la autoría o pasa directamente al editor. Prueba la distribución de A, la ilustración de B y el botón de C.
3. Revisa D y exporta el resultado en un único archivo HTML. Si partes de dos propuestas, el resultado será C.

En la [prueba de fidelidad](https://nickfast2025.github.io/AgentArena/?lang=es#match) puedes comparar las páginas con la captura original. En la [prueba de coste y calidad](https://nickfast2025.github.io/AgentArena/?lang=es#cost), vota para ver el tiempo, el uso y el coste estimado. Ambas reproducen una ejecución anterior sin volver a consultar los modelos.

[Prueba la selección de zonas en los auriculares](https://nickfast2025.github.io/AgentArena/?lang=es#selection). La vista previa de los ejemplos funciona en el navegador. En la versión completa puedes elegir un modelo de Codex u Ollama en ambos editores. El envío se inicia al pulsar «Generar con modelo». El HTML contiene la página y el .md incluye las instrucciones y el código fuente. Puedes editar los precios de referencia de los modelos conocidos.

## Uso local

Descomprime el ZIP y abre [Offline.html](../Offline.html) para usar los ejemplos. Para generar páginas nuevas necesitas Node.js 22 o posterior y una sesión iniciada en Codex CLI con soporte para app-server, o un modelo de chat de Ollama en el puerto local 11434.

En Windows, haz doble clic en [Start.cmd](../Start.cmd). También puedes ejecutar `node server.mjs` en la raíz del proyecto y abrir la [página local](http://127.0.0.1:4766/?lang=es). Pulsa Ctrl+C para detener el servidor.

Codex recibe las instrucciones y la captura opcional. Combinar con Codex envía además el código de todas las propuestas y consume una solicitud adicional. Elimina antes los datos sensibles. También puedes descargar las instrucciones de combinación. El HTML exportado se ejecuta fuera del entorno aislado de la vista previa. Revisa su código antes de abrirlo.

---

[Licencia MIT](../LICENSE) · Copyright © 2026 nickfast2025
