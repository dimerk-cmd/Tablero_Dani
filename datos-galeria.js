/* Mis dibujos: los dibujos de Daniela, cada uno con su foto original y su versión con vida.
   Para agregar uno: sube sus archivos a galeria/ y pon su objeto AL INICIO de la lista (el más nuevo primero).
   id      AAAA-MM-DD-nombre (también es el principio de sus archivos)
   vida    video en loop (MP4 H.264, sin sonido)        cartel  un cuadro del video (se ve mientras carga)
   mini    cartel chico para la pared                    originales  fotos tal cual llegaron (la primera es la principal)
   ancho/alto  medidas del video (para el tamaño de la hoja y de la miniatura; sirve vertical u horizontal)   voz  lo que dice al abrirlo */
var DIBUJOS = [
  {
    id: '2026-12-26-felinos-navidad',
    fecha: '2026-12-26',
    titulo: 'La Navidad de los felinos',
    voz: '¡Feliz Navidad! ¡Los felinos cobraron vida! Mira cómo prenden y apagan las luces del árbol, cómo brilla la estrella y cómo se saludan el león y el tigre.',
    vida: 'galeria/2026-12-26-felinos-navidad-vida.mp4',
    cartel: 'galeria/2026-12-26-felinos-navidad-cartel.jpg',
    mini: 'galeria/2026-12-26-felinos-navidad-mini.jpg',
    ancho: 1248, alto: 1616,
    originales: [
      'galeria/2026-12-26-felinos-navidad-original.jpg'
    ]
  },
  {
    id: '2026-12-22-arbol-navidad',
    fecha: '2026-12-22',
    titulo: 'El árbol de Navidad',
    voz: '¡El árbol de Navidad cobró vida! Mira cómo prenden las luces, cómo caminan los leones y cómo mueve sus aletas la manta raya.',
    vida: 'galeria/2026-12-22-arbol-navidad-vida.mp4',
    cartel: 'galeria/2026-12-22-arbol-navidad-cartel.jpg',
    mini: 'galeria/2026-12-22-arbol-navidad-mini.jpg',
    ancho: 1600, alto: 1280,
    originales: [
      'galeria/2026-12-22-arbol-navidad-original.jpg'
    ]
  },
  {
    id: '2026-12-21-leon-arcoiris',
    fecha: '2026-12-21',
    titulo: 'El león y el arcoíris',
    voz: '¡El león y el arcoíris cobraron vida! Mira cómo camina el león de un lado a otro.',
    vida: 'galeria/2026-12-21-leon-arcoiris-camina-vida.mp4',
    cartel: 'galeria/2026-12-21-leon-arcoiris-camina-cartel.jpg',
    mini: 'galeria/2026-12-21-leon-arcoiris-camina-mini.jpg',
    ancho: 1552, alto: 1198,
    originales: [
      'galeria/2026-12-21-leon-arcoiris-original.jpg'
    ]
  },
  {
    id: '2026-12-20-santa-ciudad',
    fecha: '2026-12-20',
    titulo: 'Santa cruza la ciudad',
    voz: '¡Santa cruza la ciudad de noche! Mira cómo vuelan los renos y cómo se prenden las ventanas.',
    vida: 'galeria/2026-12-20-santa-ciudad-vida.mp4',
    cartel: 'galeria/2026-12-20-santa-ciudad-cartel.jpg',
    mini: 'galeria/2026-12-20-santa-ciudad-mini.jpg',
    ancho: 1552, alto: 1198,
    originales: [
      'galeria/2026-12-20-santa-ciudad-original.jpg'
    ]
  },
  {
    id: '2026-12-20-familia-leones',
    fecha: '2026-12-20',
    titulo: 'La familia de leones',
    voz: '¡La familia de leones cobró vida! Mira cómo late el corazón y cómo el león mueve la cola.',
    vida: 'galeria/2026-12-20-familia-leones-vida.mp4',
    cartel: 'galeria/2026-12-20-familia-leones-cartel.jpg',
    mini: 'galeria/2026-12-20-familia-leones-mini.jpg',
    ancho: 1552, alto: 1200,
    originales: [
      'galeria/2026-12-20-familia-leones-original.jpg'
    ]
  },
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
