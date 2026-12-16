/* datos-lectura.js: palabras y frases del juego ¡A leer!
   id = dibujo de personajes.js · es / en = verbo · sil = el verbo en sílabas (nivel 2) · esObj / enObj = frase más larga (opcional).
   Las frases se arman solas: "Ella puede correr." / "She can run." Para agregar una acción, primero crea su pose. */
window.LECTURA = {
  acciones: [
    { id:'correr',   es:'correr',   en:'run' , sil:'co-rrer' },
    { id:'caminar',  es:'caminar',  en:'walk' , sil:'ca-mi-nar' },
    { id:'saltar',   es:'saltar',   en:'jump' , sil:'sal-tar' },
    { id:'comer',    es:'comer',    en:'eat',   esObj:'comer una manzana',   enObj:'eat an apple' , sil:'co-mer' },
    { id:'beber',    es:'beber',    en:'drink', esObj:'beber agua',          enObj:'drink water' , sil:'be-ber' },
    { id:'leer',     es:'leer',     en:'read',  esObj:'leer un libro',       enObj:'read a book' , sil:'le-er' },
    { id:'cantar',   es:'cantar',   en:'sing',  esObj:'cantar una canción',  enObj:'sing a song' , sil:'can-tar' },
    { id:'bailar',   es:'bailar',   en:'dance' , sil:'bai-lar' },
    { id:'pintar',   es:'pintar',   en:'paint', esObj:'pintar un sol',       enObj:'paint a sun' , sil:'pin-tar' },
    { id:'dormir',   es:'dormir',   en:'sleep', esObj:'dormir en la cama',   enObj:'sleep in the bed' , sil:'dor-mir' },
    { id:'nadar',    es:'nadar',    en:'swim',  esObj:'nadar en el mar',     enObj:'swim in the sea' , sil:'na-dar' },
    { id:'trepar',   es:'trepar',   en:'climb', esObj:'trepar al árbol',     enObj:'climb the tree' , sil:'tre-par' },
    { id:'patear',   es:'patear',   en:'kick',  esObj:'patear la pelota',    enObj:'kick the ball' , sil:'pa-te-ar' },
    { id:'lanzar',   es:'lanzar',   en:'throw', esObj:'lanzar la pelota',    enObj:'throw the ball' , sil:'lan-zar' },
    { id:'aplaudir', es:'aplaudir', en:'clap' , sil:'a-plau-dir' },
    { id:'saludar',  es:'saludar',  en:'wave' , sil:'sa-lu-dar' },
    { id:'abrazar',  es:'abrazar',  en:'hug',   esObj:'abrazar al oso',      enObj:'hug the bear' , sil:'a-bra-zar' },
    { id:'llorar',   es:'llorar',   en:'cry' , sil:'llo-rar' },
    { id:'reir',     es:'reír',     en:'laugh' , sil:'re-ír' },
    { id:'sentarse', es:'sentarse', en:'sit',   esObj:'sentarse en la silla', enObj:'sit on the chair' , sil:'sen-tar-se' }
  ],
  sujetos: { es:{ ella:'Ella', el:'Él' }, en:{ ella:'She', el:'He' } },
  puede: { es:'puede', en:'can' }
};
