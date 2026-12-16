/* Mis dibujos: los dibujos de Daniela, cada uno con su foto original y su versión con vida.
   Para agregar uno: sube sus archivos a galeria/ y pon su objeto AL INICIO de la lista (el más nuevo primero).
   id      AAAA-MM-DD-nombre (también es el principio de sus archivos)
   vida    video en loop (MP4 H.264, sin sonido)        cartel  un cuadro del video (se ve mientras carga)
   mini    cartel chico para la pared                    originales  fotos tal cual llegaron (la primera es la principal)
   ancho/alto  medidas del video (para el tamaño de la hoja)   voz  lo que dice al abrirlo */
var DIBUJOS = [
  {
    id: '2026-12-12-podio-felinos',
    fecha: '2026-12-12',
    titulo: 'El podio de los felinos',
    voz: '¡El podio de los felinos cobró vida! Mira cómo el león mueve la cola.',
    vida: 'galeria/2026-12-12-podio-felinos-vida.mp4',
    cartel: 'galeria/2026-12-12-podio-felinos-cartel.jpg',
    mini: 'galeria/2026-12-12-podio-felinos-mini.jpg',
    ancho: 1080, alto: 1550,
    originales: [
      'galeria/2026-12-12-podio-felinos-original.jpg',
      'galeria/2026-12-12-podio-felinos-original-leon.jpg'
    ]
  }
];
