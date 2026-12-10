# Juegos de Daniela: cómo está armado

Un menú (`index.html`) abre cada juego dentro de un marco. Cada juego es un archivo propio y su contenido vive en archivos de datos, así un cambio de contenido no toca la lógica del juego.

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | Menú y riel lateral. `ACTS` dice qué archivo abre cada tarjeta. |
| `kit.css`, `kit.js` | Base compartida: colores, barra, botones, voz (`Kit.decir`), sonidos, estrellas, niveles, pantalla final, enlace con el menú. |
| `lectura.html` | ¡A leer! (español e inglés). Niveles: palabra→dibujo, frase→dibujo, dibujo→frase, armar la frase. |
| `personajes.js` | Dibuja a la niña y al niño en 20 acciones (esqueleto con ángulos). `Persona.svg('correr','ella')`. |
| `datos-lectura.js` | Verbos y frases de ¡A leer! |
| `numeros.html` | Cuenta y Compara. Niveles: contar, comparar, poner tantos, sumar y quitar, qué número falta (hasta 20). |
| `camino.html` | Camino de Números: 10, 20, 30 (escaleras y víboras) y 50 (dos dados). |
| `clasifica.html` | ¿Dónde va?: color, forma, tipo, cuál no va, forma y color a la vez. |
| `letras.html` | Letras Perdidas: 5 niveles; el 5 pide la palabra completa. |
| `trazos.html` + `datos-trazos.js` | Trazos Cursivos: letras, palabras, palabras largas y frases. Las formas de las letras están en `datos-trazos.js`. |
| `animalitos.html` + `dibujos.js` | Para pintar. Los dibujos están en `dibujos.js` (lista al final). Botón 123: colorear por número. |
| `cuento.html` + `datos-cuentos.js` | Cuentos: modo Leer juntos / Lee tú y preguntas al final. |
| `memorama.html` | 6 a 24 pares; modo Dibujos o Palabras. |
| `sombras.html` + `datos-sombras.js` | Sombras: el animal en color y tres sombras. Niveles: muy distintas, parecidas, felinos y ¿cuál está completa? (le falta una parte). 32 animales, 9 felinos. |

## Cambios comunes

- **Otra acción en ¡A leer!:** agrega la pose en `personajes.js` (copia una parecida) y el verbo en `datos-lectura.js`.
- **Otro cuento:** copia un cuento en `datos-cuentos.js`; los dibujos usan los personajes de `sprites` con `<use href="#nombre">`. Cada página lleva `facil` (frase para Lee tú) y el cuento lleva `preguntas`.
- **Otro dibujo para pintar:** escribe su función en `dibujos.js` con los ayudantes (`forma`, `trazo`, `circ`, `elip`, `rect`, `redondo`, `arco`) y súmalo a `LISTA`. Ahí mismo están guardados los animales que se quitaron.
- **Otro animal en Sombras:** agrega su dibujo en `dibujos` de `datos-sombras.js` (con las partes que se pueden quitar dentro de `<g data-p="cola">`, etc.) y súmalo a `animales` con su nombre, clase, familia de forma y partes. Su lista `orden` es opcional: sin ella, sus sombras se eligen al azar.
- **Más palabras:** `letras.html` (listas L1 a L5), `trazos.html` (`LEVELS`), `memorama.html` (`TODAS`).
- **Un nivel nuevo en un juego con kit:** agrega su función de ronda y súmala a la lista de niveles de `Kit.niveles`.

Los niveles y el idioma se recuerdan en el teléfono cuando el navegador lo permite (`Kit.lee` / `Kit.guarda`).
