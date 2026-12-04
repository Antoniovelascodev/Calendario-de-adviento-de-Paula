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
  { dia: 1,  tema: "navidad", titulo: "Empieza la cuenta atrás",
    mensaje: "No sabes la pechá de currar que me he pegado para hacer esto, encima que pensaba que no me daba tiempo, pero bueno, quería hacerte algo bonito por Navidad y no creo que haya algo más yo que hacerte una página web y poner tantas tonterías que sé que te gustarán jajjaja. Solo puedes abrir las del día, creo que sabes cómo funciona un calendario de estos, pero a este le falta el chocolate la verdad. Te quiero muchoooooo <3",
    foto: "fotos/dia01.jpg" },

  { dia: 2,  tema: "magia", titulo: "El segundo diiiiiia",
    mensaje: "Este es el segundo diiiiiia, hay fotos graciosas la verdad, quiero ver tu cara reaccionando a las demás jajajaj. Ten buen día cari, espero que no te olvides de abrir todos los días ejem",
    foto: "fotos/dia02.jpg" },

  { dia: 3,  tema: "polar", titulo: "Quedan 22 días",
    mensaje: "Hoooola, hoy estamos a día 3, quedan 22 días pa Navidad y todavía no tengo ni tu regalo ni el de nadie. Tengo la cabeza loca y necesito ir al Miramar a por cositas, ya te obligaré a que vengas conmigo jajajajajaj",
    foto: "fotos/dia03.jpg" },

  { dia: 4,  tema: "acogedor", titulo: "¡Es viernes!",
    mensaje: "Aquí no hay mucho texto cari jajajaj, creo que nos veremos ¿no? Es viernessssss",
    foto: "fotos/dia04.jpg" },

  { dia: 5,  tema: "magia", titulo: "Sábado",
    mensaje: "Hola, por si lo has abierto, aunque no creo siendo sábado y si estamos juntos, no sé yo... con la cabeza que tenemos jajajjaja",
    foto: "fotos/dia05.jpg" },

  { dia: 6,  tema: "navidad", titulo: "Domingo",
    mensaje: "Lo mismo que ayer",
    foto: "fotos/dia06.jpg" },

  { dia: 7,  tema: "polar", titulo: "Lunes",
    mensaje: "Lo mismo que mañana",
    foto: "fotos/dia07.jpg" },

  { dia: 8,  tema: "magia", titulo: "¿8 de 8?",
    mensaje: "8 de 8 abiertos? No te lo creees ni tuuuuu jajajaja. Te quiero",
    foto: null },

  { dia: 9,  tema: "acogedor", titulo: "Vale por…",
    mensaje: "Vale por una peli elegida por ti, sin quejas, sin móvil y con palomitas. Prometido.",
    foto: "fotos/dia09.jpg" },

  { dia: 10, tema: "navidad", titulo: "Tres cosas",
    mensaje: "Tres cosas que me encantan de ti: cómo te ríes de tus propios chistes, lo cabezota que eres y lo bonito que miras las cosas.",
    foto: "fotos/dia10.jpg" },

  { dia: 11, tema: "magia", titulo: "Un recuerdo",
    mensaje: "Mira esta foto. Yo me acuerdo de exactamente lo que estábamos hablando justo antes. ¿Y tú?",
    foto: "fotos/dia11.jpg" },

  { dia: 12, tema: "polar", titulo: "Mitad del camino",
    mensaje: "¡Ya vamos por la mitad! Doce días más y es Navidad. Contigo hasta esperar es bonito.",
    foto: "fotos/dia12.jpg" },

  { dia: 13, tema: "acogedor", titulo: "Vale por…",
    mensaje: "Vale por un masaje de 20 minutos (con cronómetro, que te conozco).",
    foto: "fotos/dia13.jpg" },

  { dia: 14, tema: "magia", titulo: "Lo que quiero contigo",
    mensaje: "Quiero muchos más diciembres así. Viajes, domingos tontos, cenas que se nos queman. Todo contigo.",
    foto: "fotos/dia14.jpg" },

  { dia: 15, tema: "navidad", titulo: "Una pregunta",
    mensaje: "Si pudiéramos irnos mañana a cualquier sitio del mundo, ¿dónde sería? Respóndeme hoy, que lo apunto 📝",
    foto: "fotos/dia15.jpg" },

  { dia: 16, tema: "polar", titulo: "Cosas pequeñas",
    mensaje: "Lo que más me gusta no son los planes grandes. Es cuando me mandas un audio random o me guardas el último trozo de algo.",
    foto: "fotos/dia16.jpg" },

  { dia: 17, tema: "magia", titulo: "Vale por…",
    mensaje: "Vale por una cita de las de antes: me arreglo, te recojo y te llevo a cenar.",
    foto: "fotos/dia17.jpg" },

  { dia: 18, tema: "acogedor", titulo: "Orgulloso",
    mensaje: "Estoy muy orgulloso de ti. De todo lo que has hecho este año y de cómo lo has hecho.",
    foto: "fotos/dia18.jpg" },

  { dia: 19, tema: "polar", titulo: "Nuestra foto",
    mensaje: "De todas las fotos que tenemos, esta es de las que más me gustan. Salimos tal cual somos.",
    foto: "fotos/dia19.jpg" },

  { dia: 20, tema: "magia", titulo: "Chocolate caliente",
    mensaje: "Hoy toca manta, chocolate caliente y una peli navideña. Yo pongo el chocolate.",
    foto: "fotos/dia20.jpg" },

  { dia: 21, tema: "navidad", titulo: "La noche más larga",
    mensaje: "Hoy es la noche más larga del año. Mejor, así tengo más tiempo para estar contigo.",
    foto: "fotos/dia21.jpg" },

  { dia: 22, tema: "polar", titulo: "Vale por…",
    mensaje: "Vale por un 'tienes razón' sin discutir. Úsalo con cabeza, que solo hay uno 😂",
    foto: "fotos/dia22.jpg" },

  { dia: 23, tema: "acogedor", titulo: "Casi, casi",
    mensaje: "Mañana es Nochebuena. Gracias por hacer que este diciembre haya sido tan especial.",
    foto: "fotos/dia23.jpg" },

  { dia: 24, tema: "navidad", titulo: "Feliz Navidad, mi amor",
    mensaje: "Llegamos al último día. Te quiero muchísimo, Paula. Mi regalo favorito de este año (y de todos) eres tú. ¡Feliz Navidad! 🎄",
    foto: "fotos/dia24.jpg" },
];
