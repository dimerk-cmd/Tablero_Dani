/* Modo sin conexión de Juegos de Daniela: guarda toda la app en el dispositivo.
   Cada archivo lleva su huella. Cuando hay una versión nueva, el dispositivo baja solo los archivos
   cuya huella cambió y reutiliza los que ya tenía; si se corta internet, la siguiente vez continúa donde se quedó.
   La lista la escribe herramientas/actualizar.py: no se edita a mano. */
/* lista: inicio */
var VERSION = '2026-12-30-d32c456a';
var ARCHIVOS = {
  'animalitos.html': '7256bbd519cf006c',
  'camino.html': 'd002eb5bda96f51d',
  'clasifica.html': '794faacfc388aaf1',
  'cuento.html': '213a8c3ed726bd4d',
  'datos-aventuras.js': '156709d11dbfb0b9',
  'datos-cuentos.js': 'b31a8a6915f7c628',
  'datos-galeria.js': 'bfb99382d159fd5c',
  'datos-habitats.js': '6f5adf91b7699e92',
  'datos-lectura.js': '9661ffbb3e7d3be6',
  'datos-porque.js': 'ab08cd2ccbd6a19b',
  'datos-sombras.js': '14b900e335d392b8',
  'datos-trazos.js': 'e93f84d93f97958a',
  'dibujos.js': 'd4c554d2b2b5911c',
  'galeria.html': '54ce84e82d711b9b',
  'galeria/2026-12-12-podio-felinos-cartel.jpg': 'dbd08d55e4c2ee5f',
  'galeria/2026-12-12-podio-felinos-mini.jpg': 'ceb423dfd1c20ff3',
  'galeria/2026-12-12-podio-felinos-original-leon.jpg': 'bb3584b47eb3977a',
  'galeria/2026-12-12-podio-felinos-original.jpg': 'c3ba41c8e37d723c',
  'galeria/2026-12-12-podio-felinos-vida.mp4': '05d05943973f8fdf',
  'galeria/2026-12-20-familia-leones-cartel.jpg': 'b5cad8d0e806e686',
  'galeria/2026-12-20-familia-leones-mini.jpg': '6a18c4782c9aa40e',
  'galeria/2026-12-20-familia-leones-original.jpg': '971d1a9906a6c22d',
  'galeria/2026-12-20-familia-leones-vida.mp4': '9414d27cd801e4fa',
  'galeria/2026-12-20-santa-ciudad-cartel.jpg': 'b51133b6dc4d8e63',
  'galeria/2026-12-20-santa-ciudad-mini.jpg': 'aa1bffb67ef7b35f',
  'galeria/2026-12-20-santa-ciudad-original.jpg': '72a42f6747d21d2d',
  'galeria/2026-12-20-santa-ciudad-vida.mp4': 'cabfc11a7573d462',
  'galeria/2026-12-21-leon-arcoiris-camina-cartel.jpg': '25af08ad3349975c',
  'galeria/2026-12-21-leon-arcoiris-camina-mini.jpg': '9d029803c5e79484',
  'galeria/2026-12-21-leon-arcoiris-camina-vida.mp4': 'e26e72b73c4e7591',
  'galeria/2026-12-21-leon-arcoiris-original.jpg': '33b670aad5d0ae1a',
  'galeria/2026-12-22-arbol-navidad-cartel.jpg': '5bfdeee32b674773',
  'galeria/2026-12-22-arbol-navidad-mini.jpg': '56f1610a934c597a',
  'galeria/2026-12-22-arbol-navidad-original.jpg': '33a02f841a87e116',
  'galeria/2026-12-22-arbol-navidad-vida.mp4': '7db1c04c3e2d84fa',
  'galeria/2026-12-26-felinos-navidad-cartel.jpg': 'ad62a4a898ac5b38',
  'galeria/2026-12-26-felinos-navidad-mini.jpg': 'a1a947f812e9621d',
  'galeria/2026-12-26-felinos-navidad-original.jpg': '8a5801c860cba283',
  'galeria/2026-12-26-felinos-navidad-vida.mp4': 'f2f1efd406f73936',
  'galeria/portada.webp': 'a8fbd16eb587072c',
  'habitats.html': '057b2e8110a24a9f',
  'icono-180.png': '15c55ef4510412c6',
  'icono-192.png': '9335868fe896c991',
  'icono-512.png': '158696f0787acd1a',
  'index.html': '8ec230b9f723c32e',
  'kit.css': 'e1c98b4266cbac37',
  'kit.js': 'fbd6f19377953e99',
  'lados.html': '2a6c4b9ed017d54e',
  'lectura.html': 'ec284c305d5ba08e',
  'leon.html': '922051826ec4294e',
  'leon/frente.webp': 'a0d5a3725fb83c01',
  'leon/frente_boca.webp': 'b2acddda34c706e4',
  'leon/frente_ojos_cerrados.webp': '0cc45fc10b29733f',
  'leon/frente_ojos_felices.webp': '4997fb9145012e8e',
  'leon/icono.webp': 'ea6a36e82d31aab3',
  'leon/lado_cola.webp': 'f4baaef4aac94543',
  'leon/lado_cuerpo.webp': '98e4669f04f854e2',
  'leon/lado_pata_del.webp': '83e6ee4a1e560adb',
  'leon/lado_pata_del_lejos.webp': '2d0522d2563e90e6',
  'leon/lado_pata_tras.webp': '8e0e9945b9446350',
  'leon/lado_pata_tras_lejos.webp': '1c78ff070e5747e1',
  'leon/tres_cuartos_der.webp': '3dacec1a6fad0978',
  'leon/tres_cuartos_izq.webp': 'e1a19c7b3b196e4d',
  'letras.html': '08b754a87179276a',
  'manifest.webmanifest': 'ba27a473e3c1557f',
  'memorama.html': '048d680a88c965ee',
  'numeros.html': '293dab51ba795738',
  'personajes.js': '814767e86c3d93cf',
  'reparte.html': 'e4f4c4ea45243dab',
  'sombras.html': '0faf3e9eabdf615e',
  'trazos.html': '52511d13550822a8'
};
var FUENTES = [
  'https://fonts.googleapis.com/css2?family=Andika:wght@700&family=Baloo+2:wght@500;700;800&display=swap',
  'https://fonts.googleapis.com/css2?family=Andika:wght@700&family=Baloo+2:wght@600;800&display=swap',
  'https://fonts.googleapis.com/css2?family=Andika:wght@700&family=Baloo+2:wght@600;800&family=Nunito:wght@500;700&display=swap',
  'https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;800&display=swap'
];
/* lista: fin */
var CACHE = 'juegos-' + VERSION;
var CACHE_FUENTES = 'juegos-fuentes-1';
var BASE = new URL('./', self.location).pathname;

