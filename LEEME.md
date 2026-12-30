# Juegos de Daniela: cómo está armado

Un menú (`index.html`) abre cada juego dentro de un marco. Cada juego es un archivo propio y su contenido vive en archivos de datos, así un cambio de contenido no toca la lógica del juego.

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | Menú y riel lateral; los dos salen de la lista `ACTIVIDADES`. La etiqueta ¡Nuevo! depende de la fecha `nueva` y se quita sola a los 21 días. Un juego puede pedir abrir otro con el mensaje `hub-open:<id>`. |
| `kit.css`, `kit.js` | Base compartida: colores, barra, botones, voz (`Kit.decir`), sonidos, estrellas, niveles, pantalla final, enlace con el menú. Lo que pasa después de un momento va con `Kit.luego` y se cancela con `Kit.cancela` al empezar otra ronda, para que nada de la anterior caiga en la nueva. |
| `lectura.html` | ¡A leer! (español e inglés). Niveles: armar la frase, armar la palabra (sílabas en español, letras en inglés), ¿sí o no? (frase y dibujo) y lee y responde (dos frases y una pregunta). |
| `personajes.js` | Dibuja a la niña y al niño en 20 acciones (esqueleto con ángulos). `Persona.svg('correr','ella')`. |
| `datos-lectura.js` | Verbos y frases de ¡A leer!, con las sílabas de cada verbo (`sil`). |
| `numeros.html` | Cuenta y Compara. Niveles: suma y quita (historia con dibujos), qué número falta (hasta 20), lee el número (palabras del 1 al 20 con sílabas de colores), problemas para leer (si se equivoca salen los dibujos) y diez y más (cuadros de diez, 11 a 19 y sumas que pasan del diez). |
| `camino.html` | Camino de Números, siempre con dos dados y 50 casillas: del 1 al 50 con escaleras y víboras, ¿a dónde llegas? (se toca directo la casilla donde se cae), casillas para leer (avanza, regresa, tira otra vez, salta al…) y del 51 al 100. Los saltos y las casillas para leer de cada nivel están en `NV`. |
| `clasifica.html` | ¿Dónde va?: cuál no va, forma y color a la vez, lee y acomoda (tarjetas con palabras), ¿qué palabra no va? y ¿qué tienen en común? |
| `letras.html` | Letras Perdidas: faltan muchas letras, la palabra completa, la sílaba que falta, arma la palabra con sílabas y completa la frase. |
| `trazos.html` + `datos-trazos.js` | Trazos Cursivos: frases con guía, frases sin guía, de letra de molde a cursiva (la muestra se ve si se pide) y escucha y escribe (dictado). Las formas de las letras están en `datos-trazos.js`. |
| `animalitos.html` + `dibujos.js` | Para pintar: 8 paisajes (playa, montañas, granja, ciudad, campamento, parque, cascada y bajo el mar), objetos y animales. Los dibujos están en `dibujos.js` (lista al final). Botón 123: colorear por número. |
| `cuento.html` + `datos-cuentos.js` + `datos-aventuras.js` | Cuentos: modo Leer juntos / Lee tú y preguntas al final. El estante tiene tres secciones: aventuras (8 páginas), cuentos cortos y en inglés (`lang: "en"`; en esos la pantalla y la voz van en inglés). Las aventuras están en `datos-aventuras.js`, que se arma con `herramientas/aventuras/`: ese archivo no se edita a mano. |
| `datos-porque.js` | ¿Por qué pasó?: preguntas de causa y consecuencia de los cuentos cortos (la voz explica al acertar) y una pregunta para platicar. Las de cada aventura van en su propio archivo (`porque`). |
| `memorama.html` | Niveles: 20 y 24 pares (modo Dibujos o Palabras), sílaba y dibujo, MAYÚSCULAS y minúsculas, opuestos. |
| `sombras.html` + `datos-sombras.js` | Sombras: ¿cuál está completa? (le falta una parte), lee el nombre y busca su sombra, ¿de quién es la sombra? (elegir el nombre) y adivinanzas (`pista` de cada animal). 32 animales, 9 felinos. |
| `habitats.html` + `datos-habitats.js` | Hábitats: memorama de 10 parejas (un animal y una planta del mismo lugar), lee el nombre del animal y elige dónde vive, ¿sí o no? y adivina quién es. Cada animal tiene sus sílabas (`sil`) y una pista. |
| `reparte.html` | Reparte: parejo por turnos y ver cuántas sobran, lee cuántas quiere cada quien (botón − para regresar), ¿para cuántos alcanza? (platos iguales) y problemas de repartir para leer (con canasta y platos de ayuda si se equivoca). |
| `lados.html` | Derecha e izquierda: ¿de qué lado está?, Simón dice, lee y toca (Daniela de espaldas), Daniela de frente (su derecha queda frente a tu izquierda) y sigue el camino en un mapa leyendo los pasos. |
| `galeria.html` + `datos-galeria.js` + `galeria/` | Mis dibujos: los dibujos de Daniela pegados en un corcho. Al tocar uno se abre grande: **Con vida** reproduce su video en loop (el dibujo se mueve) y **Original** muestra las fotos tal cual llegaron. La lista está en `datos-galeria.js` (el más nuevo primero) y los archivos en `galeria/`. Copias en Google Drive, carpeta «Dibujos de Daniela». |
| `leon.html` + `leon/` | Mi león: el peluche de Daniela recortado de fotos. **Jugar**: camina, salta, ruge, baila, mueve la cola y duerme; al tocarlo se ríe y al tocar el suelo camina hasta ahí. **Salta obstáculos**: corre solo y se toca para saltar (dos toques, salto doble); 4 niveles: rápido, más rápido (a veces dos obstáculos seguidos), muy rápido y atrapa sílabas (forma palabras de dos sílabas). Cuenta en voz alta, estrellas y meta. En `leon/` están las fotos: de frente con ojos y boca aparte, tres cuartos y de lado con patas y cola sueltas. |

