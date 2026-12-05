/* personajes.js: dibuja a la niña ("ella") y al niño ("el") haciendo acciones, en SVG.
   Uso: Persona.svg('correr', 'ella')  →  texto <svg>.
   Cada pose es un esqueleto: cadera, inclinación del cuerpo, y hacia dónde van brazos y piernas.
   Ángulos en grados: 0 = abajo, 90 = adelante (derecha), 180 = arriba, -90 = atrás.
   Un brazo o pierna se define con {a:[ángulo1, ángulo2]} o con {t:[dx, dy], s:±1} (la mano o el pie
   llega a ese punto, medido desde el hombro o la cadera). Para agregar una acción: copia una pose y ajusta. */
(function(){
  var P = window.Persona = {};
  var C = { piel:'#eab38a', piel2:'#d39a6e', pelo:'#3a2418', tinta:'#2b2118', mejilla:'#ff8fa3', boca:'#b3263e' };
  var ROPA = {
    ella:{ ropa:'#ff6b8b', ropa2:'#e0486c', zapato:'#7b4fd6', liga:'#ffd23f' },
    el:{ ropa:'#3b82f6', ropa2:'#2a62c8', short:'#1f2a55', zapato:'#ff6b6b' }
  };
  var LT = 40, LB = 23, LA = 21, LM = 27, LP = 25;

  function rad(a){ return a * Math.PI / 180; }
  function n(v){ return Math.round(v * 10) / 10; }
  function desde(p, l, a){ return [p[0] + l * Math.sin(rad(a)), p[1] + l * Math.cos(rad(a))]; }
  function mas(p, v, k){ return [p[0] + v[0] * (k || 1), p[1] + v[1] * (k || 1)]; }
  function ik(b, t, l1, l2, s){
    var d = Math.hypot(t[0], t[1]); d = Math.max(Math.abs(l1 - l2) + .5, Math.min(d, l1 + l2 - .5));
    var th = Math.atan2(t[1], t[0]), c = (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), al = Math.acos(Math.max(-1, Math.min(1, c))) * (s || 1);
    return [[b[0] + l1 * Math.cos(th + al), b[1] + l1 * Math.sin(th + al)], [b[0] + d * Math.cos(th), b[1] + d * Math.sin(th)]];
  }
  function miembro(b, sp, l1, l2){
    if (sp.t){ var k = ik(b, sp.t, l1, l2, sp.s); return [b, k[0], k[1]]; }
    var j = desde(b, l1, sp.a[0]); return [b, j, desde(j, l2, sp.a[1])];
  }
  function linea(pts, color, w){
    return '<path d="M' + pts.map(function(p){ return n(p[0]) + ' ' + n(p[1]); }).join(' L') + '" fill="none" stroke="' + color +
      '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function circ(p, r, fill, extra){ return '<circle cx="' + n(p[0]) + '" cy="' + n(p[1]) + '" r="' + r + '" fill="' + fill + '"' + (extra || '') + '/>'; }

  /* ---------- Partes del cuerpo ---------- */
  function brazo(b, sp, piel, manga){
    var m = miembro(b, sp, LB, LA), dir = [m[1][0] - b[0], m[1][1] - b[1]], k = 9 / Math.hypot(dir[0], dir[1]);
    return { svg: linea(m, piel, 8.5) + linea([b, mas(b, dir, k)], manga, 11) + circ(m[2], 4.8, piel), mano: m[2] };
  }
  function pierna(b, sp, piel, zapato, short){
    var m = miembro(b, sp, LM, LP), u = [m[2][0] - m[1][0], m[2][1] - m[1][1]], lu = Math.hypot(u[0], u[1]) || 1;
    u = [u[0] / lu, u[1] / lu]; var f = [u[1], -u[0]], c = mas(mas(m[2], f, 4), u, 1), ang = Math.atan2(f[1], f[0]) * 180 / Math.PI;
    var s = linea(m, piel, 9.5);
    if (short){ var d = [m[1][0] - b[0], m[1][1] - b[1]], k = 11 / Math.hypot(d[0], d[1]); s += linea([b, mas(b, d, k)], short, 13); }
    return s + '<ellipse cx="' + n(c[0]) + '" cy="' + n(c[1]) + '" rx="8.5" ry="5" fill="' + zapato + '" transform="rotate(' + n(ang) + ' ' + n(c[0]) + ' ' + n(c[1]) + ')"/>';
  }
  function ojos(c, cara){
    var y = c[1] + 1, xs = [c[0] - 3, c[0] + 13], s = '';
    xs.forEach(function(x){
      if (cara === 'duerme') s += '<path d="M' + n(x - 4) + ' ' + n(y) + ' q4 4 8 0" fill="none" stroke="' + C.tinta + '" stroke-width="2.2" stroke-linecap="round"/>';
      else if (cara === 'risa' || cara === 'tierna') s += '<path d="M' + n(x - 4) + ' ' + n(y + 1) + ' q4 -5 8 0" fill="none" stroke="' + C.tinta + '" stroke-width="2.4" stroke-linecap="round"/>';
      else {
        var yy = cara === 'mira' ? y + 2.5 : y;
        s += circ([x, yy], 3.2, C.tinta) + circ([x + 1, yy - 1.2], 1.1, '#fff');
      }
    });
    if (cara === 'triste') s += '<path d="M' + n(xs[0] - 4) + ' ' + n(y - 7) + ' l7 -2.5 M' + n(xs[1] + 4) + ' ' + n(y - 7) + ' l-7 -2.5" stroke="' + C.tinta + '" stroke-width="2" stroke-linecap="round"/>';
    return s;
  }
  function boca(c, cara){
    var x = c[0] + 5, y = c[1] + 11;
    if (cara === 'come' || cara === 'canta') return '<ellipse cx="' + n(x) + '" cy="' + n(y) + '" rx="4" ry="' + (cara === 'canta' ? 5 : 3.8) + '" fill="' + C.boca + '"/>';
    if (cara === 'risa') return '<path d="M' + n(x - 7) + ' ' + n(y - 2) + ' q7 12 14 0z" fill="' + C.boca + '"/>';
    if (cara === 'triste') return '<path d="M' + n(x - 5) + ' ' + n(y + 3) + ' q5 -5 10 0" fill="none" stroke="' + C.tinta + '" stroke-width="2.2" stroke-linecap="round"/>';
    if (cara === 'duerme') return '<ellipse cx="' + n(x) + '" cy="' + n(y) + '" rx="2.6" ry="2" fill="' + C.boca + '"/>';
    return '<path d="M' + n(x - 6) + ' ' + n(y - 1) + ' q6 6 12 0" fill="none" stroke="' + C.tinta + '" stroke-width="2.2" stroke-linecap="round"/>';
  }
  function cabeza(c, quien, cara){
    var R = ROPA[quien], s = '', x = c[0], y = c[1];
    if (quien === 'ella'){
      s += circ([x - 25, y + 9], 9.5, C.pelo) + circ([x + 22, y + 11], 9, C.pelo);
      s += circ([x - 20, y + 4], 3.6, R.liga) + circ([x + 18, y + 6], 3.6, R.liga);
    }
    s += circ(c, 24, C.piel);
    s += circ([x - 16, y + 3], 5, C.piel) + circ([x - 16, y + 3], 2.4, C.piel2);
    s += ojos(c, cara) + boca(c, cara);
    if (cara !== 'triste') s += circ([x - 8, y + 9], 3.6, C.mejilla, ' opacity=".55"') + circ([x + 18, y + 9], 3.6, C.mejilla, ' opacity=".55"');
    if (quien === 'ella')
      s += '<path d="M' + n(x - 25) + ' ' + n(y) + ' A25 25 0 0 1 ' + n(x + 25) + ' ' + n(y) + ' Q' + n(x + 16) + ' ' + n(y - 16) + ' ' + n(x + 6) + ' ' + n(y - 10) +
        ' Q' + n(x - 2) + ' ' + n(y - 19) + ' ' + n(x - 10) + ' ' + n(y - 10) + ' Q' + n(x - 18) + ' ' + n(y - 14) + ' ' + n(x - 25) + ' ' + n(y) + 'Z" fill="' + C.pelo + '"/>';
    else
      s += '<path d="M' + n(x - 25) + ' ' + n(y - 2) + ' A25 25 0 0 1 ' + n(x + 25) + ' ' + n(y - 2) + ' Q' + n(x + 14) + ' ' + n(y - 14) + ' ' + n(x + 4) + ' ' + n(y - 11) +
        ' Q' + n(x - 6) + ' ' + n(y - 17) + ' ' + n(x - 25) + ' ' + n(y - 2) + 'Z" fill="' + C.pelo + '"/>' +
        '<path d="M' + n(x - 3) + ' ' + n(y - 24) + ' q5 -9 12 -5" fill="none" stroke="' + C.pelo + '" stroke-width="4" stroke-linecap="round"/>';
    return s;
  }

  /* ---------- Cosas y efectos ---------- */
  var X = {
    manzana:function(p){ return '<g transform="translate(' + n(p[0]) + ' ' + n(p[1]) + ')"><circle r="9" fill="#e53935"/><path d="M0 -8 q1 -5 4 -7" stroke="#6d4c41" stroke-width="2" fill="none"/><ellipse cx="6" cy="-12" rx="4.5" ry="2.4" fill="#43a047" transform="rotate(-25 6 -12)"/><circle cx="-3" cy="-3" r="2.4" fill="#fff" opacity=".5"/></g>'; },
    vaso:function(p){ return '<g transform="translate(' + n(p[0]) + ' ' + n(p[1]) + ')"><path d="M-3 -14 l-6 -9" stroke="#ff6b6b" stroke-width="2.5" stroke-linecap="round"/><path d="M-8 -14 h16 l-2.5 22 h-11z" fill="#bfe6ff" stroke="#3b82f6" stroke-width="2"/><path d="M-7 -6 h14 l-1.6 13 h-10.8z" fill="#5ab8f0"/></g>'; },
    libro:function(p, q){ return '<g transform="translate(' + n(p[0]) + ' ' + n(p[1]) + ') rotate(-8)"><path d="M0 -12 q-10 -4 -20 -1 v24 q10 -3 20 1z" fill="#fff" stroke="#2d6cdf" stroke-width="2.5"/><path d="M0 -12 q10 -4 20 -1 v24 q-10 -3 -20 1z" fill="#fff" stroke="#2d6cdf" stroke-width="2.5"/><path d="M-16 -4 h11 M-16 2 h11 M4 -4 h11 M4 2 h11" stroke="#9fb6d9" stroke-width="1.6"/></g>'; },
    micro:function(p){ return '<g transform="translate(' + n(p[0]) + ' ' + n(p[1]) + ')"><path d="M0 2 L6 -9" stroke="#444" stroke-width="5" stroke-linecap="round"/><circle cx="8" cy="-13" r="6.5" fill="#9aa3b5"/><circle cx="8" cy="-13" r="6.5" fill="none" stroke="#555" stroke-width="1.5"/></g>'; },
    pincel:function(p){ return '<path d="M' + n(p[0] - 2) + ' ' + n(p[1] + 3) + ' l16 -10" stroke="#8d5524" stroke-width="3.4" stroke-linecap="round"/><circle cx="' + n(p[0] + 15) + '" cy="' + n(p[1] - 8) + '" r="3.4" fill="#ff6b6b"/>'; },
    paleta:function(p){ return '<g transform="translate(' + n(p[0]) + ' ' + n(p[1]) + ')"><ellipse rx="14" ry="9" fill="#e0b073"/><circle cx="-6" cy="-3" r="2.6" fill="#e53935"/><circle cx="1" cy="-5" r="2.6" fill="#fdd835"/><circle cx="7" cy="-1" r="2.6" fill="#1e88e5"/><circle cx="1" cy="4" r="2.6" fill="#43a047"/></g>'; },
    pelota:function(p, r){ r = r || 11; return '<g transform="translate(' + n(p[0]) + ' ' + n(p[1]) + ')"><circle r="' + r + '" fill="#fff" stroke="#2b2118" stroke-width="2"/><path d="M0 -' + (r * .42) + ' l' + (r * .4) + ' ' + (r * .29) + ' l-' + (r * .15) + ' ' + (r * .47) + ' h-' + (r * .5) + ' l-' + (r * .15) + ' -' + (r * .47) + 'z" fill="#2b2118"/></g>'; },
    nota:function(p, k){ k = k || 1; return '<g transform="translate(' + n(p[0]) + ' ' + n(p[1]) + ') scale(' + k + ')" fill="#7b4fd6"><ellipse cx="0" cy="0" rx="5" ry="4" transform="rotate(-20)"/><rect x="3.4" y="-17" width="2.2" height="17"/><path d="M5.6 -17 q7 3 6 10 q-1 -5 -6 -5z"/></g>'; },
    zeta:function(p, k){ return '<path d="M' + n(p[0]) + ' ' + n(p[1]) + ' h' + (8 * k) + ' l-' + (8 * k) + ' ' + (9 * k) + ' h' + (8 * k) + '" fill="none" stroke="#5b6cd9" stroke-width="' + (2.2 * k) + '" stroke-linecap="round" stroke-linejoin="round"/>'; },
    gota:function(p){ return '<path d="M' + n(p[0]) + ' ' + n(p[1]) + ' q-4 6 0 8 q4 -2 0 -8z" fill="#4fc3f7"/>'; },
    chispa:function(p, k){ k = k || 1; return '<path transform="translate(' + n(p[0]) + ' ' + n(p[1]) + ') scale(' + k + ')" d="M0 -7 Q1 -1 7 0 Q1 1 0 7 Q-1 1 -7 0 Q-1 -1 0 -7z" fill="#ffc83d"/>'; },
    corazon:function(p, k){ k = k || 1; return '<path transform="translate(' + n(p[0]) + ' ' + n(p[1]) + ') scale(' + k + ')" d="M0 6 C-9 -1 -9 -9 -3.5 -9 C-1 -9 0 -7 0 -6 C0 -7 1 -9 3.5 -9 C9 -9 9 -1 0 6z" fill="#ff5c8a"/>'; },
    rayas:function(p, lados){ var s = ''; lados.forEach(function(a){ var u = [Math.cos(rad(a)), Math.sin(rad(a))]; s += linea([mas(p, u, 9), mas(p, u, 16)], '#2b2118', 2.4); }); return s; }
  };
  P.cosas = X;

  /* ---------- Fondos ---------- */
  var FONDOS = {
    campo:'<rect width="200" height="200" fill="#e6f5ff"/><circle cx="170" cy="30" r="13" fill="#ffe17a"/><path d="M0 168 Q100 158 200 168 V200 H0Z" fill="#c9ecb4"/>',
    casa:'<rect width="200" height="200" fill="#fff3e0"/><rect y="170" width="200" height="30" fill="#ecd3b4"/><path d="M0 170 H200" stroke="#e2c29c" stroke-width="3"/>',
    noche:'<rect width="200" height="200" fill="#e7e9ff"/><rect y="170" width="200" height="30" fill="#d7cfe9"/><rect x="146" y="18" width="40" height="34" rx="4" fill="#2a3170" stroke="#c9c3e8" stroke-width="4"/><circle cx="172" cy="31" r="7" fill="#ffe17a"/><circle cx="168" cy="29" r="6" fill="#2a3170"/>',
    mar:'<rect width="200" height="200" fill="#e6f5ff"/><circle cx="30" cy="28" r="13" fill="#ffe17a"/><rect y="120" width="200" height="80" fill="#7cc8f2"/>'
  };

  /* ---------- Poses ---------- */
  var POSES = {
    correr:{ cadera:[92,118], incl:15, bt:{a:[50,140]}, bd:{a:[-50,40]}, pt:{a:[-30,-110]}, pd:{a:[70,0]}, cara:'feliz', fondo:'campo', sombra:[100,182,26],
      fx:function(){ return linea([[22,92],[46,92]], '#9fb6d9', 4) + linea([[14,108],[44,108]], '#9fb6d9', 4) + linea([[26,124],[48,124]], '#9fb6d9', 4); } },
    caminar:{ cadera:[100,128], incl:3, bt:{a:[25,40]}, bd:{a:[-25,-12]}, pt:{a:[-18,-28]}, pd:{a:[25,5]}, cara:'feliz', fondo:'campo', sombra:[100,182,30] },
    saltar:{ cadera:[100,100], incl:0, bt:{a:[-150,-165]}, bd:{a:[150,165]}, pt:{a:[-10,-50]}, pd:{a:[30,-25]}, cara:'risa', fondo:'campo', sombra:[100,184,18],
      fx:function(){ return '<path d="M68 160 q-8 8 -16 6 M132 160 q8 8 16 6" fill="none" stroke="#9fb6d9" stroke-width="4" stroke-linecap="round"/>' + X.chispa([40,60]) + X.chispa([160,52], 1.2); } },
    comer:{ cadera:[100,128], incl:0, bt:{a:[-10,-5]}, bd:{t:[17,-16], s:1}, pt:{a:[-6,-3]}, pd:{a:[6,3]}, cara:'come', fondo:'campo', sombra:[100,182,30],
      mano:function(h){ return X.manzana([h[0] - 1, h[1] - 6]); } },
    beber:{ cadera:[100,128], incl:0, bt:{a:[-10,-5]}, bd:{t:[17,-14], s:1}, pt:{a:[-6,-3]}, pd:{a:[6,3]}, cara:'feliz', fondo:'casa', sombra:[100,182,30],
      mano:function(h){ return X.vaso([h[0] + 1, h[1] - 2]); } },
    leer:{ cadera:[100,128], incl:0, cabeza:10, bt:{t:[18,20], s:1}, bd:{t:[30,18], s:1}, pt:{a:[-6,-3]}, pd:{a:[6,3]}, cara:'mira', fondo:'casa', sombra:[100,182,30],
      medio:function(q){ return X.libro([q.hombro[0] + 25, q.hombro[1] + 14]); } },
    cantar:{ cadera:[100,128], incl:0, bt:{a:[-100,-70]}, bd:{t:[15,-12], s:1}, pt:{a:[-6,-3]}, pd:{a:[6,3]}, cara:'canta', fondo:'casa', sombra:[100,182,30],
      mano:function(h){ return X.micro(h); }, fx:function(){ return X.nota([150,46], 1.1) + X.nota([172,82], .9) + X.nota([140,90], .8); } },
    bailar:{ cadera:[100,126], incl:-6, bt:{a:[-95,-125]}, bd:{a:[150,178]}, pt:{a:[-4,-4]}, pd:{a:[80,10]}, cara:'risa', fondo:'casa', sombra:[100,182,26],
      fx:function(){ return X.nota([40,52]) + X.nota([160,60], .9) + X.chispa([30,110], .9) + X.chispa([172,120], .8); } },
    pintar:{ cadera:[74,128], incl:4, bt:{t:[-2,26], s:-1}, bd:{t:[40,-4], s:1}, pt:{a:[-6,-3]}, pd:{a:[6,3]}, cara:'feliz', fondo:'casa', sombra:[78,182,28],
      atras:function(){ return '<path d="M152 70 L132 182 M176 70 L192 182 M164 70 L164 176" stroke="#a1683a" stroke-width="5" stroke-linecap="round"/><rect x="128" y="56" width="62" height="64" rx="3" fill="#fff" stroke="#a1683a" stroke-width="4"/><circle cx="148" cy="78" r="8" fill="#ffd23f"/><path d="M134 112 q12 -14 24 -2 q14 -12 26 0" fill="none" stroke="#43a047" stroke-width="4" stroke-linecap="round"/>'; },
      mano:function(h){ return X.pincel(h); }, manoT:function(h){ return X.paleta([h[0] + 2, h[1] + 4]); } },
    dormir:{ cadera:[122,128], incl:0, giro:-90, bt:{a:[-8,0]}, bd:{a:[8,0]}, pt:{a:[-3,0]}, pd:{a:[3,0]}, cara:'duerme', fondo:'noche',
      atras:function(){ return '<rect x="12" y="96" width="12" height="78" rx="5" fill="#a1683a"/><rect x="186" y="122" width="10" height="52" rx="4" fill="#a1683a"/><rect x="16" y="140" width="176" height="20" rx="6" fill="#b5875a"/><rect x="18" y="128" width="172" height="16" rx="7" fill="#fff"/><ellipse cx="44" cy="128" rx="24" ry="10" fill="#f3f3ff" stroke="#d8d8f0" stroke-width="2"/>'; },
      frente:function(){ return '<path d="M86 116 Q140 104 190 118 V146 Q140 152 86 146Z" fill="#7b4fd6"/><path d="M96 124 h12 M120 120 h12 M146 122 h12 M170 126 h10" stroke="#ffd23f" stroke-width="4" stroke-linecap="round"/>'; },
      fx:function(){ return X.zeta([70,72], 1) + X.zeta([84,52], 1.3) + X.zeta([102,28], 1.6); } },
    nadar:{ cadera:[66,120], incl:0, giro:80, bt:{a:[-15,-5]}, bd:{a:[170,182]}, pt:{a:[-12,-25]}, pd:{a:[10,20]}, cara:'feliz', fondo:'mar',
      frente:function(){ return '<path d="M0 126 q12 -8 25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 V200 H0Z" fill="#4fb3e8" opacity=".88"/><path d="M10 150 q10 -6 20 0 M70 160 q10 -6 20 0 M130 150 q10 -6 20 0" stroke="#d6f0ff" stroke-width="3" fill="none" stroke-linecap="round"/>'; },
      fx:function(){ return X.gota([24,104]) + X.gota([16,114]) + X.gota([186,98]) + X.gota([176,90]); } },
    trepar:{ cadera:[96,112], incl:16, bt:{t:[16,-40], s:1}, bd:{t:[24,-26], s:1}, pt:{a:[-4,8]}, pd:{t:[22,24], s:-1}, cara:'feliz', fondo:'campo', sombra:[100,184,22],
      atras:function(){ return '<rect x="120" y="40" width="30" height="146" rx="6" fill="#8d5524"/><path d="M128 80 q6 6 0 12 M140 120 q-6 6 0 12" stroke="#6d3f18" stroke-width="3" fill="none"/><circle cx="118" cy="22" r="30" fill="#5cbf5a"/><circle cx="160" cy="16" r="32" fill="#4caf50"/><circle cx="188" cy="42" r="22" fill="#5cbf5a"/>'; } },
    patear:{ cadera:[86,128], incl:-6, bt:{a:[70,100]}, bd:{a:[-70,-50]}, pt:{a:[-4,0]}, pd:{a:[80,95]}, cara:'feliz', fondo:'campo', sombra:[90,182,28],
      fx:function(){ return X.pelota([166,118], 11) + linea([[184,104],[196,98]], '#9fb6d9', 3.5) + linea([[188,118],[198,118]], '#9fb6d9', 3.5) + linea([[184,132],[196,138]], '#9fb6d9', 3.5); } },
    lanzar:{ cadera:[92,128], incl:6, bt:{a:[-40,-20]}, bd:{a:[115,105]}, pt:{a:[-20,-25]}, pd:{a:[25,5]}, cara:'feliz', fondo:'campo', sombra:[94,182,28],
      fx:function(){ return '<path d="M128 70 q20 -26 38 -20" fill="none" stroke="#9fb6d9" stroke-width="3.5" stroke-dasharray="5 6" stroke-linecap="round"/>' + X.pelota([176,48], 11); } },
    aplaudir:{ cadera:[100,128], incl:0, bt:{t:[20,2], s:1}, bd:{t:[24,4], s:1}, pt:{a:[-6,-3]}, pd:{a:[6,3]}, cara:'risa', fondo:'campo', sombra:[100,182,30],
      fx:function(q){ return X.rayas([q.hombro[0] + 26, q.hombro[1] + 2], [-150, -100, -40, 20, 60]); } },
    saludar:{ cadera:[100,128], incl:0, bt:{a:[-10,-5]}, bd:{a:[105,160]}, pt:{a:[-6,-3]}, pd:{a:[6,3]}, cara:'feliz', fondo:'campo', sombra:[100,182,30],
      fx:function(q){ var h = q.manoD; return '<path d="M' + n(h[0] + 10) + ' ' + n(h[1] - 10) + ' q8 6 4 16 M' + n(h[0] + 16) + ' ' + n(h[1] - 16) + ' q12 10 6 26" fill="none" stroke="#9fb6d9" stroke-width="3" stroke-linecap="round"/>'; } },
    abrazar:{ cadera:[100,128], incl:0, bt:{t:[14,20], s:1}, bd:{t:[24,16], s:1}, pt:{a:[-6,-3]}, pd:{a:[6,3]}, cara:'tierna', fondo:'casa', sombra:[100,182,30],
      medio:function(q){ var b = [q.hombro[0] + 20, q.hombro[1] + 18];
        return '<g transform="translate(' + n(b[0]) + ' ' + n(b[1]) + ')"><circle cx="-9" cy="-24" r="5" fill="#a1683a"/><circle cx="9" cy="-24" r="5" fill="#a1683a"/><circle cy="-15" r="11" fill="#b9814b"/><ellipse cy="5" rx="13" ry="14" fill="#b9814b"/><ellipse cy="-11" rx="5" ry="3.5" fill="#e8c9a3"/><circle cx="-4" cy="-17" r="1.6" fill="#2b2118"/><circle cx="4" cy="-17" r="1.6" fill="#2b2118"/></g>'; },
      fx:function(){ return X.corazon([156,40], 1.2) + X.corazon([174,64], .8); } },
    llorar:{ cadera:[100,128], incl:0, cabeza:8, bt:{a:[-8,-2]}, bd:{a:[8,2]}, pt:{a:[-6,-3]}, pd:{a:[6,3]}, cara:'triste', fondo:'campo', sombra:[100,182,30],
      fx:function(q){ var c = q.cabeza; return X.gota([c[0] - 5, c[1] + 6]) + X.gota([c[0] - 7, c[1] + 18]) + X.gota([c[0] + 15, c[1] + 6]) + X.gota([c[0] + 17, c[1] + 18]); } },
    reir:{ cadera:[100,128], incl:-5, bt:{t:[6,32], s:1}, bd:{t:[14,30], s:1}, pt:{a:[-6,-3]}, pd:{a:[6,3]}, cara:'risa', fondo:'campo', sombra:[100,182,30],
      fx:function(q){ var c = q.cabeza; return '<path d="M' + n(c[0] + 32) + ' ' + n(c[1] - 14) + ' q8 8 0 16 M' + n(c[0] + 40) + ' ' + n(c[1] - 20) + ' q12 14 0 28 M' + n(c[0] - 32) + ' ' + n(c[1] - 14) + ' q-8 8 0 16" fill="none" stroke="#9fb6d9" stroke-width="3" stroke-linecap="round"/>' + X.chispa([40,40], .9) + X.chispa([168,34], 1); } },
    sentarse:{ cadera:[92,146], incl:-2, bt:{t:[22,42], s:1}, bd:{t:[26,40], s:1}, pt:{a:[86,2]}, pd:{a:[90,0]}, cara:'feliz', fondo:'casa',
      atras:function(){ return '<rect x="58" y="78" width="10" height="104" rx="4" fill="#a1683a"/><rect x="58" y="150" width="62" height="10" rx="4" fill="#c18a52"/><rect x="110" y="156" width="8" height="26" rx="3" fill="#a1683a"/><rect x="62" y="82" width="6" height="64" fill="#c18a52"/>'; } }
  };
  P.poses = POSES;
  P.acciones = Object.keys(POSES);

  P.svg = function(accion, quien, extra){
    var q = POSES[accion]; if (!q) return '';
    quien = quien === 'el' ? 'el' : 'ella';
    var R = ROPA[quien], H = q.cadera || [100,128], inc = q.incl || 0;
    var up = [Math.sin(rad(inc)), -Math.cos(rad(inc))], per = [Math.cos(rad(inc)), Math.sin(rad(inc))], abajo = [-up[0], -up[1]];
    var S = mas(H, up, LT), cab = mas(S, up, 30);
    var est = { cadera:H, hombro:S, cabeza:cab };
    var s = '<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img"' + (extra || '') + '>' + (FONDOS[q.fondo] || FONDOS.campo);
    if (q.sombra) s += '<ellipse cx="' + q.sombra[0] + '" cy="' + q.sombra[1] + '" rx="' + q.sombra[2] + '" ry="5" fill="#2b2118" opacity=".13"/>';
    if (q.atras) s += q.atras(est);
    var g = '';
    var bT = brazo(mas(mas(S, per, -4), abajo, 4), q.bt, C.piel2, R.ropa2);
    g += bT.svg; if (q.manoT) g += q.manoT(bT.mano, est);
    var hT = quien === 'ella' ? mas(H, per, -5) : mas(H, per, -4), hD = quien === 'ella' ? mas(H, per, 5) : mas(H, per, 4);
    g += pierna(hT, q.pt, C.piel2, R.zapato, quien === 'el' ? R.short : null);
    g += pierna(hD, q.pd, C.piel, R.zapato, quien === 'el' ? R.short : null);
    if (quien === 'ella'){
      var a = mas(mas(S, per, 10), abajo, 2), b = mas(mas(S, per, -10), abajo, 2), c = mas(mas(H, abajo, 15), per, -21), d = mas(mas(H, abajo, 15), per, 21);
      g += '<path d="M' + [a, b, c, d].map(function(p){ return n(p[0]) + ' ' + n(p[1]); }).join(' L') + 'Z" fill="' + R.ropa + '" stroke="' + R.ropa + '" stroke-width="6" stroke-linejoin="round"/>';
      g += linea([mas(c, per, 2), mas(d, per, -2)], R.ropa2, 4);
    } else {
      var e1 = mas(H, per, -13), e2 = mas(H, per, 13), e3 = mas(e2, abajo, 12), e4 = mas(e1, abajo, 12);
      g += '<path d="M' + [e1, e2, e3, e4].map(function(p){ return n(p[0]) + ' ' + n(p[1]); }).join(' L') + 'Z" fill="' + R.short + '" stroke="' + R.short + '" stroke-width="5" stroke-linejoin="round"/>';
      var a2 = mas(mas(S, per, 12), abajo, 2), b2 = mas(mas(S, per, -12), abajo, 2), c2 = mas(mas(H, abajo, 3), per, -14), d2 = mas(mas(H, abajo, 3), per, 14);
      g += '<path d="M' + [a2, b2, c2, d2].map(function(p){ return n(p[0]) + ' ' + n(p[1]); }).join(' L') + 'Z" fill="' + R.ropa + '" stroke="' + R.ropa + '" stroke-width="6" stroke-linejoin="round"/>';
    }
    var cabeza1 = cabeza(cab, quien, q.cara || 'feliz');
    g += q.cabeza ? '<g transform="rotate(' + q.cabeza + ' ' + n(S[0]) + ' ' + n(S[1]) + ')">' + cabeza1 + '</g>' : cabeza1;
    if (q.medio) g += q.medio(est);
    var bD = brazo(mas(mas(S, per, 4), abajo, 4), q.bd, C.piel, R.ropa);
    est.manoD = bD.mano; est.manoT = bT.mano;
    g += bD.svg; if (q.mano) g += q.mano(bD.mano, est);
    s += q.giro ? '<g transform="rotate(' + q.giro + ' ' + n(H[0]) + ' ' + n(H[1]) + ')">' + g + '</g>' : g;
    if (q.frente) s += q.frente(est);
    if (q.fx) s += q.giro ? '<g>' + q.fx(est) + '</g>' : q.fx(est);
    return s + '</svg>';
  };
})();