function deOtraVersion(n) { return n.indexOf('juegos-') === 0 && n !== CACHE && n !== CACHE_FUENTES; }

function huella(buf) {
  return crypto.subtle.digest('SHA-256', buf).then(function (d) {
    return Array.prototype.map.call(new Uint8Array(d, 0, 8), function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
  });
}

/* Deja un archivo en la caja nueva: lo busca en las cajas que ya hay en el dispositivo y, si no está igual, lo baja */
function consigue(nueva, cajas, ruta) {
  function guarda(buf, tipo) {
    return nueva.put(ruta, new Response(buf, { headers: { 'Content-Type': tipo || 'application/octet-stream', 'Content-Length': String(buf.byteLength) } }));
  }
  function busca(i) {
    if (i === cajas.length) return baja();
    return cajas[i].match(ruta).then(function (r) {
      if (!r) return busca(i + 1);
      return r.arrayBuffer().then(function (buf) {
        return huella(buf).then(function (h) {
          if (h !== ARCHIVOS[ruta]) return busca(i + 1);
          if (cajas[i] !== nueva) return guarda(buf, r.headers.get('Content-Type'));
        });
      });
    });
  }
  function baja() {
    /* ?v= evita que un servidor intermedio entregue la copia anterior */
    return fetch(ruta + '?v=' + ARCHIVOS[ruta], { cache: 'no-store' }).then(function (r) {
      if (!r.ok) throw new Error(ruta + ': ' + r.status);
      return r.arrayBuffer().then(function (buf) {
        return huella(buf).then(function (h) {
          if (h !== ARCHIVOS[ruta]) throw new Error(ruta + ': aún no llega la versión nueva');
          return guarda(buf, r.headers.get('Content-Type'));
        });
      });
    });
  }
  return busca(0);
}

/* Tipografías de Google: se guardan una sola vez. Si no se puede, la app usa las del sistema. */
function guardaFuentes() {
  return caches.open(CACHE_FUENTES).then(function (caja) {
    return Promise.all(FUENTES.map(function (url) {
      return caja.match(url).then(function (ya) {
        if (ya) return;
        return fetch(url, { mode: 'cors' }).then(function (resp) {
          if (!resp.ok) return;
          return resp.clone().text().then(function (css) {
            var archivos = [], re = /url\((https:[^)]+)\)/g, m;
            while ((m = re.exec(css))) archivos.push(m[1]);
            return Promise.all(archivos.map(function (f) {
              return caja.match(f).then(function (y) { return y || fetch(f, { mode: 'cors' }).then(function (r) { if (r.ok) return caja.put(f, r); }); });
            })).then(function () { return caja.put(url, resp); });
          });
        });
      }).catch(function () {});
    }));
  }).catch(function () {});
}