## Cambios comunes

- **Otra acción en ¡A leer!:** agrega la pose en `personajes.js` (copia una parecida) y el verbo en `datos-lectura.js`.
- **Otra aventura:** en `herramientas/aventuras/` copia un `c*.py` (textos, escenas y preguntas), revisa cómo se ve con `armar.py ver <id>` y corre `armar.py`. Si estrena color, su tema va en `cuento.html`; la etiqueta «nuevo» sale de la fecha en `NUEVOS`.
- **Otro cuento corto:** copia un cuento en `datos-cuentos.js`; los dibujos usan los personajes de `sprites` con `<use href="#nombre">`. Cada página lleva `facil` (frase para Lee tú) y el cuento lleva `preguntas`.
- **Otro dibujo para pintar:** escribe su función en `dibujos.js` con los ayudantes (`forma`, `trazo`, `circ`, `elip`, `rect`, `redondo`, `arco`) y súmalo a `LISTA`. Ahí mismo están guardados los animales que se quitaron.
- **Otro animal en Sombras:** agrega su dibujo en `dibujos` de `datos-sombras.js` (con las partes que se pueden quitar dentro de `<g data-p="cola">`, etc.) y súmalo a `animales` con su nombre, clase, familia de forma y partes. Su lista `orden` es opcional: sin ella, sus sombras se eligen al azar.
- **Otro animal o pareja en Hábitats:** `animales` (niveles 2 a 4, con `sil` y `pista`) o `parejas` (memorama del nivel 1) en `datos-habitats.js`.
- **Más palabras:** `letras.html` (listas N1 a N5), `trazos.html` (`LEVELS`), `memorama.html` (`TODAS`, `SIL1` y `OPUESTOS`).
- **Otro cuento en inglés:** igual que uno en español, con `"lang": "en"`; sus preguntas de ¿Por qué pasó? van en inglés en `datos-porque.js`.
- **Otro obstáculo para el león:** agrega su dibujo a `OB` en `leon.html` (ancho y alto en tamaños de león) y su nombre a `tipos` del nivel en `NIV`. Ahí mismo se cambian la velocidad, la distancia entre obstáculos y cuántos hay.
- **Otra actividad en el menú:** su archivo `<id>.html`, una línea en `ACTIVIDADES` y su color en `.c-<id>` (las dos en `index.html`).
- **Otro dibujo en Mis dibujos:** con el video listo, un solo comando saca cartel, miniatura y portada, lo pone al inicio de `datos-galeria.js` y actualiza lo demás (ver Herramientas). La foto original se guarda tal cual. También van la foto y el video a la carpeta «Dibujos de Daniela» de Google Drive.
- **Un nivel nuevo en un juego con kit:** agrega su función de ronda y súmala a la lista de niveles de `Kit.niveles`.

Los niveles y el idioma se recuerdan en el teléfono cuando el navegador lo permite (`Kit.lee` / `Kit.guarda`).

## Herramientas

Van en la carpeta `herramientas/`, junto con la app. Para usarlas se baja todo a una carpeta de trabajo o se clona la copia de GitHub (`dimerk-cmd/Tablero_Dani`):

- `actualizar.py`: `dibujo` agrega un dibujo completo; `traer` y `artefacto` pasan los cambios entre el artefacto y GitHub, y dicen qué archivos cambiaron; `lista` y `revisar` cuidan el modo sin conexión.
- `pruebas.py`: abre todos los juegos en tamaño iPad y teléfono, toca al azar, revisa la galería y prueba una actualización sin internet.
- `aventuras/`: el taller de las aventuras. `arte.py` dibuja a Daniela con poses, gestos y ropa; `gente.py` y `gente2.py`, a los demás personajes; `base.py` tiene fondos y objetos; cada `c*.py` es un cuento y `armar.py` escribe `datos-aventuras.js`.
- `vida/`: el taller para animar dibujos (limpiar la foto, recortar, doblar piezas, parpadeos, luces de noche y grabar). Su guía es `vida/LEEME.md` y el ejemplo completo es `vida/navidad/`.
