# Juegos de Daniela

Copia de la app de actividades, publicada con GitHub Pages y con modo sin conexión.

**Abrir:** https://dimerk-cmd.github.io/Tablero_Dani/

## Usarla sin internet (iPad o iPhone)

1. Abre el link en Safari con internet.
2. Toca Compartir → Agregar a pantalla de inicio.
3. Abre la app desde el ícono una vez con internet y espera unos segundos: se guarda todo en el dispositivo.
4. Desde ahí funciona en modo avión.

Necesita iOS / iPadOS 15 o más nuevo.

## Cómo se actualiza

La versión oficial es el artefacto en Claude; este repo es una copia. Para actualizarla:

1. Copiar los archivos del artefacto sobre los de este repo.
2. Volver a poner en `index.html` el bloque entre `<!-- modo sin conexión: inicio -->` y `<!-- modo sin conexión: fin -->`.
3. Si el artefacto trae archivos nuevos, sumarlos a `ARCHIVOS` en `sw.js`.
4. Cambiar `VERSION` en `sw.js`. Así cada dispositivo baja la versión nueva la próxima vez que abre la app con internet.

## Archivos que agrega esta copia

| Archivo | Para qué |
|---|---|
| `sw.js` | Service worker: guarda todos los archivos para usarlos sin red. |
| `manifest.webmanifest` | Nombre e inicio de la app al instalarla en la pantalla de inicio. |
| `icono.svg`, `icono-*.png` | Ícono de la pantalla de inicio. |
| `.nojekyll` | Le dice a GitHub Pages que publique los archivos tal cual. |

Cómo están armados los juegos: `LEEME.md`.
