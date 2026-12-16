/* datos-habitats.js: lugares, animales y plantas del juego Hábitats.
   lugares: nombre con artículo (para la voz), título corto, colores de la escena (cielo y suelo) y tres cosas que se ven en ella.
   animales (niveles 2 a 4): dónde vive (l), sus sílabas (sil, para leer), una pista para la adivinanza,
   lugares donde también podría vivir (tambien: nunca salen como opción equivocada) y un dato corto.
   parejas (memorama del nivel 1): un animal y una planta del mismo lugar. Dos parejas del mismo lugar se pueden cruzar
   (la abeja con el tulipán también vale). Un dibujo puede ser un emoji o un <svg>. */
window.HABITATS = (function(){
  var ALGA = '<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="93" rx="42" ry="6" fill="#e8c77a"/>' +
    '<path d="M30 92 C18 74 40 64 29 46 C20 31 38 21 31 7" stroke="#2e9e5b" stroke-width="9" fill="none" stroke-linecap="round"/>' +
    '<path d="M52 92 C63 76 43 65 54 49 C63 35 47 25 56 12" stroke="#43c06f" stroke-width="9" fill="none" stroke-linecap="round"/>' +
    '<path d="M73 92 C64 80 81 70 72 56 C66 46 79 38 74 27" stroke="#23804a" stroke-width="8" fill="none" stroke-linecap="round"/></svg>';
  var NENUFAR = '<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="72" rx="47" ry="20" fill="#7cc8e8"/>' +
    '<path d="M50 70 L91.9 69.3 A42 21 0 1 1 89.5 62.8 Z" fill="#3fa35b"/><path d="M50 70 L80 58" stroke="#2c7d44" stroke-width="2.5"/>' +
    '<g fill="#ff8fb8"><ellipse cx="50" cy="42" rx="7.5" ry="15"/><ellipse cx="50" cy="42" rx="7.5" ry="15" transform="rotate(-42 50 55)"/>' +
    '<ellipse cx="50" cy="42" rx="7.5" ry="15" transform="rotate(42 50 55)"/><ellipse cx="50" cy="44" rx="6.5" ry="13" transform="rotate(-78 50 56)"/>' +
    '<ellipse cx="50" cy="44" rx="6.5" ry="13" transform="rotate(78 50 56)"/></g><circle cx="50" cy="54" r="6" fill="#ffd23f"/></svg>';

  return {
    lugares: {
      desierto: { n:'el desierto', t:'Desierto', cielo:'#ffe7b0', suelo:'#efb866', e:['🌵', '🌵', '☀️'] },
      mar:      { n:'el mar', t:'Mar', cielo:'#c8ecff', suelo:'#3b9be0', e:['🌊', '🐚', '☀️'] },
      polo:     { n:'el polo', t:'Polo', cielo:'#d3ecff', suelo:'#f4faff', e:['🧊', '🏔️', '❄️'] },
      selva:    { n:'la selva', t:'Selva', cielo:'#a8e07c', suelo:'#2f8a3e', e:['🌴', '🌿', '🌺'] },
      bosque:   { n:'el bosque', t:'Bosque', cielo:'#d4f0e0', suelo:'#4f8f4f', e:['🌲', '🌲', '🍂'] },
      granja:   { n:'la granja', t:'Granja', cielo:'#c4e8ff', suelo:'#9bd56f', e:['🏡', '🌾', '☀️'] },
      sabana:   { n:'la sabana', t:'Sabana', cielo:'#ffd9a0', suelo:'#d8b452', e:['🌳', '🌾', '☀️'] },
      jardin:   { n:'el jardín', t:'Jardín', cielo:'#dff4ff', suelo:'#80cf6e', e:['🌷', '🌻', '🌸'] },
      estanque: { n:'el estanque', t:'Estanque', cielo:'#dff1ff', suelo:'#3aa6cf', e:[NENUFAR, '🌿', '☁️'] },
      bambu:    { n:'el bosque de bambú', t:'Bambú', cielo:'#e2f5d6', suelo:'#6fb15a', e:['🎋', '🎋', '⛰️'] },
      campo:    { n:'el campo', t:'Campo', cielo:'#d7efff', suelo:'#a7d86f', e:['🌱', '🌱', '☀️'] },
      playa:    { n:'la playa', t:'Playa', cielo:'#c8ecff', suelo:'#f3d58f', e:['🌴', '⛱️', '☀️'] }
    },
    /* Lugares que salen en el nivel 1 */
    lugaresN1: ['desierto', 'mar', 'polo', 'selva', 'bosque', 'granja', 'sabana', 'jardin', 'estanque'],
    animales: [
      { e:'🐪', n:'el camello', sil:'ca-me-llo', pista:'Tiene jorobas y aguanta mucho sin agua.', l:'desierto', dato:'Aguanta muchos días sin tomar agua.' },
      { e:'🐙', n:'el pulpo', sil:'pul-po', pista:'Tiene ocho brazos.', l:'mar', dato:'Tiene ocho brazos.' },
      { e:'🐬', n:'el delfín', sil:'del-fín', pista:'Es muy listo y salta en las olas.', l:'mar', dato:'Sube a la superficie para respirar aire.' },
      { e:'🦈', n:'el tiburón', sil:'ti-bu-rón', pista:'Tiene muchos dientes filosos.', l:'mar', dato:'Tiene varias filas de dientes.' },
      { e:'🐳', n:'la ballena', sil:'ba-lle-na', pista:'Es enorme y echa un chorro de agua.', l:'mar', dato:'La ballena azul es el animal más grande del mundo.' },
      { e:'🐧', n:'el pingüino', sil:'pin-güi-no', pista:'Es un ave que no vuela, pero nada.', l:'polo', tambien:['mar'], dato:'No vuela, pero nada muy rápido.' },
      { e:'🐻‍❄️', n:'el oso polar', sil:'o-so po-lar', pista:'Es un oso blanco.', l:'polo', tambien:['mar'], dato:'Su pelo grueso y su grasa lo protegen del frío.' },
      { e:'🦭', n:'la foca', sil:'fo-ca', pista:'Tiene bigotes y aletas.', l:'polo', tambien:['mar'], dato:'Tiene una capa de grasa que la protege del frío.' },
      { e:'🐒', n:'el mono', sil:'mo-no', pista:'Trepa con sus manos y su cola.', l:'selva', tambien:['bosque'], dato:'Usa sus manos y su cola para trepar.' },
      { e:'🦜', n:'la guacamaya', sil:'gua-ca-ma-ya', pista:'Es un ave de muchos colores.', l:'selva', dato:'Come semillas y frutas con su pico fuerte.' },
      { e:'🐆', n:'el jaguar', sil:'ja-guar', pista:'Es un felino con manchas.', l:'selva', tambien:['bosque'], dato:'Es el felino más grande de América.' },
      { e:'🦥', n:'el perezoso', sil:'pe-re-zo-so', pista:'Se mueve muy despacio.', l:'selva', dato:'Se mueve muy, muy despacio.' },
      { e:'🐻', n:'el oso', sil:'o-so', pista:'Duerme todo el invierno.', l:'bosque', tambien:['polo'], dato:'Duerme casi todo el invierno.' },
      { e:'🦉', n:'el búho', sil:'bú-ho', pista:'Sale de noche y dice uu, uu.', l:'bosque', tambien:['granja', 'selva', 'desierto'], dato:'Caza de noche y ve muy bien en la oscuridad.' },
      { e:'🐿️', n:'la ardilla', sil:'ar-di-lla', pista:'Guarda nueces y tiene la cola peluda.', l:'bosque', tambien:['jardin'], dato:'Guarda semillas para el invierno.' },
      { e:'🦌', n:'el venado', sil:'ve-na-do', pista:'Tiene cuernos como ramas.', l:'bosque', tambien:['selva', 'granja'], dato:'Corre y salta muy rápido.' },
      { e:'🐄', n:'la vaca', sil:'va-ca', pista:'Nos da leche y dice muu.', l:'granja', dato:'Come pasto y nos da leche.' },
      { e:'🐖', n:'el cerdo', sil:'cer-do', pista:'Es rosa y se mete al lodo.', l:'granja', dato:'Se revuelca en el lodo para refrescarse.' },
      { e:'🐔', n:'la gallina', sil:'ga-lli-na', pista:'Pone huevos.', l:'granja', dato:'Pone huevos.' },
      { e:'🐑', n:'el borrego', sil:'bo-rre-go', pista:'Tiene lana.', l:'granja', dato:'Con su lana se hacen suéteres.' },
      { e:'🐴', n:'el caballo', sil:'ca-ba-llo', pista:'Tiene crin y lo podemos montar.', l:'granja', tambien:['sabana', 'selva'], dato:'Puede dormir de pie.' },
      { e:'🦒', n:'la jirafa', sil:'ji-ra-fa', pista:'Tiene el cuello muy largo.', l:'sabana', dato:'Con su cuello largo alcanza las hojas más altas.' },
      { e:'🦓', n:'la cebra', sil:'ce-bra', pista:'Tiene rayas blancas y negras.', l:'sabana', dato:'Cada cebra tiene sus rayas diferentes.' },
      { e:'🐘', n:'el elefante', sil:'e-le-fan-te', pista:'Tiene trompa.', l:'sabana', tambien:['selva'], dato:'Usa su trompa para tomar agua y para comer.' },
      { e:'🐝', n:'la abeja', sil:'a-be-ja', pista:'Hace miel.', l:'jardin', tambien:['granja', 'bosque', 'selva'], dato:'Hace miel con el néctar de las flores.' },
      { e:'🦋', n:'la mariposa', sil:'ma-ri-po-sa', pista:'Antes era oruga.', l:'jardin', tambien:['selva', 'bosque', 'granja', 'sabana'], dato:'Antes de ser mariposa fue oruga.' },
      { e:'🐞', n:'la catarina', sil:'ca-ta-ri-na', pista:'Es roja con puntos negros.', l:'jardin', tambien:['granja', 'bosque', 'selva'], dato:'Se come a los pulgones que dañan las plantas.' },
      { e:'🐌', n:'el caracol', sil:'ca-ra-col', pista:'Lleva su casa en la espalda.', l:'jardin', tambien:['bosque', 'selva', 'granja', 'estanque'], dato:'Lleva su concha en la espalda, como una casita.' },
      { e:'🐸', n:'la rana', sil:'ra-na', pista:'Salta y dice croac.', l:'estanque', tambien:['selva', 'jardin', 'bosque'], dato:'Empieza su vida como renacuajo, en el agua.' }
    ],
    parejas: [
      { l:'desierto', a:{ e:'🐪', n:'el camello' }, p:{ e:'🌵', n:'el cactus' } },
      { l:'selva',    a:{ e:'🐒', n:'el mono' },    p:{ e:'🍌', n:'el plátano' } },
      { l:'bosque',   a:{ e:'🐻', n:'el oso' },     p:{ e:'🌲', n:'el pino' } },
      { l:'bambu',    a:{ e:'🐼', n:'el panda' },   p:{ e:'🎋', n:'el bambú' } },
      { l:'granja',   a:{ e:'🐄', n:'la vaca' },    p:{ e:'🌾', n:'el pasto' } },
      { l:'granja',   a:{ e:'🐔', n:'la gallina' }, p:{ e:'🌽', n:'el maíz' } },
      { l:'campo',    a:{ e:'🐇', n:'el conejo' },  p:{ e:'🥕', n:'la zanahoria' } },
      { l:'jardin',   a:{ e:'🐝', n:'la abeja' },   p:{ e:'🌻', n:'el girasol' } },
      { l:'jardin',   a:{ e:'🦋', n:'la mariposa' }, p:{ e:'🌷', n:'el tulipán' } },
      { l:'jardin',   a:{ e:'🐞', n:'la catarina' }, p:{ e:'🌹', n:'la rosa' } },
      { l:'playa',    a:{ e:'🦀', n:'el cangrejo' }, p:{ e:'🌴', n:'la palmera' } },
      { l:'sabana',   a:{ e:'🦒', n:'la jirafa' },  p:{ e:'🌳', n:'la acacia' } },
      { l:'mar',      a:{ e:'🐠', n:'el pez' },     p:{ e:ALGA, n:'el alga' } },
      { l:'estanque', a:{ e:'🐸', n:'la rana' },    p:{ e:NENUFAR, n:'el nenúfar' } }
    ]
  };
})();