self.addEventListener('install', function (e) {
  e.waitUntil(
    Promise.all([caches.open(CACHE), caches.keys()]).then(function (r) {
      return Promise.all(r[1].filter(deOtraVersion).map(function (n) { return caches.open(n); })).then(function (previas) {
        var cajas = [r[0]].concat(previas), rutas = Object.keys(ARCHIVOS), k = 0;
        function sigue() { return k < rutas.length ? consigue(r[0], cajas, rutas[k++]).then(sigue) : null; }
        return Promise.all([sigue(), sigue(), sigue(), sigue()]);
      });
    }).then(guardaFuentes).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (nombres) {
      return Promise.all(nombres.filter(deOtraVersion).map(function (n) { return caches.delete(n); }));
    }).then(function () { return self.clients.claim(); })
  );
});

/* Safari pide los videos por pedazos (Range): se le entrega solo el que pidió, sin cargar el video completo en memoria */
function enRango(req, resp) {
  var m = /^bytes=(\d*)-(\d*)$/.exec((req.headers.get('range') || '').trim());
  if (!m || (m[1] === '' && m[2] === '')) return resp;
  return resp.blob().then(function (todo) {
    var total = todo.size, tipo = resp.headers.get('Content-Type');
    var ini = m[1] === '' ? Math.max(total - Number(m[2]), 0) : Number(m[1]);
    var fin = m[1] === '' || m[2] === '' ? total - 1 : Math.min(Number(m[2]), total - 1);
    if (ini >= total || fin < ini) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + total } });
    return new Response(todo.slice(ini, fin + 1, tipo), {
      status: 206, statusText: 'Partial Content',
      headers: { 'Content-Type': tipo, 'Content-Range': 'bytes ' + ini + '-' + fin + '/' + total, 'Content-Length': String(fin - ini + 1), 'Accept-Ranges': 'bytes' }
    });
  });
}

self.addEventListener('fetch', function (e) {
  var req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;

  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(
      caches.open(CACHE_FUENTES).then(function (caja) {
        return caja.match(req, { ignoreVary: true }).then(function (guardada) {
          if (guardada) return guardada;
          return fetch(req).then(function (resp) {
            if (resp.ok || resp.type === 'opaque') caja.put(req, resp.clone());
            return resp;
          });
        });
      })
    );
    return;
  }
  if (url.origin !== self.location.origin || url.pathname.indexOf(BASE) !== 0) return;

  /* Archivos de la app: primero lo guardado, así funciona sin internet */
  e.respondWith(
    caches.open(CACHE).then(function (caja) {
      return caja.match(url.pathname.slice(BASE.length) || 'index.html').then(function (guardada) {
        if (guardada) return enRango(req, guardada);
        return fetch(req).catch(function () { return req.mode === 'navigate' ? caja.match('index.html') : Response.error(); });
      });
    })
  );
});
