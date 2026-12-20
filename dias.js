/* =========================================================
   ✏️  ESTE ES EL ARCHIVO QUE TIENES QUE EDITAR
   ---------------------------------------------------------
   - Cambia los textos de cada día por los tuyos.
   - Para poner una foto, guárdala en la carpeta "fotos/"
     con el nombre que indica cada día (dia01.jpg, dia02.jpg…).
     Si la foto no existe, el día se muestra solo con el texto.
   - Puedes usar .jpg, .jpeg, .png o .webp: solo cambia la
     extensión en el campo "foto".
   - Si no quieres foto en un día, pon:  foto: null
   - "tema" cambia el aspecto de ese día y de la web ENTERA cuando
     llega ese día. Opciones:
        "navidad"   -> azul noche, nieve y guirnalda
        "magia"     -> Harry Potter: velas flotantes, casas, pergamino
        "polar"     -> tren nocturno a Navidad, billete dorado
        "acogedor"  -> chimenea, chocolate caliente, tonos cálidos
   - Para poner un VÍDEO, añade  video: "fotos/dia05.mp4"
     (si hay vídeo y foto, la foto sale como portada del vídeo).
   ========================================================= */

const CONFIG = {
  nombre: "Paula",            // aparece en el título
  firma: "Te quiero ♥",       // se muestra al final de cada mensaje
  anio: 2026,                 // año del calendario

  // true  -> puede volver a abrir los días que ya han pasado
  // false -> SOLO puede abrir la casilla del día de hoy
  permitirDiasPasados: true,

  // Para PROBAR en tu ordenador cómo se ve otro día, pon una fecha
  // como "2026-12-10". ⚠️ Déjalo en null antes de subirlo a GitHub.
  fechaSimulada: null,
};

