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

La versión oficial es el artefacto en Claude; este repo es una copia y también guarda las herramientas. Todo pasa por `herramientas/actualizar.py`:

| Quiero… | Comando |
|---|---|
| Agregar un dibujo a Mis dibujos | `python3 herramientas/actualizar.py dibujo --foto F.jpg --video V.mp4 --titulo "…" --voz "…"` |
| Traer los cambios hechos en el artefacto | `python3 herramientas/actualizar.py traer CARPETA` |
| Sacar los archivos que van al artefacto | `python3 herramientas/actualizar.py artefacto CARPETA --vivo lista.json` |
| Poner al día la lista sin conexión después de editar a mano | `python3 herramientas/actualizar.py lista` |
| Revisar antes de subir | `python3 herramientas/actualizar.py revisar` y `python3 herramientas/pruebas.py` |

Cada dispositivo compara huellas y baja solo los archivos que cambiaron. Si se corta internet, continúa donde se quedó. La versión nueva aparece sola: de inmediato si está abierto el menú, o al salir del juego.

## Archivos que agrega esta copia

| Archivo | Para qué |
|---|---|
| `sw.js` | Service worker: guarda todos los archivos para usarlos sin red. Su lista la escribe `actualizar.py`. |
| `herramientas/` | Actualizar (`actualizar.py`), probar (`pruebas.py`), el bloque sin conexión de `index.html` y `vida/`, para animar dibujos. No se guarda en los dispositivos. |
| `manifest.webmanifest` | Nombre e inicio de la app al instalarla en la pantalla de inicio. |
| `icono.svg`, `icono-*.png` | Ícono de la pantalla de inicio. |
| `.nojekyll` | Le dice a GitHub Pages que publique los archivos tal cual. |

Cómo están armados los juegos: `LEEME.md`.
