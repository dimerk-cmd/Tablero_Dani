/* datos-porque.js: preguntas de causa y consecuencia al final de cada cuento ("¿Por qué pasó?").
   Por cuento (mismo id que en datos-cuentos.js; los cuentos en inglés tienen sus preguntas en inglés): dos preguntas con tres opciones [dibujo, texto corto]; la correcta es "ok"
   y "dice" es lo que la voz explica al acertar. "platica" es una pregunta abierta para que la haga un adulto. */
window.PORQUE = {
  ciudad: {
    preguntas: [
      { p:'¿Por qué el perrito tenía los ojos tristes?', ops:[['🏠', 'Estaba perdido'], ['🍖', 'Tenía hambre'], ['😴', 'Tenía sueño']], ok:0,
        dice:'Bombón estaba triste porque estaba perdido y no encontraba su casa.' },
      { p:'¿Por qué Bombón movió la cola muy rápido en la última parada?', ops:[['🏡', 'Vio su casa'], ['🐱', 'Vio un gato'], ['🦴', 'Encontró un hueso']], ok:0,
        dice:'Movió la cola porque reconoció su casa: azul con la puerta roja.' }
    ],
    platica:'Si te encontraras un perrito perdido, ¿qué harías para ayudarlo?'
  },
  granja: {
    preguntas: [
      { p:'¿Por qué Clara corría de un lado a otro?', ops:[['🐥', 'Perdió a sus pollitos'], ['🌽', 'Quería maíz'], ['🏃', 'Estaba jugando']], ok:0,
        dice:'Clara corría porque sus pollitos se escondieron y no los encontraba.' },
      { p:'¿Cómo supo Daniela que ya estaban todos los pollitos?', ops:[['5️⃣', 'Los contó hasta cinco'], ['🐄', 'Se lo dijo la vaca'], ['🔔', 'Sonó una campana']], ok:0,
        dice:'Daniela los contó: uno, dos, tres, cuatro y cinco. Eran cinco, así que ya estaban todos.' }
    ],
    platica:'Si fueras un pollito, ¿dónde te esconderías? ¿Por qué ahí?'
  },
  mercado: {
    preguntas: [
      { p:'¿Por qué se revolvieron las frutas?', ops:[['💨', 'Sopló un viento fuerte'], ['🐶', 'Un perro las tiró'], ['🌧️', 'Empezó a llover']], ok:0,
        dice:'El viento sopló tan fuerte que volteó las canastas, y las frutas se revolvieron.' },
      { p:'¿Por qué don Pepe le preparó a Daniela un coctel de frutas?', ops:[['🙏', 'Para darle las gracias'], ['🎂', 'Era su cumpleaños'], ['😢', 'Estaba triste']], ok:0,
        dice:'Don Pepe le hizo el coctel para darle las gracias por ayudarle.' }
    ],
    platica:'Cuando vamos al mercado, ¿en qué podemos ayudar?'
  },
  selva: {
    preguntas: [
      { p:'¿Por qué la selva se quedó calladita?', ops:[['🚚', 'Llegaron los cazadores'], ['🌙', 'Era de noche'], ['🌧️', 'Iba a llover']], ok:0,
        dice:'La selva se quedó callada porque llegaron los cazadores y los animales tuvieron miedo.' },
      { p:'¿Por qué los cazadores se fueron corriendo?', ops:[['😱', 'Se asustaron'], ['🍌', 'Tenían hambre'], ['🎉', 'Iban a una fiesta']], ok:0,
        dice:'Se asustaron con los caballos y los rugidos, y se enredaron en su propia red.' }
    ],
    platica:'¿Por qué crees que es importante cuidar a los animales de la selva?'
  },
  mar: {
    preguntas: [
      { p:'¿Por qué se perdió Gota?', ops:[['🐠', 'Siguió a un pez'], ['😴', 'Se quedó dormida'], ['🌊', 'Una ola la empujó']], ok:0,
        dice:'Gota se perdió porque siguió a un pez de colores y se alejó de su mamá.' },
      { p:'¿Por qué cantaron todos muy fuerte?', ops:[['🐋', 'Para llamar a la mamá'], ['🎂', 'Era una fiesta'], ['😴', 'Para dormir']], ok:0,
        dice:'Las ballenas cantan para encontrarse. Cantaron fuerte para que la mamá de Gota los escuchara.' }
    ],
    platica:'Si te pierdes en un lugar con mucha gente, ¿qué puedes hacer?'
  },
  luna: {
    preguntas: [
      { p:'¿Por qué la luna no brillaba?', ops:[['⭐', 'Se cayó su estrella'], ['☁️', 'Estaba nublado'], ['😴', 'Estaba dormida']], ok:0,
        dice:'La luna no brillaba porque a Copito se le cayó su estrella en un cráter.' },
      { p:'¿Por qué Copito no podía sacar la estrella?', ops:[['🕳️', 'El cráter era muy hondo'], ['🌑', 'Estaba muy oscuro'], ['🥕', 'Tenía hambre']], ok:0,
        dice:'El cráter era muy hondo y sus patitas no la alcanzaban. Por eso Daniela usó su cuerda.' }
    ],
    platica:'Si fueras a la luna, ¿qué llevarías en tu cohete? ¿Para qué?'
  },
  magia: {
    preguntas: [
      { p:'¿Por qué el cuerno de Brillo se quedó gris?', ops:[['🤧', 'Por un estornudo'], ['🌧️', 'Por la lluvia'], ['🖍️', 'Alguien lo pintó']], ok:0,
        dice:'Brillo estornudó tan fuerte que los colores salieron volando.' },
      { p:'¿Por qué Daniela mezcló rojo y azul?', ops:[['🟣', 'Para hacer morado'], ['🌈', 'Para pintar un arcoíris'], ['🎨', 'Para jugar']], ok:0,
        dice:'No encontraban el morado, y el rojo con el azul hacen morado.' }
    ],
    platica:'¿Qué color crees que sale si mezclas amarillo y azul? ¿Lo probamos?'
  },
  dino: {
    preguntas: [
      { p:'¿Por qué Dino le dijo «mamá» a Daniela?', ops:[['🥚', 'Fue lo primero que vio'], ['🎈', 'Tenía un globo'], ['🍎', 'Le dio una manzana']], ok:0,
        dice:'Dino acababa de nacer, y Daniela fue lo primero que vio.' },
      { p:'¿Por qué siguieron las huellas gigantes?', ops:[['👣', 'Eran de su mamá'], ['🌋', 'Iban al volcán'], ['🏃', 'Para jugar carreras']], ok:0,
        dice:'Las huellas eran de la mamá. Si las seguían, la iban a encontrar.' }
    ],
    platica:'Cuando algo te da miedo, como a Dino el volcán, ¿qué te ayuda a calmarte?'
  },
  nieve: {
    preguntas: [
      { p:'¿Por qué Tito no jugaba con los demás pingüinos?', ops:[['🥶', 'Tenía mucho frío'], ['😠', 'Estaba enojado'], ['😴', 'Tenía sueño']], ok:0,
        dice:'Tito no podía jugar porque tenía frío: si se acostaba en el hielo, se congelaba.' },
      { p:'¿Por qué Tito ya no temblaba después de brincar?', ops:[['🔥', 'Su cuerpo se calentó'], ['☀️', 'Salió el sol'], ['🛏️', 'Se fue a dormir']], ok:0,
        dice:'Cuando el cuerpo se mueve, se calienta. Por eso dejó de temblar.' }
    ],
    platica:'¿Qué haces tú cuando tienes frío?'
  },
  'pinata': {
    preguntas: [
      { p:"¿Por qué Leo estaba triste?", ops:[["🍬", "No alcanzó dulces"], ["🌧️", "Empezó a llover"], ["🐶", "Se fue su perro"]], ok:0,
        dice:"Leo estaba triste porque era el más chiquito y no alcanzó dulces." },
      { p:"¿Por qué Daniela se sintió contenta al final?", ops:[["🤝", "Compartió sus dulces"], ["🎁", "Le dieron un regalo"], ["😴", "Ya tenía sueño"]], ok:0,
        dice:"Daniela se sintió contenta porque compartió con Leo, y compartir se siente bonito." }
    ],
    platica:"¿Qué te gusta compartir con tus amigos o con tu familia?"
  },
  'leoncito': {
    preguntas: [
      { p:"¿Por qué Rugi rugió tan fuerte?", ops:[["🦁", "Para que mamá encontrara a Lili"], ["😠", "Estaba enojado"], ["🎤", "Quería cantar"]], ok:0,
        dice:"Rugi rugió fuerte para avisarle a su mamá dónde estaba Lili." },
      { p:"¿Cómo aprendió Rugi a rugir?", ops:[["🔁", "Practicando poco a poco"], ["💤", "Durmiendo mucho"], ["🍖", "Comiendo carne"]], ok:0,
        dice:"Rugi aprendió practicando poquito a poquito, como Daniela aprendió a leer." }
    ],
    platica:"¿Qué cosa te costaba trabajo y aprendiste practicando?"
  },
  'diente': {
    preguntas: [
      { p:"¿Por qué se le cayó el diente a Daniela?", ops:[["🦷", "Viene un diente nuevo"], ["🍬", "Comió muchos dulces"], ["⚽", "Le pegó una pelota"]], ok:0,
        dice:"Los dientes de leche se caen porque abajo viene creciendo un diente nuevo." },
      { p:"¿Por qué puso el diente debajo de la almohada?", ops:[["🐭", "Para el Ratón Pérez"], ["😴", "Para dormir mejor"], ["🧸", "Para su osito"]], ok:0,
        dice:"Lo puso ahí porque en la noche viene el Ratón Pérez por los dientes." }
    ],
    platica:"¿Ya se te movió algún diente? ¿Qué haces para cuidar tus dientes?"
  },
  'jardin': {
    preguntas: [
      { p:"¿Por qué Daniela puso la maceta junto a la ventana?", ops:[["☀️", "La planta necesita sol"], ["🌙", "Para que durmiera"], ["🐱", "Para que la viera el gato"]], ok:0,
        dice:"Las plantas necesitan sol y agua para crecer. Por eso la puso donde le daba el sol." },
      { p:"¿Por qué guardó las semillas del girasol?", ops:[["🌱", "Para sembrar más girasoles"], ["🍪", "Para hacer galletas"], ["🎁", "Para el Ratón Pérez"]], ok:0,
        dice:"Guardó las semillas porque de cada una puede crecer un girasol nuevo." }
    ],
    platica:"¿Qué planta te gustaría sembrar? ¿Qué necesitaría para crecer?"
  },
  'en-ball': {
    preguntas: [
      { p:"Why could the cat not get the ball?", ops:[["🌳", "The tree was too tall"], ["😴", "The cat was sleeping"], ["🍕", "The cat was eating"]], ok:0,
        dice:"The ball was up in a tall tree, and the cat was too small to get it." },
      { p:"Why could Dad get the ball?", ops:[["📏", "Dad is tall"], ["🐶", "Dad has a dog"], ["🎈", "Dad has a balloon"]], ok:0,
        dice:"Dad is tall, so he could jump and reach the ball." }
    ],
    platica:"What do you like to play with your family?"
  },
  'en-chick': {
    preguntas: [
      { p:"Why was the chick sad?", ops:[["🐔", "He could not find his mom"], ["🌧️", "It was raining"], ["🍽️", "He was hungry"]], ok:0,
        dice:"The chick was sad because he could not find his mom." },
      { p:"How did the chick find his mom?", ops:[["👂", "He heard “cluck, cluck”"], ["🐄", "The cow told him"], ["🗺️", "He used a map"]], ok:0,
        dice:"He heard the hen say cluck, cluck, and he knew it was his mom." }
    ],
    platica:"What sound does your favorite animal make?"
  },
  'en-beach': {
    preguntas: [
      { p:"Why was Dani sad?", ops:[["🌊", "A wave broke her castle"], ["🍦", "She dropped her ice cream"], ["🌧️", "It was raining"]], ok:0,
        dice:"Dani was sad because a big wave broke her castle." },
      { p:"Why did they make the new castle far from the water?", ops:[["🌊", "So the waves can not reach it"], ["☀️", "To be in the sun"], ["🦀", "The crab was tired"]], ok:0,
        dice:"They made it far from the water so the waves could not knock it down." }
    ],
    platica:"What do you like to do at the beach?"
  },
  'en-moon': {
    preguntas: [
      { p:"Why could they jump so high?", ops:[["🌙", "They were on the moon"], ["👟", "They had new shoes"], ["🍔", "They ate a lot"]], ok:0,
        dice:"On the moon everything is very light, so you can jump very high." },
      { p:"Why did Dani say good night?", ops:[["😴", "It was time to sleep"], ["🌞", "It was morning"], ["🎂", "It was a party"]], ok:0,
        dice:"It was night, and it was time to go to sleep." }
    ],
    platica:"If you could fly a rocket, where would you go?"
  }
};
