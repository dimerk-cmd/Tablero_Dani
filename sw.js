/* Modo sin conexión de Juegos de Daniela.
   Guarda todos los archivos de la app en el dispositivo para que funcione sin internet.
   Al publicar una versión nueva: cambia VERSION y, si hay archivos nuevos, súmalos a ARCHIVOS. */
var VERSION = '2026-12-26-1';
var CACHE = 'juegos-' + VERSION;
var CACHE_FUENTES = 'juegos-fuentes-1';

var ARCHIVOS = [
  './', 'index.html', 'kit.css', 'kit.js',
  'lectura.html', 'numeros.html', 'camino.html', 'clasifica.html', 'animalitos.html',
  'letras.html', 'trazos.html', 'cuento.html', 'memorama.html', 'sombras.html',
  'habitats.html', 'reparte.html', 'lados.html', 'leon.html', 'galeria.html',
  'datos-cuentos.js', 'datos-lectura.js', 'datos-trazos.js', 'datos-sombras.js', 'datos-habitats.js',
  'datos-porque.js', 'datos-galeria.js', 'dibujos.js', 'personajes.js',
  /* Fotos del león de peluche (juego del León) */
  'leon/frente.webp', 'leon/frente_boca.webp', 'leon/frente_ojos_cerrados.webp', 'leon/frente_ojos_felices.webp', 'leon/icono.webp', 'leon/lado_cola.webp', 'leon/lado_cuerpo.webp', 'leon/lado_pata_del.webp', 'leon/lado_pata_del_lejos.webp', 'leon/lado_pata_tras.webp', 'leon/lado_pata_tras_lejos.webp', 'leon/tres_cuartos_der.webp', 'leon/tres_cuartos_izq.webp',
  /* Galería de dibujos de Dani (incluye los videos) */
  'galeria/2026-12-12-podio-felinos-cartel.jpg', 'galeria/2026-12-12-podio-felinos-mini.jpg', 'galeria/2026-12-12-podio-felinos-original-leon.jpg', 'galeria/2026-12-12-podio-felinos-original.jpg', 'galeria/2026-12-12-podio-felinos-vida.mp4', 'galeria/2026-12-20-familia-leones-cartel.jpg', 'galeria/2026-12-20-familia-leones-mini.jpg', 'galeria/2026-12-20-familia-leones-original.jpg', 'galeria/2026-12-20-familia-leones-vida.mp4', 'galeria/2026-12-20-santa-ciudad-cartel.jpg', 'galeria/2026-12-20-santa-ciudad-mini.jpg', 'galeria/2026-12-20-santa-ciudad-original.jpg', 'galeria/2026-12-20-santa-ciudad-vida.mp4', 'galeria/2026-12-21-leon-arcoiris-camina-cartel.jpg', 'galeria/2026-12-21-leon-arcoiris-camina-mini.jpg', 'galeria/2026-12-21-leon-arcoiris-camina-vida.mp4', 'galeria/2026-12-21-leon-arcoiris-original.jpg', 'galeria/2026-12-22-arbol-navidad-cartel.jpg', 'galeria/2026-12-22-arbol-navidad-mini.jpg', 'galeria/2026-12-22-arbol-navidad-original.jpg', 'galeria/2026-12-22-arbol-navidad-vida.mp4', 'galeria/2026-12-26-felinos-navidad-cartel.jpg', 'galeria/2026-12-26-felinos-navidad-mini.jpg', 'galeria/2026-12-26-felinos-navidad-original.jpg', 'galeria/2026-12-26-felinos-navidad-vida.mp4', 'galeria/portada.webp',
  'manifest.webmanifest', 'icono-180.png', 'icono-192.png', 'icono-512.png'
];

/* Tipografías de Google que usan las páginas. Si no se pueden guardar, la app usa las del sistema. */
var FUENTES = [
  'https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;800&display=swap',
  'https://fonts.googleapis.com/css2?family=Andika:wght@700&family=Baloo+2:wght@500;700;800&display=swap',
  'https://fonts.googleapis.com/css2?family=Andika:wght@700&family=Baloo+2:wght@600;800&display=swap',
  'https://fonts.googleapis.com/css2?family=Andika:wght@700&family=Baloo+2:wght@600;800&family=Nunito:wght@500;700&display=swap'
];

function guardarFuentes() {
  return caches.open(CACHE_FUENTES).then(function (cache) {
    return Promise.all(FUENTES.map(function (url) {
      return fetch(url, { mode: 'cors' }).then(function (resp) {
        if (!resp.ok) return;
        return resp.clone().text().then(function (css) {
          var archivos = [], re = /url\((https:[^)]+)\)/g, m;
          while ((m = re.exec(css))) archivos.push(m[1]);
          return cache.put(url, resp).then(function () {
            return Promise.all(archivos.map(function (f) {
              return fetch(f, { mode: 'cors' }).then(function (r) {
                if (r.ok) return cache.put(f, r);
              }).catch(function () {});
            }));
          });
        });
      }).catch(function () {});
    }));
  }).catch(function () {});
}

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE)
      .then(function (cache) {
        return cache.addAll(ARCHIVOS.map(function (u) { return new Request(u, { cache: 'reload' }); }));
      })
      .then(guardarFuentes)
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (nombres) {
      return Promise.all(nombres.map(function (n) {
        if (n.indexOf('juegos-') === 0 && n !== CACHE && n !== CACHE_FUENTES) return caches.delete(n);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

/* Safari pide los videos por pedazos (Range). Si el archivo ya está guardado completo,
   se le entrega solo el pedazo que pidió, como lo haría el servidor. */
function enRango(req, resp) {
  var rango = req.headers.get('range');
  var m = rango && /^bytes=(\d*)-(\d*)$/.exec(rango.trim());
  if (!m || resp.status !== 200 || (m[1] === '' && m[2] === '')) return resp;
  return resp.arrayBuffer().then(function (buf) {
    var total = buf.byteLength, ini, fin;
    if (m[1] === '') { ini = Math.max(total - Number(m[2]), 0); fin = total - 1; }
    else { ini = Number(m[1]); fin = m[2] === '' ? total - 1 : Math.min(Number(m[2]), total - 1); }
    if (ini >= total || fin < ini) {
      return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + total } });
    }
    return new Response(buf.slice(ini, fin + 1), {
      status: 206,
      statusText: 'Partial Content',
      headers: {
        'Content-Type': resp.headers.get('Content-Type') || 'application/octet-stream',
        'Content-Range': 'bytes ' + ini + '-' + fin + '/' + total,
        'Content-Length': String(fin - ini + 1),
        'Accept-Ranges': 'bytes'
      }
    });
  });
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);

  /* Tipografías: primero lo guardado; si no está, se baja y se guarda. */
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(
      caches.open(CACHE_FUENTES).then(function (cache) {
        return cache.match(req, { ignoreVary: true }).then(function (guardada) {
          if (guardada) return guardada;
          return fetch(req).then(function (resp) {
            if (resp.ok || resp.type === 'opaque') cache.put(req, resp.clone());
            return resp;
          });
        });
      })
    );
    return;
  }

  if (url.origin !== self.location.origin) return;

  /* Archivos de la app: primero lo guardado, así funciona sin internet. */
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (guardada) {
      if (guardada) return enRango(req, guardada);
      return fetch(req).then(function (resp) {
        if (resp.status === 200) {
          var copia = resp.clone();
          caches.open(CACHE).then(function (cache) { cache.put(req, copia); });
        }
        return resp;
      }).catch(function () {
        if (req.mode === 'navigate') return caches.match('index.html');
        return Response.error();
      });
    })
  );
});
