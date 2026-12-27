/* kit.js: piezas que comparten todos los juegos de Daniela.
   Cargar antes del script de cada juego: <script src="kit.js"></script>
   Kit.decir(texto, 'es-MX' | 'en-US')  voz          Kit.tono / Kit.bien / Kit.mal   sonidos
   Kit.estrellas(elemento)              festejo      Kit.sacude(elemento)            error suave
   Kit.puntos(caja, total, actual)      avance       Kit.niveles(caja, lista, actual, alCambiar)
   Kit.fin({texto, otra, siguiente})    pantalla final
   Kit.lee(clave, def) / Kit.guarda(clave, valor)   recuerda niveles (si el navegador lo permite)
   Kit.luego(fn, ms) / Kit.cancela()    acciones con retraso; cancela() al empezar otra ronda o nivel
   Kit.esNuevo('2026-12-26', 21)        ¿han pasado menos de 21 días desde esa fecha?
   Al final se conecta solo con el menú (index.html). */
(function(){
  var K = window.Kit = {};
  K.$ = function(id){ return document.getElementById(id); };
  K.el = function(tag, cls, txt){ var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  K.rnd = function(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); };
  K.pick = function(a){ return a[Math.floor(Math.random() * a.length)]; };
  K.mezcla = function(a){ for (var k = a.length - 1; k > 0; k--){ var j = Math.floor(Math.random() * (k + 1)), t = a[k]; a[k] = a[j]; a[j] = t; } return a; };
  K.cap = function(t){ return t.charAt(0).toUpperCase() + t.slice(1); };
  K.NUM = ['cero','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce','trece','catorce','quince',
    'dieciséis','diecisiete','dieciocho','diecinueve','veinte','veintiuno','veintidós','veintitrés','veinticuatro','veinticinco',
    'veintiséis','veintisiete','veintiocho','veintinueve','treinta'];
  K.numero = function(n){ if (n <= 30) return K.NUM[n]; if (n === 100) return 'cien';
    var d = ['', '', '', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'][Math.floor(n / 10)], u = n % 10;
    return u ? d + ' y ' + K.NUM[u] : d; };

  /* Acciones con retraso: se cancelan juntas al cambiar de ronda, para que nada de la anterior caiga en la nueva */
  var pendientes = [];
  K.luego = function(fn, ms){
    var t = setTimeout(function(){ pendientes = pendientes.filter(function(x){ return x !== t; }); fn(); }, ms);
    pendientes.push(t); return t;
  };
  K.cancela = function(){ pendientes.forEach(clearTimeout); pendientes = []; };
  K.esNuevo = function(fecha, dias){
    var p = String(fecha || '').split('-').map(Number);
    return p.length === 3 && (Date.now() - new Date(p[0], p[1] - 1, p[2])) / 864e5 < dias;
  };

  /* Sonido. El iPad suspende el audio al bloquear la pantalla o cambiar de app: hay que reactivarlo o el juego se queda mudo */
  var ac = null;
  function despierta(){ if (ac && ac.state !== 'running' && ac.state !== 'closed'){ var r = ac.resume(); if (r && r.catch) r.catch(function(){}); } }
  addEventListener('touchend', despierta, { capture:true, passive:true });
  addEventListener('click', despierta, true);
  K.tono = function(f, d, tipo){
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)(); despierta();
      var o = ac.createOscillator(), g = ac.createGain();
      o.type = tipo || 'sine'; o.frequency.value = f; g.gain.value = .1;
      g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + d);
      o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + d);
    } catch (e) {}
  };
  K.bien = function(){ K.tono(784, .15); setTimeout(function(){ K.tono(1047, .25); }, 140); };
  K.mal = function(){ K.tono(170, .2, 'square'); };

  /* Voz: elige una voz del idioma si el teléfono la tiene */
  var voces = [];
  function cargaVoces(){ try { voces = speechSynthesis.getVoices() || []; } catch (e) {} }
  cargaVoces();
  try { speechSynthesis.addEventListener('voiceschanged', cargaVoces); } catch (e) {}
  function vozPara(lang){
    var l = lang.toLowerCase(), b = l.slice(0, 2), exacta = null, base = null;
    for (var i = 0; i < voces.length; i++){
      var vl = (voces[i].lang || '').toLowerCase().replace('_', '-');
      if (vl === l && !exacta) exacta = voces[i];
      else if (vl.slice(0, 2) === b && !base) base = voces[i];
    }
    return exacta || base;
  }
  K.decir = function(texto, lang, rate, encola){
    try {
      lang = lang || 'es-MX';
      if (!encola) speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(texto);
      u.lang = lang; u.rate = rate || (lang.indexOf('en') === 0 ? .8 : .85);
      var v = vozPara(lang); if (v) u.voice = v;
      speechSynthesis.speak(u);
    } catch (e) {}
  };

  K.calla = function(){ try { speechSynthesis.cancel(); } catch (e) {} };
  addEventListener('pagehide', K.calla);   // al salir de un juego, la voz no sigue hablando en el menú

  /* Instrucción en pantalla que se repite al tocarla */
  K.instruccion = function(boton, texto){
    var ultima = { t: '', lang: 'es-MX' };
    boton.addEventListener('click', function(){ K.decir(ultima.t, ultima.lang); });
    return {
      decir: function(t, hablado, lang){ texto.textContent = t; ultima = { t: hablado || t, lang: lang || 'es-MX' }; K.decir(ultima.t, ultima.lang); },
      muestra: function(t, hablado, lang){ texto.textContent = t; ultima = { t: hablado || t, lang: lang || 'es-MX' }; }
    };
  };

  /* Festejo y error */
  K.estrellas = function(donde, n){
    var r = (donde && donde.getBoundingClientRect) ? donde.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0 };
    n = n || 12;
    for (var k = 0; k < n; k++){
      var s = K.el('span', 'star', '⭐');
      s.style.left = (r.left + r.width / 2) + 'px'; s.style.top = (r.top + r.height / 2) + 'px';
      var a = Math.PI * 2 * k / n, d = 90 + Math.random() * 90;
      s.style.setProperty('--dx', Math.cos(a) * d + 'px'); s.style.setProperty('--dy', Math.sin(a) * d + 'px');
      document.body.appendChild(s); setTimeout(s.remove.bind(s), 950);
    }
  };
  K.sacude = function(x){ if (!x) return; x.classList.remove('no'); void x.offsetWidth; x.classList.add('no'); K.mal(); };
  K.pop = function(x){ if (!x) return; x.style.animation = 'none'; void x.offsetWidth; x.style.animation = 'pop .3s'; };

  /* Recordar niveles */
  K.lee = function(clave, def){ try { var v = localStorage.getItem('dani-' + clave); return v === null ? def : JSON.parse(v); } catch (e) { return def; } };
  K.guarda = function(clave, valor){ try { localStorage.setItem('dani-' + clave, JSON.stringify(valor)); } catch (e) {} };

  /* Avance con puntitos */
  K.puntos = function(caja, total, actual){
    caja.innerHTML = '';
    for (var k = 0; k < total; k++){ var i = K.el('i'); i.className = k < actual ? 'ok' : k === actual ? 'now' : ''; caja.appendChild(i); }
  };
  /* Botón Siguiente: en vertical solo se ve la flecha */
  K.textoSig = function(boton, ultimo){ boton.innerHTML = ultimo ? '<span class="largo">Terminar </span>★' : '<span class="largo">Siguiente </span>→'; };
  K.marcaPunto = function(caja, i){ if (caja.children[i]) caja.children[i].className = 'ok'; };

  /* Botones de nivel: lista de {n, txt, aria} o de números */
  K.niveles = function(caja, lista, actual, alCambiar, rotulo){
    caja.innerHTML = '';
    if (rotulo !== '') caja.appendChild(K.el('span', null, rotulo || 'Nivel'));
    lista.forEach(function(it){
      if (typeof it === 'number') it = { n: it, txt: String(it) };
      var b = K.el('button', 'nv' + (it.n === actual ? ' on' : ''), it.txt);
      b.type = 'button'; b.dataset.n = it.n; b.setAttribute('aria-label', it.aria || ('Nivel ' + it.txt));
      b.addEventListener('click', function(){
        [].forEach.call(caja.querySelectorAll('.nv'), function(x){ x.classList.toggle('on', x === b); });
        alCambiar(it.n);
      });
      caja.appendChild(b);
    });
    return { marca: function(n){ [].forEach.call(caja.querySelectorAll('.nv'), function(x){ x.classList.toggle('on', +x.dataset.n === n); }); } };
  };

  /* Pantalla final */
  var capa = null;
  K.fin = function(op){
    op = op || {};
    if (!capa){
      capa = K.el('div', 'capa'); capa.id = 'kitFin';
      capa.innerHTML = '<div><b></b><p>⭐⭐⭐⭐⭐</p><span class="txt"></span><div class="botones">' +
        '<button class="boton verde" type="button" data-a="otra">Otra vez</button>' +
        '<button class="boton coral" type="button" data-a="sig">Siguiente nivel →</button></div></div>';
      document.body.appendChild(capa);
      capa.addEventListener('click', function(e){
        var b = e.target.closest('[data-a]'); if (!b) return;
        capa.classList.remove('on');
        var f = b.dataset.a === 'otra' ? capa._otra : capa._sig; if (f) f();
      });
    }
    capa.querySelector('b').textContent = op.titulo || '¡Lo lograste!';
    capa.querySelector('p').textContent = op.icono || '⭐⭐⭐⭐⭐';
    capa.querySelector('.txt').textContent = op.texto || '';
    capa.querySelector('[data-a="otra"]').textContent = op.otraTxt || 'Otra vez';
    capa.querySelector('[data-a="sig"]').textContent = op.sigTxt || 'Siguiente nivel →';
    capa.querySelector('[data-a="sig"]').hidden = !op.siguiente;
    capa._otra = op.otra; capa._sig = op.siguiente;
    capa.classList.add('on');
    K.bien(); K.estrellas(null, 14);
    if (op.decir !== false) K.decir(op.voz || '¡Lo lograste!');
  };
  K.cierraFin = function(){ if (capa) capa.classList.remove('on'); };

  /* Enlace con el menú: si la página se abre sola, aparece un botón para volver */
  var ack = false;
  addEventListener('message', function(e){ if (e.data === 'hub-ack') ack = true; });
  function hola(){ try { parent.postMessage('hub-ready', '*'); } catch (e) {} }
  hola(); addEventListener('load', hola);
  setTimeout(function(){
    if (ack || !document.body) return;
    var a = document.createElement('a');
    a.href = 'index.html'; a.setAttribute('aria-label', 'Volver al menú'); a.textContent = '⌂';
    a.style.cssText = 'position:fixed;left:6px;bottom:6px;z-index:99999;width:40px;height:40px;border-radius:50%;background:#1f2a55;color:#fff;font:700 24px/40px system-ui,sans-serif;text-align:center;text-decoration:none;opacity:.85';
    document.body.appendChild(a);
  }, 1500);
})();
