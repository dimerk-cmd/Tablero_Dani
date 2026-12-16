/* dibujos.js: los dibujos para pintar (paisajes, objetos y animales). Cada dibujo es una función que traza líneas
   en un canvas de 1000×750. Para agregar uno: escribe su función con los ayudantes (forma, trazo, circ, elip,
   tri, rect, redondo, arco, ojo, sonrisa...) y súmalo a LISTA al final. Se dibuja de atrás hacia adelante:
   cada forma borra lo que tapa y luego se delinea, así cada parte queda como un espacio para rellenar. */
(function(){
  var W = 1000, H = 750, TAU = Math.PI * 2, TINTA = '#2b2118';

  /* ---------- Trazos base: cada figura borra lo que tapa y luego se delinea ---------- */
  function prep(c, lw){ c.lineWidth = lw; c.lineJoin = 'round'; c.lineCap = 'round'; c.strokeStyle = TINTA; c.fillStyle = TINTA; }
  function forma(c, fn){
    c.beginPath(); fn(c); c.closePath();
    c.globalCompositeOperation = 'destination-out'; c.fillStyle = '#000'; c.fill();
    c.globalCompositeOperation = 'source-over'; c.stroke();
  }
  function trazo(c, fn){ c.beginPath(); fn(c); c.stroke(); }
  function circ(c, x, y, r){ forma(c, function(k){ k.arc(x, y, r, 0, TAU); }); }
  function elip(c, x, y, rx, ry, rot){ forma(c, function(k){ k.ellipse(x, y, rx, ry, rot || 0, 0, TAU); }); }
  function punto(c, x, y, r){ c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = TINTA; c.fill(); }
  function tri(c, a, b, d){ forma(c, function(k){ k.moveTo(a[0], a[1]); k.lineTo(b[0], b[1]); k.lineTo(d[0], d[1]); }); }

  function cara(c, cx, cy, s){
    var lado, sx;
    for (lado = -1; lado <= 1; lado += 2){
      elip(c, cx + lado * 72 * s, cy - 30 * s, 26 * s, 31 * s);
      punto(c, cx + lado * 72 * s, cy - 26 * s, 12 * s);
    }
    elip(c, cx, cy + 108 * s, 34 * s, 24 * s);
    circ(c, cx - 40 * s, cy + 66 * s, 44 * s);
    circ(c, cx + 40 * s, cy + 66 * s, 44 * s);
    forma(c, function(k){
      k.moveTo(cx - 28 * s, cy + 20 * s);
      k.quadraticCurveTo(cx, cy + 10 * s, cx + 28 * s, cy + 20 * s);
      k.quadraticCurveTo(cx + 14 * s, cy + 52 * s, cx, cy + 54 * s);
      k.quadraticCurveTo(cx - 14 * s, cy + 52 * s, cx - 28 * s, cy + 20 * s);
    });
    for (lado = -1; lado <= 1; lado += 2){
      sx = cx + lado * 46 * s;
      punto(c, sx, cy + 58 * s, 4 * s); punto(c, sx + lado * 16 * s, cy + 70 * s, 4 * s); punto(c, sx, cy + 82 * s, 4 * s);
    }
  }
  function bigotes(c, cx, cy, s){
    [-1, 1].forEach(function(l){
      trazo(c, function(k){ k.moveTo(cx + l * 92 * s, cy + 56 * s); k.lineTo(cx + l * 165 * s, cy + 38 * s); });
      trazo(c, function(k){ k.moveTo(cx + l * 92 * s, cy + 76 * s); k.lineTo(cx + l * 165 * s, cy + 86 * s); });
    });
  }
  function ondas(c, cx, cy, R, Ro, n, giro){
    forma(c, function(k){
      for (var i = 0; i <= n; i++){
        var a = i / n * TAU - Math.PI / 2 + giro, am = (i - .5) / n * TAU - Math.PI / 2 + giro;
        var x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
        if (i === 0) k.moveTo(x, y);
        else k.quadraticCurveTo(cx + Ro * Math.cos(am), cy + Ro * Math.sin(am), x, y);
      }
    });
  }
  function dentro(c, camino, fn){ c.save(); c.beginPath(); camino(c); c.clip(); fn(); c.restore(); }

  /* ---------- Paisaje: pasto, sol, nube y flores para colorear también ---------- */
  function flor(c, x, y){
    trazo(c, function(k){ k.moveTo(x, y + 14); k.lineTo(x, y + 88); });
    elip(c, x + 17, y + 56, 17, 8, -.5);
    for (var i = 0; i < 5; i++){ var a = i / 5 * TAU - Math.PI / 2; circ(c, x + 21 * Math.cos(a), y + 21 * Math.sin(a), 15); }
    circ(c, x, y, 13);
  }
  function escena(c, ancho){
    forma(c, function(k){                          // pasto
      k.moveTo(-20, 640); k.quadraticCurveTo(250, 598, 500, 625); k.quadraticCurveTo(780, 652, 1020, 610);
      k.lineTo(1020, 780); k.lineTo(-20, 780);
    });
    circ(c, 110, 105, 58);                         // sol
    for (var i = 0; i < 10; i++){
      (function(a){ trazo(c, function(k){ k.moveTo(110 + 74 * Math.cos(a), 105 + 74 * Math.sin(a)); k.lineTo(110 + 100 * Math.cos(a), 105 + 100 * Math.sin(a)); }); })(i / 10 * TAU);
    }
    var dx = ancho ? -400 : 0;
    forma(c, function(k){                          // nube
      k.moveTo(762 + dx, 150); k.quadraticCurveTo(738 + dx, 108, 790 + dx, 104); k.quadraticCurveTo(810 + dx, 58, 862 + dx, 84);
      k.quadraticCurveTo(918 + dx, 62, 928 + dx, 114); k.quadraticCurveTo(970 + dx, 124, 948 + dx, 150);
    });
    if (ancho){ flor(c, 62, 585); flor(c, 942, 572); }
    else { flor(c, 130, 555); flor(c, 905, 550); flor(c, 235, 600); }
  }

  /* ---------- Cuerpo sentado que comparten casi todos ---------- */
  var HX = 500, HY = 250, HR = 128, S = .68;
  function cuerpoPath(k){ k.ellipse(500, 505, 150, 175, 0, 0, TAU); }
  function cabezaPath(k){ k.arc(HX, HY, HR - 3, 0, TAU); }
  function sentado(c, o){
    o = o || {};
    if (o.cola) o.cola(c);
    elip(c, 500, 505, 150, 175);                   // cuerpo
    if (o.cuerpo) dentro(c, cuerpoPath, function(){ o.cuerpo(c); });
    if (o.cuerpo) trazo(c, function(k){ cuerpoPath(k); });
    elip(c, 500, 540, o.panza || 86, 118);         // panza
    elip(c, 385, 692, 62, 28); elip(c, 615, 692, 62, 28);   // patas de atrás
    elip(c, 452, 605, 35, 88); elip(c, 548, 605, 35, 88);   // patas de adelante
    [452, 548].forEach(function(x){
      trazo(c, function(k){ k.moveTo(x - 11, 668); k.lineTo(x - 11, 688); });
      trazo(c, function(k){ k.moveTo(x + 11, 668); k.lineTo(x + 11, 688); });
    });
  }
  function colaGruesa(c){
    forma(c, function(k){
      k.moveTo(570, 655);
      k.bezierCurveTo(760, 692, 842, 540, 772, 450);
      k.bezierCurveTo(752, 426, 714, 446, 730, 478);
      k.bezierCurveTo(772, 545, 720, 612, 570, 600);
    });
  }
  function colaLeon(c){
    forma(c, function(k){
      k.moveTo(570, 650);
      k.bezierCurveTo(740, 690, 815, 570, 772, 485);
      k.lineTo(748, 495);
      k.bezierCurveTo(780, 560, 720, 640, 570, 618);
    });
    elip(c, 752, 462, 30, 44, -.3);
  }
  function orejasRedondas(c, r){
    circ(c, HX - 98, HY - 100, r); circ(c, HX - 98, HY - 100, r * .55);
    circ(c, HX + 98, HY - 100, r); circ(c, HX + 98, HY - 100, r * .55);
  }

  /* ---------- Los animalitos ---------- */
  function leon(c){
    sentado(c, { cola: colaLeon });
    ondas(c, HX, HY, 190, 252, 12, 0);
    ondas(c, HX, HY, 156, 204, 12, TAU / 24);
    orejasRedondas(c, 38);
    circ(c, HX, HY, HR);
    cara(c, HX, HY + 5, S); bigotes(c, HX, HY + 5, S);
  }
  function tigre(c){
    sentado(c, { cola: colaGruesa, cuerpo: function(k){
      tri(k, [335, 425], [335, 468], [416, 450]); tri(k, [335, 515], [335, 558], [410, 538]);
      tri(k, [665, 425], [665, 468], [584, 450]); tri(k, [665, 515], [665, 558], [590, 538]);
    } });
    orejasRedondas(c, 50);
    circ(c, HX, HY, HR);
    dentro(c, cabezaPath, function(){
      tri(c, [478, 105], [522, 105], [500, 200]);
      tri(c, [425, 118], [458, 110], [462, 185]);
      tri(c, [575, 118], [542, 110], [538, 185]);
      tri(c, [360, 228], [360, 266], [424, 250]);
      tri(c, [640, 228], [640, 266], [576, 250]);
    });
    cara(c, HX, HY + 8, S); bigotes(c, HX, HY + 8, S);
  }
  function gato(c){
    sentado(c, { cola: colaGruesa });
    tri(c, [386, 218], [378, 78], [480, 140]);
    tri(c, [614, 218], [622, 78], [520, 140]);
    tri(c, [404, 180], [400, 112], [450, 142]);
    tri(c, [596, 180], [600, 112], [550, 142]);
    circ(c, HX, HY, HR);
    cara(c, HX, HY + 5, S); bigotes(c, HX, HY + 5, S);
  }
  function jaguar(c){
    sentado(c, { cola: colaGruesa, cuerpo: function(k){
      [[392, 440, 16, 13], [378, 500, 14, 17], [384, 562, 14, 12], [608, 440, 16, 13], [622, 500, 14, 17], [616, 562, 14, 12], [440, 395, 13, 11], [560, 395, 13, 11]]
        .forEach(function(m){ elip(k, m[0], m[1], m[2], m[3]); });
    } });
    orejasRedondas(c, 48);
    circ(c, HX, HY, HR);
    [[500, 150, 15, 13], [452, 166, 14, 12], [548, 166, 14, 12], [500, 192, 11, 10], [408, 316, 13, 11], [592, 316, 13, 11], [400, 205, 12, 11], [600, 205, 12, 11]]
      .forEach(function(m){ elip(c, m[0], m[1], m[2], m[3]); });
    cara(c, HX, HY + 8, S); bigotes(c, HX, HY + 8, S);
  }
  function perro(c){
    sentado(c, { cola: function(k){
      forma(k, function(q){ q.moveTo(600, 600); q.quadraticCurveTo(735, 590, 752, 452); q.quadraticCurveTo(700, 520, 610, 548); });
    } });
    circ(c, HX, HY, HR);
    elip(c, 384, 268, 42, 100, .24); elip(c, 616, 268, 42, 100, -.24);   // orejas caídas
    circ(c, 451, 236, 40);                         // mancha del ojo
    cara(c, HX, HY + 8, S);
    elip(c, 500, 342, 19, 26);                     // lengua
    trazo(c, function(k){ k.moveTo(500, 326); k.lineTo(500, 350); });
    forma(c, function(k){ k.moveTo(418, 362); k.quadraticCurveTo(500, 400, 582, 362); k.lineTo(578, 386); k.quadraticCurveTo(500, 424, 422, 386); });  // collar
    circ(c, 500, 418, 15);
  }
  function conejo(c){
    sentado(c, { cola: function(k){ circ(k, 652, 612, 40); } });
    elip(c, 452, 112, 35, 92, -.1); elip(c, 452, 120, 16, 64, -.1);
    elip(c, 548, 112, 35, 92, .1);  elip(c, 548, 120, 16, 64, .1);
    circ(c, HX, HY, HR);
    cara(c, HX, HY + 5, S); bigotes(c, HX, HY + 5, S);
  }
  function oso(c){
    sentado(c, { panza: 100, cola: function(k){ circ(k, 645, 610, 28); } });
    orejasRedondas(c, 50);
    circ(c, HX, HY, HR);
    elip(c, 500, 302, 76, 62);                     // hocico grande
    cara(c, HX, HY + 5, S);
  }
  function buho(c){
    c.save(); c.translate(500, 395); c.scale(.9, .9); c.translate(-400, -455);
    tri(c, [250, 265], [238, 140], [345, 215]);
    tri(c, [550, 265], [562, 140], [455, 215]);
    elip(c, 340, 745, 46, 20); elip(c, 460, 745, 46, 20);
    elip(c, 400, 470, 210, 270);
    elip(c, 400, 575, 122, 150);
    [[352, 520], [448, 520], [400, 590], [352, 660], [448, 660]].forEach(function(p){
      trazo(c, function(k){ k.moveTo(p[0] - 30, p[1]); k.quadraticCurveTo(p[0], p[1] + 36, p[0] + 30, p[1]); });
    });
    elip(c, 212, 525, 60, 170, .15);
    elip(c, 588, 525, 60, 170, -.15);
    circ(c, 318, 355, 78); circ(c, 482, 355, 78);
    circ(c, 318, 355, 40); circ(c, 482, 355, 40);
    punto(c, 318, 355, 18); punto(c, 482, 355, 18);
    tri(c, [374, 408], [426, 408], [400, 462]);
    c.restore();
  }
  /* ---------- Animales de lado: caballo y dinosaurios ---------- */
  function pata(c, x, top, w, bot){
    bot = bot || 694;
    forma(c, function(k){
      k.moveTo(x - w * .85, bot); k.lineTo(x - w, top + w);
      k.arc(x, top + w, w, Math.PI, 0);
      k.lineTo(x + w * .85, bot);
    });
  }
  function dedos3(c, x, w){
    [-.3, .3].forEach(function(f){ trazo(c, function(k){ k.moveTo(x + w * f, 672); k.lineTo(x + w * f, 692); }); });
  }
  function casco(c, x, w){ trazo(c, function(k){ k.moveTo(x - w * .88, 664); k.lineTo(x + w * .88, 664); }); }
  function ojo(c, x, y, r){ circ(c, x, y, r); punto(c, x + r * .15, y, r * .5); }

  function caballo(c){
    forma(c, function(k){                          // cola
      k.moveTo(310, 385); k.bezierCurveTo(215, 400, 200, 560, 248, 650);
      k.bezierCurveTo(272, 600, 285, 500, 335, 440);
    });
    pata(c, 385, 470, 25); casco(c, 385, 25);      // patas de atrás
    pata(c, 600, 470, 25); casco(c, 600, 25);
    for (var i = 0; i < 6; i++) circ(c, 588 + i * 21, 372 - i * 33, 30);   // crin
    forma(c, function(k){                          // cuello
      k.moveTo(585, 385); k.quadraticCurveTo(655, 305, 690, 210);
      k.lineTo(778, 250); k.quadraticCurveTo(745, 365, 695, 480);
    });
    elip(c, 490, 430, 200, 105);                   // cuerpo
    pata(c, 335, 455, 27); casco(c, 335, 27);      // patas de adelante
    pata(c, 648, 455, 27); casco(c, 648, 27);
    tri(c, [700, 190], [700, 105], [748, 172]);    // oreja
    elip(c, 772, 232, 98, 56, .38);                // cabeza
    elip(c, 838, 276, 50, 40, .3);                 // hocico
    circ(c, 722, 172, 26);                         // fleco
    ojo(c, 768, 212, 14);
    punto(c, 856, 266, 5);
    trazo(c, function(k){ k.moveTo(818, 298); k.quadraticCurveTo(840, 306, 862, 296); });
  }
  function patonaRex(c, x){
    elip(c, x + 22, 694, 60, 21);
    forma(c, function(k){ k.moveTo(x - 24, 590); k.lineTo(x - 19, 688); k.lineTo(x + 23, 688); k.lineTo(x + 28, 590); });
    elip(c, x, 548, 62, 92, .25);
    dedos3(c, x + 44, 60);
  }
  function trex(c){
    forma(c, function(k){                          // cola
      k.moveTo(400, 365); k.quadraticCurveTo(250, 410, 165, 560); k.quadraticCurveTo(300, 545, 430, 540);
    });
    patonaRex(c, 568);
    elip(c, 632, 335, 72, 95, -.3);                // cuello
    elip(c, 500, 440, 172, 125, -.35);             // cuerpo
    elip(c, 520, 475, 95, 80, -.35);               // panza
    patonaRex(c, 445);
    elip(c, 655, 428, 46, 15, .3);                 // bracito
    elip(c, 690, 250, 122, 86, -.05);              // cabeza
    trazo(c, function(k){ k.moveTo(628, 285); k.quadraticCurveTo(720, 318, 806, 268); });
    [[672, 302], [706, 307], [740, 303], [772, 292]].forEach(function(p){ tri(c, [p[0] - 9, p[1]], [p[0] + 9, p[1] - 2], [p[0] + 1, p[1] + 20]); });
    ojo(c, 700, 212, 17);
    punto(c, 782, 228, 5);
    [[470, 318], [420, 340], [372, 368]].forEach(function(p){ tri(c, [p[0] - 20, p[1] + 12], [p[0] - 4, p[1] - 30], [p[0] + 20, p[1] - 2]); });  // picos
  }
  function triceratops(c){
    forma(c, function(k){                          // cola
      k.moveTo(300, 390); k.quadraticCurveTo(200, 415, 165, 525); k.quadraticCurveTo(245, 500, 325, 490);
    });
    pata(c, 405, 490, 34); dedos3(c, 405, 34);
    pata(c, 590, 490, 34); dedos3(c, 590, 34);
    elip(c, 480, 440, 210, 125);                   // cuerpo
    pata(c, 340, 470, 36); dedos3(c, 340, 36);
    pata(c, 645, 470, 36); dedos3(c, 645, 36);
    ondas(c, 690, 335, 112, 150, 9, 0);            // gorguera
    circ(c, 690, 335, 78);
    tri(c, [728, 350], [752, 215], [778, 352]);    // cuernos
    tri(c, [782, 360], [832, 240], [822, 372]);
    tri(c, [842, 392], [892, 325], [876, 408]);
    elip(c, 775, 405, 108, 76, .25);               // cabeza
    ojo(c, 760, 388, 15);
    punto(c, 856, 418, 5);
    trazo(c, function(k){ k.moveTo(800, 458); k.quadraticCurveTo(845, 462, 874, 440); });
    [[420, 400, 22], [500, 370, 18], [470, 455, 16], [560, 440, 20], [380, 470, 15]].forEach(function(m){ circ(c, m[0], m[1], m[2]); });
  }
  function cuelloLargo(c){
    forma(c, function(k){                          // cola
      k.moveTo(330, 395); k.quadraticCurveTo(215, 420, 165, 560); k.quadraticCurveTo(260, 520, 350, 510);
    });
    pata(c, 420, 480, 36); dedos3(c, 420, 36);
    pata(c, 585, 480, 36); dedos3(c, 585, 36);
    forma(c, function(k){                          // cuello
      k.moveTo(560, 400); k.quadraticCurveTo(700, 340, 742, 150);
      k.lineTo(806, 165); k.quadraticCurveTo(800, 390, 640, 520);
    });
    elip(c, 480, 440, 195, 118);                   // cuerpo
    pata(c, 360, 465, 38); dedos3(c, 360, 38);
    pata(c, 640, 465, 38); dedos3(c, 640, 38);
    elip(c, 792, 138, 78, 50, .15);                // cabeza
    ojo(c, 800, 124, 12);
    punto(c, 852, 132, 4);
    trazo(c, function(k){ k.moveTo(800, 166); k.quadraticCurveTo(835, 172, 858, 154); });
    [[430, 395, 22], [505, 375, 17], [480, 450, 19], [560, 430, 15], [390, 455, 14], [735, 260, 13], [705, 340, 15]].forEach(function(m){ circ(c, m[0], m[1], m[2]); });
  }
  /* ---------- Segunda tanda ---------- */
  function cerdito(c){
    sentado(c, { panza: 98, cola: function(k){ circ(k, 655, 600, 30); circ(k, 655, 600, 13); } });
    tri(c, [390, 218], [398, 100], [480, 138]);
    tri(c, [610, 218], [602, 100], [520, 138]);
    circ(c, HX, HY, HR);
    ojo(c, 452, 222, 17); ojo(c, 548, 222, 17);
    elip(c, 500, 285, 60, 43);                     // trompa
    elip(c, 480, 285, 9, 14); elip(c, 520, 285, 9, 14);
    trazo(c, function(k){ k.moveTo(470, 342); k.quadraticCurveTo(500, 362, 530, 342); });
    circ(c, 408, 290, 20); circ(c, 592, 290, 20);  // cachetes
  }
  function zorro(c){
    sentado(c, { cola: function(k){
      colaGruesa(k);
      trazo(k, function(q){ q.moveTo(752, 517); q.lineTo(802, 506); });
    } });
    tri(c, [380, 228], [362, 58], [486, 136]);
    tri(c, [620, 228], [638, 58], [514, 136]);
    tri(c, [400, 185], [390, 100], [452, 140]);
    tri(c, [600, 185], [610, 100], [548, 140]);
    tri(c, [384, 262], [326, 300], [398, 326]);    // mechones
    tri(c, [616, 262], [674, 300], [602, 326]);
    circ(c, HX, HY, HR);
    dentro(c, cabezaPath, function(){               // antifaz blanco
      forma(c, function(k){ k.moveTo(370, 262); k.quadraticCurveTo(450, 250, 500, 300); k.quadraticCurveTo(550, 250, 630, 262); k.lineTo(630, 400); k.lineTo(370, 400); });
    });
    cara(c, HX, HY + 8, S);
  }
  function mono(c){
    sentado(c, { cola: function(k){
      forma(k, function(q){
        q.moveTo(570, 650); q.bezierCurveTo(760, 700, 850, 520, 770, 440);
        q.bezierCurveTo(720, 395, 660, 450, 705, 492); q.lineTo(722, 474);
        q.bezierCurveTo(705, 452, 740, 440, 756, 462); q.bezierCurveTo(805, 525, 730, 640, 570, 622);
      });
    } });
    circ(c, HX - 128, HY, 40); circ(c, HX - 128, HY, 21);
    circ(c, HX + 128, HY, 40); circ(c, HX + 128, HY, 21);
    circ(c, HX, HY, HR);
    elip(c, 500, 268, 102, 98);                    // carita
    cara(c, HX, HY + 12, .6);
  }
  function pinguino(c){
    elip(c, 438, 702, 58, 22); elip(c, 562, 702, 58, 22);
    elip(c, 500, 430, 172, 262);
    elip(c, 500, 505, 114, 178);
    elip(c, 322, 455, 44, 150, .22);
    elip(c, 678, 455, 44, 150, -.22);
    ojo(c, 452, 268, 20); ojo(c, 548, 268, 20);
    tri(c, [468, 310], [532, 310], [500, 362]);
    circ(c, 404, 318, 18); circ(c, 596, 318, 18);
  }
  function mariposa(c){
    elip(c, 345, 295, 160, 122, .45); elip(c, 655, 295, 160, 122, -.45);   // alas de arriba
    elip(c, 392, 492, 108, 98, -.4); elip(c, 608, 492, 108, 98, .4);       // alas de abajo
    circ(c, 325, 290, 52); circ(c, 675, 290, 52);
    circ(c, 325, 290, 24); circ(c, 675, 290, 24);
    circ(c, 246, 246, 22); circ(c, 754, 246, 22);
    circ(c, 420, 345, 20); circ(c, 580, 345, 20);
    circ(c, 388, 495, 44); circ(c, 612, 495, 44);
    circ(c, 388, 495, 18); circ(c, 612, 495, 18);
    trazo(c, function(k){ k.moveTo(488, 175); k.quadraticCurveTo(470, 130, 440, 120); });
    trazo(c, function(k){ k.moveTo(512, 175); k.quadraticCurveTo(530, 130, 560, 120); });
    circ(c, 436, 118, 11); circ(c, 564, 118, 11);
    elip(c, 500, 395, 30, 160);                    // cuerpo
    [330, 390, 450, 505].forEach(function(y){ trazo(c, function(k){ k.moveTo(473, y); k.lineTo(527, y); }); });
    circ(c, 500, 208, 40);
    ojo(c, 486, 202, 8); ojo(c, 514, 202, 8);
    trazo(c, function(k){ k.moveTo(486, 224); k.quadraticCurveTo(500, 234, 514, 224); });
  }
  function elefante(c){
    forma(c, function(k){ k.moveTo(285, 395); k.quadraticCurveTo(228, 425, 222, 520); k.lineTo(244, 520); k.quadraticCurveTo(250, 445, 300, 425); });
    elip(c, 233, 536, 15, 24);
    pata(c, 400, 480, 42); dedos3(c, 400, 42);
    pata(c, 585, 480, 42); dedos3(c, 585, 42);
    elip(c, 470, 400, 215, 150);                   // cuerpo
    pata(c, 330, 470, 45); dedos3(c, 330, 45);
    pata(c, 640, 470, 45); dedos3(c, 640, 45);
    forma(c, function(k){                          // trompa
      k.moveTo(780, 290); k.bezierCurveTo(885, 325, 900, 480, 868, 610);
      k.lineTo(815, 604); k.bezierCurveTo(838, 485, 822, 425, 755, 415);
    });
    [[836, 470, 884, 474], [832, 520, 880, 528], [824, 566, 874, 576]].forEach(function(p){ trazo(c, function(k){ k.moveTo(p[0], p[1]); k.lineTo(p[2], p[3]); }); });
    circ(c, 720, 330, 122);                        // cabeza
    forma(c, function(k){ k.moveTo(768, 400); k.quadraticCurveTo(795, 455, 852, 448); k.quadraticCurveTo(812, 430, 796, 392); });   // colmillo
    elip(c, 645, 335, 78, 120, .1);                // oreja
    elip(c, 645, 335, 45, 82, .1);
    ojo(c, 768, 298, 14);
    trazo(c, function(k){ k.moveTo(742, 262); k.quadraticCurveTo(768, 248, 792, 264); });
  }
  function jirafa(c){
    forma(c, function(k){ k.moveTo(300, 445); k.quadraticCurveTo(252, 478, 255, 560); k.lineTo(273, 560); k.quadraticCurveTo(272, 492, 310, 468); });
    elip(c, 264, 576, 14, 23);
    pata(c, 385, 500, 22); casco(c, 385, 22);
    pata(c, 525, 500, 22); casco(c, 525, 22);
    forma(c, function(k){ k.moveTo(535, 445); k.lineTo(650, 168); k.lineTo(722, 192); k.lineTo(605, 525); });   // cuello
    elip(c, 450, 470, 162, 92);                    // cuerpo
    pata(c, 340, 495, 24); casco(c, 340, 24);
    pata(c, 565, 495, 24); casco(c, 565, 24);
    elip(c, 690, 104, 8, 27); circ(c, 690, 76, 12);
    elip(c, 726, 108, 8, 27, .12); circ(c, 730, 80, 12);
    elip(c, 648, 138, 28, 13, -.5);
    elip(c, 722, 162, 78, 46, .2);                 // cabeza
    ojo(c, 735, 150, 12);
    punto(c, 782, 166, 4);
    trazo(c, function(k){ k.moveTo(740, 190); k.quadraticCurveTo(768, 200, 790, 186); });
    [[385, 448, 24], [450, 505, 20], [495, 440, 22], [545, 488, 16], [338, 478, 14], [598, 402, 18], [630, 322, 16], [662, 244, 14]]
      .forEach(function(m){ circ(c, m[0], m[1], m[2]); });
  }
  function conchaPath(k){ k.moveTo(255, 565); k.quadraticCurveTo(262, 290, 480, 290); k.quadraticCurveTo(698, 290, 705, 565); k.closePath(); }
  function tortuga(c){
    tri(c, [270, 535], [185, 565], [272, 575]);    // colita
    elip(c, 715, 505, 70, 32, -.35);               // cuello
    pata(c, 410, 560, 34); dedos3(c, 410, 34);
    pata(c, 545, 560, 34); dedos3(c, 545, 34);
    elip(c, 480, 572, 228, 30);                    // panza
    forma(c, conchaPath);
    dentro(c, conchaPath, function(){
      trazo(c, function(k){ k.moveTo(240, 522); k.lineTo(720, 522); });
      [-90, -150, -30, 155, 25, 90].forEach(function(g){
        var a = g * Math.PI / 180;
        trazo(c, function(k){ k.moveTo(480 + 62 * Math.cos(a), 410 + 62 * Math.sin(a)); k.lineTo(480 + 420 * Math.cos(a), 410 + 420 * Math.sin(a)); });
      });
    });
    trazo(c, conchaPath);
    circ(c, 480, 410, 62);
    pata(c, 345, 570, 36); dedos3(c, 345, 36);
    pata(c, 610, 570, 36); dedos3(c, 610, 36);
    elip(c, 775, 462, 72, 54);                     // cabeza
    ojo(c, 795, 446, 13);
    trazo(c, function(k){ k.moveTo(785, 488); k.quadraticCurveTo(815, 498, 838, 478); });
  }
  /* ---------- Tercera tanda ---------- */
  function estrella(c, x, y, R, r){
    forma(c, function(k){
      for (var i = 0; i < 10; i++){
        var a = i / 10 * TAU - Math.PI / 2, q = i % 2 ? r : R;
        if (i === 0) k.moveTo(x + q * Math.cos(a), y + q * Math.sin(a)); else k.lineTo(x + q * Math.cos(a), y + q * Math.sin(a));
      }
    });
  }
  function sonrisa(c, x, y, w){ trazo(c, function(k){ k.moveTo(x - w, y); k.quadraticCurveTo(x, y + w * .65, x + w, y); }); }
  function alga(c, x, y){ elip(c, x, y - 72, 17, 84, .14); elip(c, x + 30, y - 52, 15, 62, -.28); }
  function escenaMar(c){
    forma(c, function(k){                          // arena
      k.moveTo(-20, 662); k.quadraticCurveTo(250, 628, 500, 652); k.quadraticCurveTo(780, 676, 1020, 642);
      k.lineTo(1020, 780); k.lineTo(-20, 780);
    });
    alga(c, 62, 668); alga(c, 912, 664);
    [[888, 112, 26], [932, 182, 16], [858, 196, 12], [104, 128, 20], [148, 76, 12], [70, 210, 14]].forEach(function(m){ circ(c, m[0], m[1], m[2]); });
    estrella(c, 205, 706, 34, 15);
    estrella(c, 790, 712, 26, 12);
  }
  function vaca(c){
    sentado(c, { panza: 92, cola: colaLeon, cuerpo: function(k){
      elip(k, 372, 448, 44, 56, .3); elip(k, 640, 520, 40, 60, -.2); elip(k, 590, 392, 30, 24);
    } });
    tri(c, [432, 150], [408, 62], [474, 128]);     // cuernos
    tri(c, [568, 150], [592, 62], [526, 128]);
    elip(c, 352, 218, 58, 28, -.35); elip(c, 648, 218, 58, 28, .35);   // orejas
    circ(c, HX, HY, HR);
    dentro(c, cabezaPath, function(){ elip(c, 420, 175, 62, 70, .3); });   // mancha
    trazo(c, cabezaPath);
    ojo(c, 450, 232, 17); ojo(c, 550, 232, 17);
    elip(c, 500, 322, 92, 58);                     // hocico
    elip(c, 468, 318, 10, 15); elip(c, 532, 318, 10, 15);
    sonrisa(c, 500, 348, 26);
  }
  function koala(c){
    sentado(c, { panza: 96 });
    ondas(c, HX - 138, HY - 62, 66, 86, 9, 0); circ(c, HX - 138, HY - 62, 36);
    ondas(c, HX + 138, HY - 62, 66, 86, 9, 0); circ(c, HX + 138, HY - 62, 36);
    circ(c, HX, HY, HR);
    ojo(c, 446, 232, 15); ojo(c, 554, 232, 15);
    elip(c, 500, 276, 31, 46);                     // narizota
    sonrisa(c, 500, 338, 24);
    circ(c, 418, 300, 18); circ(c, 582, 300, 18);
  }
  function panda(c){
    sentado(c, { panza: 100, cola: function(k){ circ(k, 645, 610, 28); } });
    circ(c, HX - 98, HY - 100, 50); circ(c, HX + 98, HY - 100, 50);
    circ(c, HX, HY, HR);
    elip(c, 446, 240, 36, 46, .4); elip(c, 554, 240, 36, 46, -.4);   // antifaz
    ojo(c, 450, 238, 13); ojo(c, 550, 238, 13);
    elip(c, 500, 294, 20, 13);
    trazo(c, function(k){ k.moveTo(500, 307); k.lineTo(500, 322); });
    sonrisa(c, 500, 324, 24);
    elip(c, 372, 470, 34, 74, .35); elip(c, 628, 470, 34, 74, -.35);  // bracitos
  }
  function raton(c){
    sentado(c, { cola: function(k){
      forma(k, function(q){
        q.moveTo(590, 640); q.bezierCurveTo(790, 690, 880, 560, 810, 452);
        q.lineTo(788, 466); q.bezierCurveTo(842, 556, 770, 650, 590, 668);
      });
    } });
    circ(c, HX - 122, HY - 92, 78); circ(c, HX - 122, HY - 92, 48);
    circ(c, HX + 122, HY - 92, 78); circ(c, HX + 122, HY - 92, 48);
    circ(c, HX, HY, HR);
    cara(c, HX, HY + 5, S); bigotes(c, HX, HY + 5, S);
  }
  function rana(c){
    c.save(); c.translate(500, 716); c.scale(.88, .88); c.translate(-500, -716);
    elip(c, 318, 612, 104, 52, -.35); elip(c, 682, 612, 104, 52, .35);   // ancas
    elip(c, 292, 694, 82, 22); elip(c, 708, 694, 82, 22);
    elip(c, 500, 510, 196, 165);                   // cuerpo
    elip(c, 500, 545, 124, 120);                   // panza
    elip(c, 440, 630, 30, 74); elip(c, 560, 630, 30, 74);
    elip(c, 436, 700, 48, 18); elip(c, 564, 700, 48, 18);
    elip(c, 500, 305, 196, 128);                   // cabeza
    circ(c, 398, 205, 64); circ(c, 602, 205, 64);  // ojotes
    circ(c, 398, 205, 36); circ(c, 602, 205, 36);
    punto(c, 402, 205, 17); punto(c, 606, 205, 17);
    punto(c, 482, 292, 5); punto(c, 518, 292, 5);
    trazo(c, function(k){ k.moveTo(372, 332); k.quadraticCurveTo(500, 412, 628, 332); });
    circ(c, 352, 352, 19); circ(c, 648, 352, 19);
    [[372, 470, 20], [628, 470, 20], [352, 540, 15], [648, 540, 15]].forEach(function(m){ circ(c, m[0], m[1], m[2]); });
    c.restore();
  }
  function oveja(c){
    elip(c, 392, 694, 56, 24); elip(c, 608, 694, 56, 24);
    ondas(c, 500, 510, 170, 212, 14, 0);           // lana del cuerpo
    elip(c, 452, 640, 30, 62); elip(c, 548, 640, 30, 62);
    ondas(c, HX, HY - 30, 126, 160, 11, 0);        // lana de la cabeza
    elip(c, HX - 118, HY + 12, 54, 25, -.45); elip(c, HX + 118, HY + 12, 54, 25, .45);   // orejas
    elip(c, HX, HY + 28, 98, 112);                 // carita
    ondas(c, HX, HY - 74, 66, 88, 7, 0);           // copete
    ojo(c, 462, 262, 14); ojo(c, 538, 262, 14);
    trazo(c, function(k){ k.moveTo(484, 314); k.lineTo(500, 328); k.lineTo(516, 314); });
    trazo(c, function(k){ k.moveTo(500, 328); k.lineTo(500, 344); });
    sonrisa(c, 500, 346, 22);
  }
  function gatiunicornio(c){
    sentado(c, { cola: colaGruesa });
    estrella(c, 500, 468, 37, 16);
    tri(c, [466, 150], [500, 8], [534, 150]);      // cuerno
    trazo(c, function(k){ k.moveTo(489, 60); k.lineTo(513, 50); });
    trazo(c, function(k){ k.moveTo(480, 100); k.lineTo(521, 86); });
    tri(c, [386, 218], [378, 78], [480, 140]);
    tri(c, [614, 218], [622, 78], [520, 140]);
    tri(c, [404, 180], [400, 112], [450, 142]);
    tri(c, [596, 180], [600, 112], [550, 142]);
    circ(c, 352, 262, 30); circ(c, 346, 318, 28); circ(c, 366, 368, 25);   // melena
    circ(c, HX, HY, HR);
    circ(c, 470, 142, 26); circ(c, 512, 136, 28);  // copete
    cara(c, HX, HY + 5, S); bigotes(c, HX, HY + 5, S);
  }
  function unicornio(c){
    tri(c, [752, 196], [816, 58], [794, 208]);     // cuerno
    caballo(c);
    trazo(c, function(k){ k.moveTo(792, 98); k.lineTo(810, 106); });
    trazo(c, function(k){ k.moveTo(780, 128); k.lineTo(804, 140); });
    estrella(c, 470, 430, 46, 20);
    estrella(c, 578, 452, 24, 11);
  }
  function cocodrilo(c){
    forma(c, function(k){                          // cola
      k.moveTo(330, 470); k.quadraticCurveTo(190, 462, 105, 572); k.quadraticCurveTo(240, 592, 350, 572);
    });
    [330, 385, 440, 495, 550, 605].forEach(function(x){   // picos del lomo
      var y = 520 - 88 * Math.sqrt(1 - Math.pow((x - 470) / 215, 2));
      tri(c, [x - 24, y + 26], [x, y - 32], [x + 24, y + 26]);
    });
    pata(c, 400, 560, 30); dedos3(c, 400, 30);
    pata(c, 585, 560, 30); dedos3(c, 585, 30);
    elip(c, 470, 520, 215, 88);                    // cuerpo
    dentro(c, function(k){ k.ellipse(470, 520, 215, 88, 0, 0, TAU); }, function(){
      trazo(c, function(k){ k.moveTo(250, 548); k.quadraticCurveTo(470, 590, 690, 548); });
    });
    pata(c, 335, 570, 32); dedos3(c, 335, 32);
    pata(c, 640, 570, 32); dedos3(c, 640, 32);
    circ(c, 712, 418, 40);                         // ojo saltón
    elip(c, 712, 480, 96, 70);                     // cabeza
    elip(c, 822, 502, 124, 46);                    // hocico
    circ(c, 922, 470, 15);
    ojo(c, 716, 420, 15);
    trazo(c, function(k){ k.moveTo(672, 512); k.quadraticCurveTo(810, 540, 938, 506); });
    [[742, 524], [788, 529], [834, 528], [880, 521]].forEach(function(p){ tri(c, [p[0] - 9, p[1]], [p[0] + 9, p[1]], [p[0], p[1] + 20]); });
    [[420, 500, 17], [500, 478, 14], [540, 520, 16], [360, 520, 13]].forEach(function(m){ circ(c, m[0], m[1], m[2]); });
  }
  function pez(c){
    forma(c, function(k){ k.moveTo(310, 370); k.lineTo(150, 235); k.quadraticCurveTo(205, 370, 150, 505); });   // cola
    forma(c, function(k){ k.moveTo(400, 250); k.quadraticCurveTo(470, 105, 630, 215); });                         // aleta de arriba
    forma(c, function(k){ k.moveTo(440, 510); k.quadraticCurveTo(480, 610, 580, 525); });                         // aleta de abajo
    var cuerpo = function(k){ k.ellipse(520, 370, 245, 165, 0, 0, TAU); };
    forma(c, cuerpo);
    dentro(c, cuerpo, function(){
      trazo(c, function(k){ k.moveTo(632, 200); k.quadraticCurveTo(585, 370, 632, 540); });
      [[330, 370], [400, 300], [400, 440], [470, 370], [470, 240], [470, 500], [540, 300], [540, 440]].forEach(function(p){
        trazo(c, function(k){ k.arc(p[0], p[1], 36, -Math.PI / 2, Math.PI / 2); });
      });
    });
    trazo(c, cuerpo);
    ojo(c, 678, 320, 27);
    trazo(c, function(k){ k.moveTo(748, 412); k.quadraticCurveTo(722, 432, 700, 410); });
    circ(c, 812, 300, 13); circ(c, 838, 248, 18);  // burbujas
  }
  function ballena(c){
    forma(c, function(k){ k.moveTo(300, 330); k.quadraticCurveTo(200, 335, 150, 340); k.lineTo(150, 400); k.quadraticCurveTo(220, 420, 300, 500); });
    elip(c, 132, 300, 84, 36, -.95); elip(c, 112, 420, 84, 36, .55);   // aleta de la cola
    var cuerpo = function(k){ k.ellipse(520, 430, 290, 172, 0, 0, TAU); };
    forma(c, cuerpo);
    dentro(c, cuerpo, function(){
      forma(c, function(k){ k.moveTo(220, 500); k.quadraticCurveTo(520, 560, 830, 470); k.lineTo(830, 640); k.lineTo(220, 640); });   // panza
      [330, 410, 490, 570, 650].forEach(function(x){ trazo(c, function(k){ k.moveTo(x, 535); k.lineTo(x - 14, 610); }); });
    });
    trazo(c, cuerpo);
    elip(c, 470, 590, 86, 34, .5);                 // aleta
    ojo(c, 700, 410, 17);
    trazo(c, function(k){ k.moveTo(668, 478); k.quadraticCurveTo(745, 506, 800, 462); });
    trazo(c, function(k){ k.moveTo(560, 258); k.quadraticCurveTo(552, 190, 500, 162); });   // chorro
    trazo(c, function(k){ k.moveTo(560, 258); k.quadraticCurveTo(568, 190, 620, 162); });
    circ(c, 486, 148, 15); circ(c, 634, 148, 15); circ(c, 560, 128, 18);
  }
  function pulpo(c){
    [-62, -37, -12, 12, 37, 62].forEach(function(g){ // tentáculos
      var a = g * Math.PI / 180, x = 500 + Math.sin(a) * 215, y = 400 + Math.cos(a) * 185;
      elip(c, x, y, 34, 132, -a);
      for (var i = -1; i <= 1; i++) circ(c, x + Math.sin(a) * i * 62, y + Math.cos(a) * i * 62, 11);
    });
    elip(c, 500, 285, 178, 168);                   // cabeza
    ojo(c, 446, 290, 26); ojo(c, 554, 290, 26);
    sonrisa(c, 500, 350, 30);
    circ(c, 388, 348, 20); circ(c, 612, 348, 20);
    circ(c, 440, 180, 18); circ(c, 520, 160, 14); circ(c, 580, 200, 12);
  }
  function catarina(c){
    [[-1, 330, -150], [-1, 430, -175], [-1, 530, -150], [1, 330, 150], [1, 430, 175], [1, 530, 150]].forEach(function(p){   // patitas
      trazo(c, function(k){ k.moveTo(500 + p[0] * 150, p[1]); k.lineTo(500 + p[2] * 1.6, p[1] + (p[1] - 430) * .35); });
    });
    trazo(c, function(k){ k.moveTo(470, 140); k.quadraticCurveTo(455, 85, 415, 72); });
    trazo(c, function(k){ k.moveTo(530, 140); k.quadraticCurveTo(545, 85, 585, 72); });
    circ(c, 410, 70, 13); circ(c, 590, 70, 13);
    elip(c, 500, 205, 100, 78);                    // cabeza
    var cuerpo = function(k){ k.arc(500, 430, 205, 0, TAU); };
    forma(c, cuerpo);
    trazo(c, function(k){ k.moveTo(500, 225); k.lineTo(500, 635); });
    [[410, 330, 36], [590, 330, 36], [372, 452, 40], [628, 452, 40], [430, 560, 31], [570, 560, 31]].forEach(function(m){ circ(c, m[0], m[1], m[2]); });
    ojo(c, 462, 185, 15); ojo(c, 538, 185, 15);
    sonrisa(c, 500, 208, 20);
  }
  function abeja(c){
    elip(c, 420, 235, 74, 118, -.45); elip(c, 548, 225, 74, 118, .3);   // alas
    tri(c, [322, 395], [240, 430], [322, 465]);    // aguijón
    [[430, 560, 420, 612], [500, 568, 500, 620], [570, 560, 580, 612]].forEach(function(p){ trazo(c, function(k){ k.moveTo(p[0], p[1]); k.lineTo(p[2], p[3]); }); });
    var cuerpo = function(k){ k.ellipse(500, 430, 195, 142, 0, 0, TAU); };
    forma(c, cuerpo);
    dentro(c, cuerpo, function(){
      [372, 492].forEach(function(x){
        forma(c, function(k){ k.moveTo(x, 270); k.quadraticCurveTo(x - 22, 430, x, 590); k.lineTo(x + 58, 590); k.quadraticCurveTo(x + 36, 430, x + 58, 270); });
      });
    });
    trazo(c, cuerpo);
    trazo(c, function(k){ k.moveTo(690, 318); k.quadraticCurveTo(696, 255, 738, 238); });
    trazo(c, function(k){ k.moveTo(728, 326); k.quadraticCurveTo(750, 272, 796, 266); });
    circ(c, 745, 234, 13); circ(c, 804, 264, 13);
    circ(c, 698, 415, 104);                        // cabeza
    ojo(c, 690, 392, 17); ojo(c, 752, 392, 17);
    sonrisa(c, 722, 440, 26);
    circ(c, 652, 446, 16); circ(c, 782, 440, 14);
  }
  function caracol(c){
    forma(c, function(k){                          // cuerpo
      k.moveTo(170, 652); k.quadraticCurveTo(180, 596, 290, 596); k.lineTo(640, 596);
      k.quadraticCurveTo(700, 590, 702, 480); k.quadraticCurveTo(704, 392, 768, 392);
      k.quadraticCurveTo(840, 392, 840, 490); k.quadraticCurveTo(840, 652, 700, 652);
    });
    trazo(c, function(k){ k.moveTo(742, 398); k.lineTo(726, 318); });
    trazo(c, function(k){ k.moveTo(796, 398); k.lineTo(818, 322); });
    ojo(c, 722, 296, 24); ojo(c, 824, 300, 24);
    circ(c, 440, 420, 198);                        // concha
    circ(c, 458, 438, 138); circ(c, 474, 454, 82); circ(c, 486, 466, 32);
    sonrisa(c, 790, 478, 24);
    circ(c, 742, 500, 14);
  }

  /* ---------- Objetos: casa, vehículos y cosas ricas ---------- */
  function rect(c, x, y, w, h){ forma(c, function(k){ k.rect(x, y, w, h); }); }
  function redondo(c, x, y, w, h, r){
    forma(c, function(k){ k.moveTo(x + r, y); k.arcTo(x + w, y, x + w, y + h, r); k.arcTo(x + w, y + h, x, y + h, r); k.arcTo(x, y + h, x, y, r); k.arcTo(x, y, x + w, y, r); });
  }
  function arco(c, x, y, w, alto){   // puerta o ventana con la parte de arriba redonda
    forma(c, function(k){ k.moveTo(x - w, y + alto); k.lineTo(x - w, y); k.arc(x, y, w, Math.PI, 0); k.lineTo(x + w, y + alto); });
  }
  function casa(c){
    redondo(c, 600, 150, 56, 130, 6);                                         // chimenea
    circ(c, 612, 112, 22); circ(c, 586, 78, 26); circ(c, 552, 44, 28);        // humo
    forma(c, function(k){ k.moveTo(240, 340); k.lineTo(500, 140); k.lineTo(760, 340); });   // techo
    rect(c, 290, 340, 420, 300);                                              // paredes
    arco(c, 500, 520, 55, 120); circ(c, 535, 585, 8);                         // puerta
    [[325, 380], [583, 380]].forEach(function(p){                             // ventanas
      redondo(c, p[0], p[1], 92, 84, 8);
      trazo(c, function(k){ k.moveTo(p[0] + 46, p[1]); k.lineTo(p[0] + 46, p[1] + 84); k.moveTo(p[0], p[1] + 42); k.lineTo(p[0] + 92, p[1] + 42); });
    });
    circ(c, 500, 265, 38);                                                    // ventana redonda
    circ(c, 268, 612, 50); circ(c, 732, 612, 50);                             // arbustos
  }
  function carro(c){
    forma(c, function(k){                                                     // carrocería
      k.moveTo(170, 560); k.lineTo(170, 470); k.quadraticCurveTo(172, 430, 230, 420);
      k.lineTo(330, 410); k.quadraticCurveTo(370, 300, 440, 292); k.lineTo(610, 292); k.quadraticCurveTo(670, 298, 720, 410);
      k.lineTo(800, 420); k.quadraticCurveTo(840, 428, 840, 470); k.lineTo(840, 560);
    });
    forma(c, function(k){ k.moveTo(372, 408); k.quadraticCurveTo(400, 322, 450, 318); k.lineTo(515, 318); k.lineTo(515, 408); });   // ventana de atrás
    forma(c, function(k){ k.moveTo(540, 408); k.lineTo(540, 318); k.lineTo(600, 318); k.quadraticCurveTo(645, 322, 686, 408); });   // ventana de adelante
    trazo(c, function(k){ k.moveTo(528, 420); k.lineTo(528, 545); });          // puerta
    redondo(c, 560, 440, 44, 14, 6);                                          // manija
    elip(c, 818, 462, 16, 22);                                                // faro
    redondo(c, 172, 452, 22, 36, 6);                                          // calavera
    [[310, 560], [700, 560]].forEach(function(p){ circ(c, p[0], p[1], 72); circ(c, p[0], p[1], 30); });   // llantas
  }
  function autobus(c){
    redondo(c, 150, 250, 700, 330, 40);                                       // cuerpo
    [190, 320, 450, 580].forEach(function(x){ redondo(c, x, 290, 105, 100, 14); });   // ventanas
    redondo(c, 712, 290, 100, 250, 12);                                       // puerta
    trazo(c, function(k){ k.moveTo(762, 290); k.lineTo(762, 540); });
    trazo(c, function(k){ k.moveTo(150, 452); k.lineTo(712, 452); k.moveTo(150, 486); k.lineTo(712, 486); });   // franja
    circ(c, 828, 520, 15);                                                    // faro
    [[300, 585], [680, 585]].forEach(function(p){ circ(c, p[0], p[1], 64); circ(c, p[0], p[1], 26); });
  }
  function avion(c){
    forma(c, function(k){ k.moveTo(470, 340); k.lineTo(400, 222); k.lineTo(456, 222); k.lineTo(562, 340); });   // ala de atrás
    forma(c, function(k){ k.moveTo(250, 342); k.lineTo(178, 192); k.lineTo(252, 192); k.lineTo(342, 330); });   // cola
    forma(c, function(k){ k.moveTo(200, 360); k.quadraticCurveTo(200, 300, 300, 300); k.lineTo(700, 300); k.quadraticCurveTo(862, 306, 872, 370);
      k.quadraticCurveTo(862, 432, 700, 440); k.lineTo(300, 440); k.quadraticCurveTo(200, 440, 200, 400); });   // cuerpo
    forma(c, function(k){ k.moveTo(760, 328); k.quadraticCurveTo(822, 334, 846, 364); k.lineTo(760, 364); });   // cabina
    [330, 400, 470, 540, 610].forEach(function(x){ circ(c, x, 362, 20); });  // ventanitas
    forma(c, function(k){ k.moveTo(440, 402); k.lineTo(350, 562); k.lineTo(432, 562); k.lineTo(572, 402); });   // ala de adelante
    elip(c, 452, 476, 42, 20, -1.05);                                         // turbina
  }
  function barco(c){
    rect(c, 494, 110, 14, 360);                                               // mástil
    forma(c, function(k){ k.moveTo(508, 112); k.lineTo(592, 136); k.lineTo(508, 160); });   // banderita
    forma(c, function(k){ k.moveTo(522, 172); k.quadraticCurveTo(702, 292, 742, 440); k.lineTo(522, 440); });   // vela grande
    forma(c, function(k){ k.moveTo(480, 212); k.quadraticCurveTo(380, 322, 332, 440); k.lineTo(480, 440); });   // vela chica
    forma(c, function(k){ k.moveTo(222, 456); k.lineTo(780, 456); k.lineTo(700, 590); k.lineTo(302, 590); });   // casco
    trazo(c, function(k){ k.moveTo(252, 502); k.lineTo(752, 502); });
    [384, 500, 616].forEach(function(x){ circ(c, x, 545, 22); });            // ventanitas
    forma(c, function(k){ k.moveTo(170, 604); k.quadraticCurveTo(255, 572, 340, 604); k.quadraticCurveTo(420, 636, 500, 604);
      k.quadraticCurveTo(580, 572, 660, 604); k.quadraticCurveTo(745, 636, 830, 604); k.lineTo(830, 650); k.lineTo(170, 650); });   // ola
  }
  function tren(c){
    circ(c, 300, 168, 30); circ(c, 262, 128, 24); circ(c, 230, 94, 18);      // humo
    forma(c, function(k){ k.moveTo(292, 332); k.lineTo(302, 234); k.lineTo(358, 234); k.lineTo(368, 332); });   // chimenea
    redondo(c, 280, 212, 100, 28, 8);
    redondo(c, 200, 330, 380, 200, 30);                                       // caldera
    redondo(c, 540, 226, 260, 40, 12);                                        // techo
    redondo(c, 560, 262, 220, 268, 16);                                       // cabina
    redondo(c, 600, 296, 140, 106, 14);                                       // ventana
    circ(c, 230, 400, 26);                                                    // faro
    forma(c, function(k){ k.moveTo(202, 500); k.lineTo(128, 592); k.lineTo(202, 592); });   // trompa
    trazo(c, function(k){ k.moveTo(90, 652); k.lineTo(910, 652); });          // riel
    [[300, 584, 52], [450, 584, 52], [662, 574, 70]].forEach(function(p){ circ(c, p[0], p[1], p[2]); circ(c, p[0], p[1], p[2] * .38); });
    trazo(c, function(k){ k.moveTo(300, 584); k.lineTo(662, 574); });         // biela
  }
  function cohete(c){
    forma(c, function(k){ k.moveTo(440, 548); k.quadraticCurveTo(468, 642, 500, 704); k.quadraticCurveTo(532, 642, 560, 548); });   // fuego
    forma(c, function(k){ k.moveTo(466, 552); k.quadraticCurveTo(484, 612, 500, 644); k.quadraticCurveTo(516, 612, 534, 552); });
    forma(c, function(k){ k.moveTo(424, 410); k.lineTo(318, 560); k.lineTo(330, 604); k.lineTo(432, 540); });   // aletas
    forma(c, function(k){ k.moveTo(576, 410); k.lineTo(682, 560); k.lineTo(670, 604); k.lineTo(568, 540); });
    var cuerpo = function(k){ k.moveTo(500, 88); k.bezierCurveTo(604, 168, 604, 300, 586, 560); k.lineTo(414, 560); k.bezierCurveTo(396, 300, 396, 168, 500, 88); };
    forma(c, cuerpo);
    dentro(c, cuerpo, function(){ trazo(c, function(k){ k.moveTo(380, 214); k.quadraticCurveTo(500, 246, 620, 214); }); trazo(c, function(k){ k.moveTo(380, 470); k.lineTo(620, 470); }); });
    trazo(c, cuerpo);
    circ(c, 500, 330, 54); circ(c, 500, 330, 36);                             // ventana
  }
  function castillo(c){
    [[260, 130], [740, 130]].forEach(function(p){                             // techos y banderas
      forma(c, function(k){ k.moveTo(p[0] - 78, 262); k.lineTo(p[0], p[1]); k.lineTo(p[0] + 78, 262); });
      trazo(c, function(k){ k.moveTo(p[0], p[1]); k.lineTo(p[0], p[1] - 80); });
      forma(c, function(k){ k.moveTo(p[0], p[1] - 80); k.lineTo(p[0] + 64, p[1] - 60); k.lineTo(p[0], p[1] - 40); });
    });
    rect(c, 200, 262, 120, 378); rect(c, 680, 262, 120, 378);                 // torres
    forma(c, function(k){                                                     // muro con almenas
      k.moveTo(320, 640); k.lineTo(320, 362);
      for (var i = 0; i < 6; i++){ var x = 320 + i * 60; k.lineTo(x, 330); k.lineTo(x + 30, 330); k.lineTo(x + 30, 362); k.lineTo(x + 60, 362); }
      k.lineTo(680, 640);
    });
    arco(c, 500, 520, 62, 120);                                               // puerta
    trazo(c, function(k){ k.moveTo(500, 458); k.lineTo(500, 640); });
    [[260, 340], [740, 340], [260, 462], [740, 462]].forEach(function(p){ arco(c, p[0], p[1], 18, 46); });   // ventanas
  }
  function helado(c){
    var cono = function(k){ k.moveTo(408, 400); k.lineTo(592, 400); k.lineTo(500, 694); };
    forma(c, cono);
    dentro(c, cono, function(){
      for (var i = -3; i <= 3; i++){
        trazo(c, function(k){ k.moveTo(430 + i * 46, 400); k.lineTo(560 + i * 46, 700); });
        trazo(c, function(k){ k.moveTo(570 - i * 46, 400); k.lineTo(440 - i * 46, 700); });
      }
    });
    trazo(c, cono);
    circ(c, 500, 338, 116);                                                   // bola de abajo
    circ(c, 500, 206, 92);                                                    // bola de arriba
    circ(c, 500, 102, 28);                                                    // cereza
    trazo(c, function(k){ k.moveTo(506, 76); k.quadraticCurveTo(522, 40, 556, 30); });
    [[446, 318, .5], [548, 300, -.4], [470, 392, -.2], [566, 374, .6], [460, 196, .3], [540, 228, -.5], [500, 160, 0]].forEach(function(p){ elip(c, p[0], p[1], 13, 5, p[2]); });
  }
  function pastel(c){
    elip(c, 500, 642, 322, 34);                                               // plato
    rect(c, 250, 470, 500, 166);                                              // piso de abajo
    rect(c, 330, 342, 340, 128);                                              // piso de arriba
    forma(c, function(k){ k.moveTo(330, 342); k.lineTo(670, 342); k.lineTo(670, 382); for (var x = 670; x > 330; x -= 68) k.quadraticCurveTo(x - 34, 424, x - 68, 382); });
    forma(c, function(k){ k.moveTo(250, 470); k.lineTo(750, 470); k.lineTo(750, 510); for (var x = 750; x > 250; x -= 62.5) k.quadraticCurveTo(x - 31, 552, x - 62.5, 510); });
    [420, 500, 580].forEach(function(x){
      rect(c, x - 12, 252, 24, 90);                                           // vela
      forma(c, function(k){ k.moveTo(x, 186); k.quadraticCurveTo(x + 24, 222, x, 246); k.quadraticCurveTo(x - 24, 222, x, 186); });   // flama
    });
    [[320, 590], [420, 600], [580, 600], [680, 590], [400, 440], [600, 440]].forEach(function(p){ circ(c, p[0], p[1], 14); });   // fresitas
  }
  function escenaLago(c){
    circ(c, 110, 105, 58);                                                    // sol
    for (var i = 0; i < 10; i++){
      (function(a){ trazo(c, function(k){ k.moveTo(110 + 74 * Math.cos(a), 105 + 74 * Math.sin(a)); k.lineTo(110 + 100 * Math.cos(a), 105 + 100 * Math.sin(a)); }); })(i / 10 * TAU);
    }
    forma(c, function(k){ k.moveTo(762, 150); k.quadraticCurveTo(738, 108, 790, 104); k.quadraticCurveTo(810, 58, 862, 84); k.quadraticCurveTo(918, 62, 928, 114); k.quadraticCurveTo(970, 124, 948, 150); });
    forma(c, function(k){ k.moveTo(-20, 470); k.quadraticCurveTo(250, 450, 500, 470); k.quadraticCurveTo(750, 490, 1020, 465); k.lineTo(1020, 780); k.lineTo(-20, 780); });   // agua
    [[70, 560], [150, 690], [860, 560], [880, 690]].forEach(function(p){ trazo(c, function(k){ k.moveTo(p[0] - 40, p[1]); k.quadraticCurveTo(p[0], p[1] - 22, p[0] + 40, p[1]); }); });
  }
  function escenaEspacio(c){
    circ(c, 160, 170, 72); circ(c, 140, 150, 16); circ(c, 186, 200, 11); circ(c, 178, 132, 8);   // planeta
    [[860, 120, 30, 13], [790, 290, 20, 9], [110, 430, 24, 11], [880, 470, 26, 12], [250, 640, 18, 8], [760, 650, 22, 10], [330, 80, 16, 7]].forEach(function(e){ estrella(c, e[0], e[1], e[2], e[3]); });
    [[260, 300], [700, 120], [840, 600], [180, 560], [640, 220]].forEach(function(p){ circ(c, p[0], p[1], 7); });
  }


  /* ---------- Paisajes: escenas completas con muchos espacios para colorear ---------- */
  function sol(c, x, y, r){
    circ(c, x, y, r);
    for (var i = 0; i < 10; i++){
      (function(a){ trazo(c, function(k){ k.moveTo(x + (r + 16) * Math.cos(a), y + (r + 16) * Math.sin(a)); k.lineTo(x + (r + 40) * Math.cos(a), y + (r + 40) * Math.sin(a)); }); })(i / 10 * TAU);
    }
  }
  function nube(c, x, y, s){   // centrada en x, con la base en y
    forma(c, function(k){
      k.moveTo(x - 93 * s, y); k.quadraticCurveTo(x - 117 * s, y - 42 * s, x - 65 * s, y - 46 * s);
      k.quadraticCurveTo(x - 45 * s, y - 92 * s, x + 7 * s, y - 66 * s); k.quadraticCurveTo(x + 63 * s, y - 88 * s, x + 73 * s, y - 36 * s);
      k.quadraticCurveTo(x + 115 * s, y - 26 * s, x + 93 * s, y);
    });
  }
  function pajaro(c, x, y, s){ s = s || 1; trazo(c, function(k){ k.moveTo(x - 24 * s, y); k.quadraticCurveTo(x - 12 * s, y - 15 * s, x, y); k.quadraticCurveTo(x + 12 * s, y - 15 * s, x + 24 * s, y); }); }
  function pino(c, x, y, s){   // y: base del tronco
    rect(c, x - 14 * s, y - 50 * s, 28 * s, 50 * s);
    tri(c, [x - 80 * s, y - 45 * s], [x + 80 * s, y - 45 * s], [x, y - 150 * s]);
    tri(c, [x - 64 * s, y - 112 * s], [x + 64 * s, y - 112 * s], [x, y - 205 * s]);
    tri(c, [x - 48 * s, y - 168 * s], [x + 48 * s, y - 168 * s], [x, y - 255 * s]);
  }
  function frondoso(c, x, y, s){   // árbol de copa redonda; y: base del tronco
    forma(c, function(k){ k.moveTo(x - 24 * s, y); k.lineTo(x - 15 * s, y - 150 * s); k.lineTo(x + 15 * s, y - 150 * s); k.lineTo(x + 24 * s, y); });
    circ(c, x - 66 * s, y - 175 * s, 60 * s); circ(c, x + 66 * s, y - 175 * s, 60 * s); circ(c, x, y - 235 * s, 72 * s); circ(c, x, y - 160 * s, 58 * s);
  }
  function montes(c, picos, nieve){   // picos: [izquierda, x del pico, y del pico, derecha, base]
    picos.forEach(function(m){
      tri(c, [m[0], m[4]], [m[1], m[2]], [m[3], m[4]]);
      if (!nieve) return;
      var f = .3, lx = m[1] + (m[0] - m[1]) * f, rx = m[1] + (m[3] - m[1]) * f, y = m[2] + (m[4] - m[2]) * f, w = (rx - lx) / 4;
      forma(c, function(k){ k.moveTo(m[1], m[2]); k.lineTo(rx, y); k.lineTo(rx - w, y - 18); k.lineTo(rx - 2 * w, y + 4); k.lineTo(lx + w, y - 18); k.lineTo(lx, y); });
    });
  }
  function bandas(c, camino, lineas){ dentro(c, camino, function(){ lineas.forEach(function(l){ trazo(c, l); }); }); }

  function playa(c){
    sol(c, 860, 105, 52); nube(c, 210, 150, 1); nube(c, 560, 105, .75);
    pajaro(c, 400, 210); pajaro(c, 455, 240, .8); pajaro(c, 690, 190, .9);
    forma(c, function(k){ k.moveTo(-20, 330); for (var x = -20; x < 1020; x += 80) k.quadraticCurveTo(x + 40, 316, x + 80, 330); k.lineTo(1020, 640); k.lineTo(-20, 640); });   // mar
    forma(c, function(k){ k.moveTo(585, 362); k.lineTo(705, 362); k.lineTo(684, 396); k.lineTo(606, 396); });   // velero
    tri(c, [648, 356], [648, 236], [712, 356]); tri(c, [640, 356], [640, 262], [592, 356]);
    [[90, 430], [330, 410], [820, 440], [520, 480], [190, 505], [910, 520]].forEach(function(p){
      trazo(c, function(k){ k.moveTo(p[0] - 44, p[1]); k.quadraticCurveTo(p[0] - 22, p[1] - 18, p[0], p[1]); k.quadraticCurveTo(p[0] + 22, p[1] - 18, p[0] + 44, p[1]); });
    });
    forma(c, function(k){ k.moveTo(-20, 565); k.quadraticCurveTo(260, 522, 520, 548); k.quadraticCurveTo(780, 574, 1020, 524); k.lineTo(1020, 780); k.lineTo(-20, 780); });   // arena
    forma(c, function(k){ k.moveTo(140, 705); k.quadraticCurveTo(160, 500, 245, 336); k.lineTo(276, 350); k.quadraticCurveTo(206, 512, 190, 705); });   // tronco
    [[1, -2.95], [1, -2.3], [1, -1.62], [1, -.95], [1, -.3], [.9, .4], [.9, 2.75]].forEach(function(h){
      var a = h[1]; elip(c, 262 + 88 * h[0] * Math.cos(a), 334 + 70 * h[0] * Math.sin(a), 92, 25, a);
    });
    circ(c, 246, 352, 17); circ(c, 280, 356, 17); circ(c, 262, 378, 17);   // cocos
    rect(c, 714, 440, 14, 200);                                             // sombrilla
    forma(c, function(k){ k.moveTo(592, 456); k.quadraticCurveTo(721, 316, 850, 456); k.quadraticCurveTo(807, 436, 764, 456); k.quadraticCurveTo(721, 436, 678, 456); k.quadraticCurveTo(635, 436, 592, 456); });
    trazo(c, function(k){ k.moveTo(721, 386); k.quadraticCurveTo(688, 410, 678, 456); }); trazo(c, function(k){ k.moveTo(721, 386); k.quadraticCurveTo(754, 410, 764, 456); });
    forma(c, function(k){ k.moveTo(604, 664); k.lineTo(866, 644); k.lineTo(900, 728); k.lineTo(628, 746); });   // toalla
    bandas(c, function(k){ k.moveTo(604, 664); k.lineTo(866, 644); k.lineTo(900, 728); k.lineTo(628, 746); }, [
      function(k){ k.moveTo(690, 640); k.lineTo(714, 760); }, function(k){ k.moveTo(780, 630); k.lineTo(806, 760); }]);
    rect(c, 380, 590, 52, 52); rect(c, 512, 590, 52, 52); rect(c, 440, 556, 64, 86);                         // castillo
    [380, 512].forEach(function(x){ rect(c, x, 578, 14, 14); rect(c, x + 38, 578, 14, 14); });
    rect(c, 370, 636, 204, 66); arco(c, 472, 672, 20, 30);
    trazo(c, function(k){ k.moveTo(472, 556); k.lineTo(472, 510); }); tri(c, [472, 510], [472, 534], [506, 522]);
    circ(c, 290, 690, 42);                                                   // pelota
    trazo(c, function(k){ k.moveTo(248, 690); k.quadraticCurveTo(290, 660, 332, 690); }); trazo(c, function(k){ k.moveTo(290, 648); k.quadraticCurveTo(266, 690, 290, 732); });
    estrella(c, 935, 650, 36, 16);
    forma(c, function(k){ k.moveTo(70, 712); k.quadraticCurveTo(52, 664, 96, 648); k.quadraticCurveTo(140, 664, 122, 712); k.closePath(); });   // concha
    trazo(c, function(k){ k.moveTo(96, 712); k.lineTo(96, 652); }); trazo(c, function(k){ k.moveTo(84, 712); k.lineTo(72, 668); }); trazo(c, function(k){ k.moveTo(108, 712); k.lineTo(120, 668); });
  }

  function montanas(c){
    sol(c, 610, 150, 48); nube(c, 190, 125, .9); nube(c, 870, 170, .75);
    montes(c, [[-60, 200, 170, 470, 480], [640, 860, 150, 1080, 480], [290, 555, 215, 820, 480]], true);
    pajaro(c, 400, 140); pajaro(c, 450, 170, .8);
    forma(c, function(k){ k.moveTo(-20, 470); k.quadraticCurveTo(300, 440, 600, 466); k.quadraticCurveTo(820, 486, 1020, 456); k.lineTo(1020, 780); k.lineTo(-20, 780); });   // pasto
    forma(c, function(k){ k.moveTo(250, 560); k.quadraticCurveTo(250, 500, 400, 498); k.quadraticCurveTo(560, 494, 580, 552); k.quadraticCurveTo(590, 640, 410, 650); k.quadraticCurveTo(240, 650, 250, 560); });   // lago
    [[330, 540], [460, 560], [380, 605], [510, 612]].forEach(function(p){ trazo(c, function(k){ k.moveTo(p[0] - 30, p[1]); k.lineTo(p[0] + 30, p[1]); }); });
    pino(c, 90, 600, .85); pino(c, 190, 660, 1); pino(c, 935, 640, .8);
    rect(c, 772, 400, 26, 50);                                                // casita: chimenea
    rect(c, 650, 470, 170, 116);
    forma(c, function(k){ k.moveTo(628, 476); k.lineTo(735, 392); k.lineTo(842, 476); });
    rect(c, 682, 512, 46, 74); circ(c, 718, 552, 5);
    redondo(c, 752, 496, 44, 40, 5); trazo(c, function(k){ k.moveTo(774, 496); k.lineTo(774, 536); k.moveTo(752, 516); k.lineTo(796, 516); });
    forma(c, function(k){ k.moveTo(690, 586); k.quadraticCurveTo(650, 680, 700, 780); k.lineTo(790, 780); k.quadraticCurveTo(700, 680, 722, 586); });   // caminito
    flor(c, 560, 690); flor(c, 860, 700);
  }

  function granja(c){
    sol(c, 110, 105, 50); nube(c, 470, 125, .85); nube(c, 840, 100, .7);
    var cerroA = function(k){ k.moveTo(-20, 440); k.quadraticCurveTo(230, 270, 520, 440); k.lineTo(520, 780); k.lineTo(-20, 780); };
    forma(c, cerroA);
    bandas(c, cerroA, [40, 80, 120].map(function(d){ return function(k){ k.moveTo(-20, 440 + d); k.quadraticCurveTo(230, 270 + d, 520, 440 + d); }; }));
    forma(c, function(k){ k.moveTo(360, 450); k.quadraticCurveTo(700, 280, 1020, 430); k.lineTo(1020, 780); k.lineTo(360, 780); });   // cerro B
    rect(c, 826, 330, 92, 232); forma(c, function(k){ k.moveTo(826, 332); k.arc(872, 332, 46, Math.PI, 0); });   // silo
    trazo(c, function(k){ k.moveTo(826, 400); k.lineTo(918, 400); k.moveTo(826, 470); k.lineTo(918, 470); });
    forma(c, function(k){ k.moveTo(582, 562); k.lineTo(582, 404); k.lineTo(692, 318); k.lineTo(802, 404); k.lineTo(802, 562); });   // granero
    forma(c, function(k){ k.moveTo(562, 414); k.lineTo(692, 298); k.lineTo(822, 414); k.lineTo(804, 426); k.lineTo(692, 328); k.lineTo(580, 426); });   // techo
    rect(c, 642, 452, 100, 110); trazo(c, function(k){ k.moveTo(642, 452); k.lineTo(742, 562); k.moveTo(742, 452); k.lineTo(642, 562); });
    rect(c, 670, 362, 44, 44);
    forma(c, function(k){ k.moveTo(-20, 540); k.quadraticCurveTo(500, 500, 1020, 536); k.lineTo(1020, 780); k.lineTo(-20, 780); });   // campo de enfrente
    frondoso(c, 330, 560, .78);
    rect(c, -20, 590, 1040, 18); rect(c, -20, 632, 1040, 18);                // cerca
    for (var x = 30; x < 1000; x += 120) forma(c, function(k){ k.moveTo(x, 672); k.lineTo(x, 586); k.lineTo(x + 13, 570); k.lineTo(x + 26, 586); k.lineTo(x + 26, 672); });
    redondo(c, 110, 690, 150, 64, 22); trazo(c, function(k){ k.moveTo(130, 712); k.lineTo(240, 712); k.moveTo(130, 734); k.lineTo(240, 734); });   // paca
    flor(c, 470, 680); flor(c, 560, 700); flor(c, 900, 690);
  }

  function ciudad(c){
    sol(c, 890, 95, 46); nube(c, 160, 110, .8); nube(c, 705, 100, .65);
    [[20, 250, 140], [180, 170, 125], [325, 280, 130], [475, 130, 150], [645, 230, 130], [795, 190, 185]].forEach(function(b, i){
      if (i === 3){ trazo(c, function(k){ k.moveTo(b[0] + 75, b[1]); k.lineTo(b[0] + 75, b[1] - 50); }); circ(c, b[0] + 75, b[1] - 56, 9); }
      if (i === 1) tri(c, [b[0] - 10, b[1]], [b[0] + b[2] / 2, b[1] - 60], [b[0] + b[2] + 10, b[1]]);
      rect(c, b[0], b[1], b[2], 600 - b[1]);
      var cols = b[2] > 160 ? 3 : 2, gw = (b[2] - 24 * (cols + 1)) / cols;
      for (var y = b[1] + 26; y < 500; y += 72) for (var q = 0; q < cols; q++) redondo(c, b[0] + 24 + q * (gw + 24), y, gw, 44, 6);
      rect(c, b[0] + b[2] / 2 - 22, 536, 44, 64);
    });
    rect(c, -20, 600, 1040, 40);                                             // banqueta
    rect(c, -20, 640, 1040, 140);                                            // calle
    for (var x = 20; x < 1000; x += 130) rect(c, x, 700, 70, 14);
    rect(c, 166, 470, 10, 132); circ(c, 171, 460, 18);                       // farol
    rect(c, 604, 544, 12, 58); redondo(c, 586, 430, 48, 116, 12);            // semáforo
    circ(c, 610, 458, 13); circ(c, 610, 488, 13); circ(c, 610, 518, 13);
    frondoso(c, 950, 604, .42);
    forma(c, function(k){ k.moveTo(230, 742); k.lineTo(230, 700); k.lineTo(276, 700); k.lineTo(300, 660); k.lineTo(392, 660); k.lineTo(422, 700); k.lineTo(470, 700); k.lineTo(470, 742); });   // carrito
    forma(c, function(k){ k.moveTo(296, 700); k.lineTo(314, 672); k.lineTo(342, 672); k.lineTo(342, 700); }); forma(c, function(k){ k.moveTo(356, 700); k.lineTo(356, 672); k.lineTo(384, 672); k.lineTo(404, 700); });
    circ(c, 288, 744, 24); circ(c, 412, 744, 24);
  }

  function campamento(c){
    forma(c, function(k){ k.moveTo(840, 72); k.bezierCurveTo(760, 80, 750, 182, 840, 190); k.bezierCurveTo(796, 166, 796, 96, 840, 72); });   // luna
    [[120, 90, 20, 9], [330, 70, 16, 7], [560, 120, 22, 10], [680, 60, 14, 6], [950, 230, 18, 8], [250, 200, 14, 6], [450, 220, 16, 7]].forEach(function(e){ estrella(c, e[0], e[1], e[2], e[3]); });
    montes(c, [[-40, 180, 260, 420, 470], [560, 800, 240, 1060, 470], [260, 480, 300, 720, 470]], false);
    forma(c, function(k){ k.moveTo(-20, 470); k.quadraticCurveTo(500, 430, 1020, 470); k.lineTo(1020, 780); k.lineTo(-20, 780); });   // suelo
    pino(c, 70, 560, .8); pino(c, 930, 580, .9); pino(c, 845, 520, .6);
    tri(c, [430, 610], [610, 320], [790, 610]);                               // tienda
    tri(c, [560, 610], [610, 470], [660, 610]);
    trazo(c, function(k){ k.moveTo(610, 320); k.lineTo(610, 470); });
    trazo(c, function(k){ k.moveTo(470, 545); k.lineTo(400, 640); k.moveTo(750, 545); k.lineTo(820, 640); });
    [[300, 640], [208, 650], [246, 700], [352, 690], [180, 600], [320, 598]].forEach(function(p){ elip(c, p[0] - 30, p[1] + 20, 26, 18); });   // piedras
    forma(c, function(k){ k.moveTo(196, 672); k.lineTo(332, 622); k.lineTo(340, 642); k.lineTo(204, 692); });   // leños
    forma(c, function(k){ k.moveTo(196, 622); k.lineTo(204, 602); k.lineTo(340, 652); k.lineTo(332, 672); });
    forma(c, function(k){ k.moveTo(214, 640); k.quadraticCurveTo(190, 560, 252, 500); k.quadraticCurveTo(250, 550, 272, 560); k.quadraticCurveTo(280, 520, 300, 506); k.quadraticCurveTo(340, 570, 320, 640); });   // fuego
    forma(c, function(k){ k.moveTo(240, 640); k.quadraticCurveTo(232, 590, 262, 560); k.quadraticCurveTo(272, 590, 286, 592); k.quadraticCurveTo(306, 610, 296, 640); });
    flor(c, 520, 690); flor(c, 720, 700);
  }

  function parque(c){
    sol(c, 105, 100, 48); nube(c, 470, 115, .8); nube(c, 860, 95, .65);
    forma(c, function(k){ k.moveTo(690, 150); k.lineTo(742, 214); k.lineTo(690, 296); k.lineTo(638, 214); });   // papalote
    trazo(c, function(k){ k.moveTo(690, 150); k.lineTo(690, 296); k.moveTo(638, 214); k.lineTo(742, 214); });
    trazo(c, function(k){ k.moveTo(690, 296); k.quadraticCurveTo(650, 340, 680, 380); k.quadraticCurveTo(710, 420, 660, 460); });
    tri(c, [664, 334], [650, 352], [680, 352]); tri(c, [690, 398], [676, 416], [706, 416]);
    forma(c, function(k){ k.moveTo(-20, 460); k.quadraticCurveTo(500, 420, 1020, 460); k.lineTo(1020, 780); k.lineTo(-20, 780); });   // pasto
    forma(c, function(k){ k.moveTo(380, 780); k.quadraticCurveTo(420, 600, 560, 452); k.lineTo(610, 452); k.quadraticCurveTo(500, 600, 520, 780); });   // camino
    frondoso(c, 165, 540, 1.05);
    rect(c, 240, 606, 12, 50); rect(c, 388, 606, 12, 50);                    // banca
    redondo(c, 226, 590, 190, 20, 6); redondo(c, 226, 548, 190, 18, 6); rect(c, 244, 566, 10, 24); rect(c, 388, 566, 10, 24);
    forma(c, function(k){ k.moveTo(450, 640); k.lineTo(490, 390); k.lineTo(506, 390); k.lineTo(470, 640); });   // columpio
    forma(c, function(k){ k.moveTo(650, 640); k.lineTo(614, 390); k.lineTo(630, 390); k.lineTo(670, 640); });
    redondo(c, 478, 380, 166, 18, 8);
    trazo(c, function(k){ k.moveTo(528, 398); k.lineTo(528, 556); k.moveTo(588, 398); k.lineTo(588, 556); });
    redondo(c, 514, 556, 88, 18, 7);
    rect(c, 716, 380, 14, 262); rect(c, 778, 380, 14, 262);                  // resbaladilla
    for (var y = 420; y < 640; y += 50) rect(c, 730, y, 48, 12);
    redondo(c, 704, 366, 104, 20, 6);
    forma(c, function(k){ k.moveTo(806, 368); k.quadraticCurveTo(900, 380, 962, 640); k.lineTo(1004, 640); k.quadraticCurveTo(930, 350, 806, 346); });
    [[60, 676], [948, 700]].forEach(function(b){ circ(c, b[0] - 36, b[1], 34); circ(c, b[0] + 36, b[1], 34); circ(c, b[0], b[1] - 26, 40); });   // arbustos
    flor(c, 300, 690); flor(c, 640, 690); flor(c, 860, 690);
  }

  function cascada(c){
    sol(c, 800, 92, 42); nube(c, 72, 70, .55);
    for (var i = 0; i < 4; i++){
      (function(R1){ forma(c, function(k){ k.arc(500, 430, R1, Math.PI, 0); k.lineTo(500 + R1 - 28, 430); k.arc(500, 430, R1 - 28, 0, Math.PI, true); }); })(330 - i * 28);   // arcoíris
    }
    forma(c, function(k){ k.moveTo(-20, 230); k.lineTo(150, 214); k.lineTo(310, 250); k.lineTo(390, 300); k.lineTo(400, 590); k.lineTo(-20, 610); });   // peña izquierda
    forma(c, function(k){ k.moveTo(1020, 210); k.lineTo(860, 220); k.lineTo(700, 246); k.lineTo(612, 300); k.lineTo(600, 590); k.lineTo(1020, 600); });   // peña derecha
    trazo(c, function(k){ k.moveTo(60, 330); k.lineTo(180, 350); k.moveTo(140, 450); k.lineTo(300, 470); k.moveTo(720, 360); k.lineTo(860, 340); k.moveTo(760, 470); k.lineTo(940, 450); });
    var agua = function(k){ k.moveTo(388, 296); k.lineTo(616, 296); k.lineTo(628, 580); k.lineTo(372, 580); };
    forma(c, agua);
    bandas(c, agua, [440, 500, 560].map(function(x){ return function(k){ k.moveTo(x, 290); k.quadraticCurveTo(x - 14, 380, x, 440); k.quadraticCurveTo(x + 14, 500, x, 590); }; }));
    forma(c, function(k){ k.moveTo(-20, 560); k.quadraticCurveTo(500, 520, 1020, 556); k.lineTo(1020, 780); k.lineTo(-20, 780); });   // pasto
    forma(c, function(k){ k.moveTo(320, 566); k.quadraticCurveTo(500, 530, 690, 566); k.quadraticCurveTo(740, 660, 840, 780); k.lineTo(170, 780); k.quadraticCurveTo(270, 660, 320, 566); });   // río
    [[400, 572, 22], [470, 566, 18], [540, 570, 22], [610, 574, 18]].forEach(function(b){ circ(c, b[0], b[1], b[2]); });   // espuma
    elip(c, 380, 690, 46, 24); elip(c, 620, 650, 40, 20);
    pino(c, 110, 236, .6); pino(c, 958, 214, .6);
    flor(c, 70, 660); flor(c, 920, 670);
    circ(c, 124, 712, 30); circ(c, 184, 712, 30); circ(c, 154, 688, 34);   // arbusto
  }

  function pecesito(c, x, y, s, dir){
    tri(c, [x - dir * 40 * s, y], [x - dir * 78 * s, y - 30 * s], [x - dir * 78 * s, y + 30 * s]);
    elip(c, x, y, 52 * s, 32 * s); ojo(c, x + dir * 26 * s, y - 6 * s, 8 * s);
    trazo(c, function(k){ k.moveTo(x - dir * 4 * s, y - 30 * s); k.quadraticCurveTo(x + dir * 10 * s, y, x - dir * 4 * s, y + 30 * s); });
  }
  function fondoMar(c){
    trazo(c, function(k){ k.moveTo(-20, 50); for (var x = -20; x < 1020; x += 70) k.quadraticCurveTo(x + 35, 30, x + 70, 50); });
    forma(c, function(k){ k.moveTo(-20, 600); k.quadraticCurveTo(250, 560, 500, 590); k.quadraticCurveTo(760, 620, 1020, 580); k.lineTo(1020, 780); k.lineTo(-20, 780); });   // arena
    elip(c, 110, 604, 120, 64); elip(c, 880, 592, 120, 72);   // rocas
    alga(c, 340, 640); alga(c, 700, 636); alga(c, 940, 560);
    redondo(c, 772, 470, 34, 160, 17); redondo(c, 812, 420, 34, 210, 17); redondo(c, 852, 490, 34, 140, 17);   // coral
    forma(c, function(k){ k.moveTo(410, 556); k.quadraticCurveTo(510, 480, 610, 556); });   // cofre: tapa
    rect(c, 410, 556, 200, 100); rect(c, 410, 580, 200, 18); circ(c, 510, 612, 16);
    pecesito(c, 230, 250, 1, 1); pecesito(c, 640, 180, .8, -1); pecesito(c, 470, 330, 1.35, -1); pecesito(c, 200, 420, .7, 1);
    [-1, 1].forEach(function(l){   // cangrejo
      trazo(c, function(k){ k.moveTo(180 + l * 40, 690); k.lineTo(180 + l * 70, 662); });
      circ(c, 180 + l * 82, 650, 22);
      [0, 1, 2].forEach(function(i){ trazo(c, function(k){ k.moveTo(180 + l * 44, 700 + i * 10); k.lineTo(180 + l * 76, 716 + i * 14); }); });
      trazo(c, function(k){ k.moveTo(180 + l * 16, 672); k.lineTo(180 + l * 22, 640); }); circ(c, 180 + l * 22, 632, 11); punto(c, 180 + l * 22, 632, 5);
    });
    elip(c, 180, 700, 58, 36); sonrisa(c, 180, 708, 16);
    elip(c, 860, 220, 60, 46);                                                // medusa
    forma(c, function(k){ k.moveTo(800, 222); k.quadraticCurveTo(860, 248, 920, 222); k.lineTo(920, 236); k.quadraticCurveTo(860, 262, 800, 236); });
    [820, 850, 880, 910].forEach(function(x){ trazo(c, function(k){ k.moveTo(x - 4, 250); k.quadraticCurveTo(x + 12, 290, x - 4, 330); }); });
    [[120, 150, 16], [150, 100, 10], [600, 330, 14], [620, 290, 9], [960, 360, 12]].forEach(function(b){ circ(c, b[0], b[1], b[2]); });   // burbujas
    estrella(c, 640, 700, 34, 15);
    forma(c, function(k){ k.moveTo(330, 722); k.quadraticCurveTo(312, 676, 356, 660); k.quadraticCurveTo(400, 676, 382, 722); });
    trazo(c, function(k){ k.moveTo(356, 722); k.lineTo(356, 664); });
  }

  /* ---------- La lista que se ve para elegir ----------
     paisaje: trae su propia escena · ancho: dibujo horizontal · mar: fondo bajo el agua · lago: agua con cielo · espacio: estrellas.
     Dibujos guardados que no aparecen (para volver a usarlos, agrégalos aquí):
     gato, perro, conejo, oso, panda, vaca, cerdito, pez, catarina (los más sencillos), tigre, jaguar, buho, zorro, mono,
     pinguino, koala, raton, oveja, cocodrilo, caracol, pulpo. */
  var LISTA = [
    { nombre: 'Playa', dibuja: playa, paisaje: true }, { nombre: 'Montañas', dibuja: montanas, paisaje: true },
    { nombre: 'Granja', dibuja: granja, paisaje: true }, { nombre: 'Ciudad', dibuja: ciudad, paisaje: true },
    { nombre: 'Campamento', dibuja: campamento, paisaje: true }, { nombre: 'Parque', dibuja: parque, paisaje: true },
    { nombre: 'Cascada', dibuja: cascada, paisaje: true }, { nombre: 'Bajo el mar', dibuja: fondoMar, paisaje: true },
    { nombre: 'Casa', dibuja: casa }, { nombre: 'Carro', dibuja: carro, ancho: true },
    { nombre: 'Autobús', dibuja: autobus, ancho: true }, { nombre: 'Avión', dibuja: avion, ancho: true },
    { nombre: 'Barco', dibuja: barco, lago: true }, { nombre: 'Tren', dibuja: tren, ancho: true },
    { nombre: 'Cohete', dibuja: cohete, espacio: true }, { nombre: 'Castillo', dibuja: castillo, ancho: true },
    { nombre: 'Helado', dibuja: helado }, { nombre: 'Pastel', dibuja: pastel, ancho: true },
    { nombre: 'Gatiunicornio', dibuja: gatiunicornio }, { nombre: 'Unicornio', dibuja: unicornio, ancho: true },
    { nombre: 'León', dibuja: leon }, { nombre: 'Caballo', dibuja: caballo, ancho: true },
    { nombre: 'T-Rex', dibuja: trex, ancho: true }, { nombre: 'Tricera', dibuja: triceratops, ancho: true },
    { nombre: 'Cuellote', dibuja: cuelloLargo, ancho: true }, { nombre: 'Elefante', dibuja: elefante, ancho: true },
    { nombre: 'Jirafa', dibuja: jirafa, ancho: true }, { nombre: 'Tortuga', dibuja: tortuga, ancho: true },
    { nombre: 'Rana', dibuja: rana, ancho: true }, { nombre: 'Mariposa', dibuja: mariposa },
    { nombre: 'Abeja', dibuja: abeja }, { nombre: 'Ballena', dibuja: ballena, mar: true }
  ];
  window.DIBUJOS = {
    W: W, H: H, prep: prep, lista: LISTA,
    fondo: function(c, it){ if (it.paisaje) return; if (it.mar) escenaMar(c); else if (it.lago) escenaLago(c); else if (it.espacio) escenaEspacio(c); else escena(c, it.ancho); }
  };
})();
