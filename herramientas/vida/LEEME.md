# Taller para darle vida a los dibujos

`vida.py` junta lo que se repite en cada dibujo y `motor.c` lo que debe ser rápido (se compila solo). `navidad/` es un ejemplo completo: ocho felinos, luces, estrella, título y nieve.

## Pasos

1. **Hoja.** `abre(foto)` → `endereza(...)` si está chueca → `aplana(...)`. El papel queda blanco parejo.
2. **Recorte.** `encierra(P)` encuentra lo que está dentro de un contorno cerrado y `Hoja(P, dentro)` hace la transparencia. El papel que se ve entre patas o asas se quita con `huecos(...)`.
3. **Piezas.** Cada personaje: cola y brazo detrás del cuerpo. En la junta, `refleja` alarga la pieza por debajo del cuerpo y el cuerpo conserva solo la línea. Si el brazo no tiene una separación clara, no se corta: se dobla la misma malla con pesos (`eje`, `zona`).
4. **Movimiento.** Todo con `seno(t, n)`, `n` entero, para que el video se repita sin corte. Orden: orejas y boca → cabeza → cuerpo; las patas no se mueven.
5. **Revisar.** `tira(...)` con la pose en reposo y los extremos de cada movimiento, de cerca. Después, grabar.
6. **Grabar.** `graba(cuadro, salida, W, H, T)`: una sola pasada, menos de 5.8 MB, y al final revisa el corte del ciclo.
7. **Guardar.** `actualizar.py dibujo ...`, subir al artefacto los archivos que cambiaron y copiar la foto y el video a Drive. GitHub, cuando se pida.

## Medidas que funcionan

- Vertical 1248×1616, horizontal 1600×1280 o 1552×1198, 30 cuadros por segundo, 12 a 16 segundos.
- Cabeza ±5°, cola 20°, brazo al saludar ±15°, balanceo de 4 px en reposo y 17 px al bailar.
- Noche: papel entre (.15, .20, .40) y (.30, .33, .49); dibujos entre .52 y .66 para que sus colores se sigan leyendo.
- Luces que prenden y apagan: menos de 3 destellos por segundo.

## Probar el ejemplo

    cd herramientas/vida/navidad
    python3 animar.py fotos revision.jpg 0 3.4 7.3 13.7
    python3 animar.py video felinos.mp4
