# Mis desafíos de canto

App web instalable (PWA) para las tareas de canto:

- Pegar la letra de una canción y marcar con `'` dónde se respira (tocando una palabra).
- Escribir encima con el lápiz o el dedo, borrar, deshacer y rehacer.
- Varias tareas ("desafíos"), cada una con su consigna.
- Exportar a PDF, imagen PNG, documento .html (para Word) o texto.

El trabajo se guarda en el dispositivo (localStorage). No contiene letras de canciones.

## Archivos

- `index.html`: la app completa.
- `manifest.webmanifest`, `icon-*.png`: datos para instalarla con ícono.
- `sw.js`: permite abrirla sin internet y trae siempre la versión más nueva.
