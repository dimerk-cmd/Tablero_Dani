/* datos-lectura.js: palabras y frases del juego ¡A leer!
   id = dibujo de personajes.js · es / en = verbo · esObj / enObj = frase más larga para el nivel 4 (opcional).
   Las frases se arman solas: "Ella puede correr." / "She can run." Para agregar una acción, primero crea su pose. */
window.LECTURA = {
  acciones: [
    { id:'correr',   es:'correr',   en:'run' },
    { id:'caminar',  es:'caminar',  en:'walk' },
    { id:'saltar',   es:'saltar',   en:'jump' },
    { id:'comer',    es:'comer',    en:'eat',   esObj:'comer una manzana',   enObj:'eat an apple' },
    { id:'beber',    es:'beber',    en:'drink', esObj:'beber agua',          enObj:'drink water' },
    { id:'leer',     es:'leer',     en:'read',  esObj:'leer un libro',       enObj:'read a book' },
    { id:'cantar',   es:'cantar',   en:'sing',  esObj:'cantar una canción',  enObj:'sing a song' },
    { id:'bailar',   es:'bailar',   en:'dance' },
    { id:'pintar',   es:'pintar',   en:'paint', esObj:'pintar un sol',       enObj:'paint a sun' },
    { id:'dormir',   es:'dormir',   en:'sleep', esObj:'dormir en la cama',   enObj:'sleep in the bed' },
    { id:'nadar',    es:'nadar',    en:'swim',  esObj:'nadar en el mar',     enObj:'swim in the sea' },
    { id:'trepar',   es:'trepar',   en:'climb', esObj:'trepar al árbol',     enObj:'climb the tree' },
    { id:'patear',   es:'patear',   en:'kick',  esObj:'patear la pelota',    enObj:'kick the ball' },
    { id:'lanzar',   es:'lanzar',   en:'throw', esObj:'lanzar la pelota',    enObj:'throw the ball' },
    { id:'aplaudir', es:'aplaudir', en:'clap' },
    { id:'saludar',  es:'saludar',  en:'wave' },
    { id:'abrazar',  es:'abrazar',  en:'hug',   esObj:'abrazar al oso',      enObj:'hug the bear' },
    { id:'llorar',   es:'llorar',   en:'cry' },
    { id:'reir',     es:'reír',     en:'laugh' },
    { id:'sentarse', es:'sentarse', en:'sit',   esObj:'sentarse en la silla', enObj:'sit on the chair' }
  ],
  sujetos: { es:{ ella:'Ella', el:'Él' }, en:{ ella:'She', el:'He' } },
  puede: { es:'puede', en:'can' }
};
