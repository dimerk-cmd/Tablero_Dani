/* Modo sin conexión de Juegos de Daniela.
   Guarda todos los archivos de la app en el dispositivo para que funcione sin internet.
   Al publicar una versión nueva: cambia VERSION y, si hay archivos nuevos, súmalos a ARCHIVOS. */
var VERSION = '2026-12-10-1';
var CACHE = 'juegos-' + VERSION;
var CACHE_FUENTES = 'juegos-fuentes-1';

var ARCHIVOS = [
  './', 'index.html', 'kit.css', 'kit.js',
  'lectura.html', 'numeros.html', 'camino.html', 'clasifica.html', 'animalitos.html',
  'letras.html', 'trazos.html', 'cuento.html', 'memorama.html', 'sombras.html',
  'datos-cuentos.js', 'datos-lectura.js', 'datos-trazos.js', 'datos-sombras.js', 'dibujos.js', 'personajes.js',
  'manifest.webmanifest', 'icono-180.png', 'icono-192.png', 'icono-512.png'
];

/* Tipografías de Google que usan las páginas. Si no se pueden guardar, la app usa las del sistema. */
var FUENTES = [
  'https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;800&display=swap',
  'https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;700;800&display=swap',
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
      if (guardada) return guardada;
      return fetch(req).then(function (resp) {
        if (resp.ok) {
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