const DIAS = [
  { dia: 1,  tema: "magia", titulo: "Empieza la cuenta atrás",
    mensaje: "No sabes la pechá de currar que me he pegado para hacer esto, encima que pensaba que no me daba tiempo, pero bueno, quería hacerte algo bonito por Navidad y no creo que haya algo más yo que hacerte una página web y poner tantas tonterías que sé que te gustarán jajjaja. Solo puedes abrir las del día, creo que sabes cómo funciona un calendario de estos, pero a este le falta el chocolate la verdad. Te quiero muchoooooo <3",
    foto: "fotos/dia01.jpg" },

  { dia: 2,  tema: "magia", titulo: "El segundo diiiiiia",
    mensaje: "Este es el segundo diiiiiia, hay fotos graciosas la verdad, quiero ver tu cara reaccionando a las demás jajajaj. Ten buen día cari, espero que no te olvides de abrir todos los días ejem",
    foto: "fotos/dia02.jpg" },

  { dia: 3,  tema: "magia", titulo: "Quedan 22 días",
    mensaje: "Hoooola, hoy estamos a día 3, quedan 22 días pa Navidad y todavía no tengo ni tu regalo ni el de nadie. Tengo la cabeza loca y necesito ir al Miramar a por cositas, ya te obligaré a que vengas conmigo jajajajajaj",
    foto: "fotos/dia03.jpg" },

  { dia: 4,  tema: "magia", titulo: "¡Es viernes!",
    mensaje: "Aquí no hay mucho texto cari jajajaj, creo que nos veremos ¿no? Es viernessssss",
    foto: "fotos/dia04.jpg" },

  { dia: 5,  tema: "magia", titulo: "Sábado",
    mensaje: "Hola, por si lo has abierto, aunque no creo siendo sábado y si estamos juntos, no sé yo... con la cabeza que tenemos jajajjaja",
    foto: "fotos/dia05.jpg" },

  { dia: 6,  tema: "magia", titulo: "Domingo",
    mensaje: "Lo mismo que ayer",
    foto: "fotos/dia06.jpg" },

  { dia: 7,  tema: "magia", titulo: "Lunes",
    mensaje: "Lo mismo que mañana",
    foto: "fotos/dia07.jpg" },

  { dia: 8,  tema: "magia", titulo: "¿8 de 8?",
    mensaje: "8 de 8 abiertos? No te lo creees ni tuuuuu jajajaja. Te quiero",
    foto: null },

  { dia: 9,  tema: "magia", titulo: "Vale por…",
    mensaje: "Vale por una peli elegida por ti, sin quejas, sin móvil y con palomitas. Prometido.",
    foto: null },

  { dia: 10, tema: "magia", titulo: "Tres cosas",
    mensaje: "Tres cosas con las que me haces reír: \"Justo lo había pensao\", \"Sí, sí, sí\", \"oooooyeee\"",
    foto: "fotos/dia10.jpg" },

  { dia: 11, tema: "magia", titulo: "Un recuerdo",
    mensaje: "Pre hamburguesita",
    foto: "fotos/dia11.jpg" },

  { dia: 12, tema: "magia", titulo: "Mitad del camino",
    mensaje: "Doce días más y es Navidaaaad.",
    foto: "fotos/dia12.jpg" },

  { dia: 13, tema: "magia", titulo: "Vale por…",
    mensaje: "Vale por un masajee :)",
    foto: "fotos/dia13.jpg" },

  { dia: 14, tema: "magia", titulo: "Es nuestra primera Navidad",
    mensaje: "He pasado un finde bonito contigo, me ha gustado mucho hablar muchas cosasssssss te quiero mucho cari y es nuestra primera navidad juntos :), en esta foto sales preciosa",
    foto: "fotos/dia14.jpg" },

  { dia: 15, tema: "magia", titulo: "Tienes ganas?",
    mensaje: "Prontito nos vamos a sierra nevadaaaaaaa",
    foto: "fotos/dia15.jpg" },

  { dia: 16, tema: "magia", titulo: "A ver si nos echamos fotitos",
    mensaje: "Otro vale pero este por hacernos muchas fotitos, una con la sudadera navideña puede estar muy guaaaay",
    foto: "fotos/dia16.jpg" },

  { dia: 17, tema: "magia", titulo: "17/17",
    mensaje: "17/17 abriendolo y mandandome videos jeje te quieroo",
    foto: null },

  { dia: 18, tema: "magia", titulo: "Nos vemos??",
    mensaje: "nose si nos vemoooos pero gueno, no tengo casi mas fotos, espero poder poner una antes jajajajjaja",
    foto: null },

  { dia: 19, tema: "magia", titulo: "Mi foto fav",
    mensaje: "De todas las fotos que tenemos, esta es muy bonita y la del espejo tambien.",
    foto: "fotos/dia16.jpg" },

  { dia: 20, tema: "magia", titulo: "Si lo abres estando conmigo te debo uno de estos",
    mensaje: "Se que son tus fav pero solo si estas conmigo y lo has abierto ajajjajaja si lo abres en tu casa no vale :)",
    foto: "fotos/dia19.jpg" },

  { dia: 21, tema: "Sierra Nevada", titulo: "Nos vamooooooos en nada",
    mensaje: "No me canso de decirlo que de vd tengo muchas ganas de ir contigo, va a ser un viaje muy bonito aunque nos matemos jajaja ",
    foto: "fotos/sn.jpg" },

  { dia: 22, tema: "magia", titulo: "La vd que me he enganchao ",
    mensaje: "Vale por un capítulo de la serie del barco esa esta to chula la vd ",
    foto: "fotos/barco.jpg" },

  { dia: 23, tema: "magia", titulo: "MAÑANA NOS VEMOSS",
    mensaje: "Mañana es Nochebuena y vamos a estar todos juntos, no tengo foto aqui porque me gustaría poner una después tuya y mia y no tengo ninuna más :(",
    foto: "fotos/dia23.jpg" },

  { dia: 24, tema: "magia", titulo: "Feliz Navidad, mi niña",
    mensaje: "Te quuiero muchísimo cari, me encatnas, me lo paso genial contigo, me rio, me siento como si fuese un niño y siento que contigo puedo ser yo, me entiendes, me respetas, me quieres, me das miles de masajitos incluso cuando duermo para el otro lado, te quiero muchísimo cari, es nuestra primera de muchas navidades juntos te quiero mucho <3 ",
    foto: "fotos/dia24.jpg" },
];
