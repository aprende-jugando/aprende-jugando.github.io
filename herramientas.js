// LISTA DE HERRAMIENTAS DE LA WEB
// Para añadir una: 1) sube su carpeta (con un index.html dentro) junto a este archivo,
// 2) copia un bloque { ... }, pégalo debajo y cambia los textos.
// Con 4 o más herramientas aparecen solos el buscador y los filtros por tema.
const HERRAMIENTAS = [
  {
    nombre: "Ruta de la IA",
    tema: "Aprender",
    enlace: "ruta-de-la-ia/index.html",
    descarga: "Ruta de la IA.html", // nombre del archivo al descargarlo; quita esta línea si no se puede descargar
    autor: "Zibert",
    imagen: "imagenes/ruta-de-la-ia.png", // 1200 x 630; opcional
    resumen: "Un juego para que niños y niñas aprendan a usar la inteligencia artificial con cabeza, acompañados de un adulto.",
    aviso: "Se juega siempre con un adulto, nunca a solas.", // opcional; sale destacado
    datos: [
      ["Para quién", "De 8 a 14 años, con tres niveles según la edad"],
      ["Idiomas", "Español, català, English y français"],
      ["Qué se aprende", "A pedir bien las cosas a una IA, a proteger los datos personales y a revisar el resultado"],
      ["Cómo es", "Misiones cortas con Tuerca, el robot, y rondas para crear de verdad: un animal inventado, la portada de un cuento o un vídeo"],
      ["Hace falta un adulto", "Sí, durante todo el juego. Las webs externas de los talleres, como Gemini, Canva o CapCut, y sus cuentas las maneja el adulto"],
      ["Si la descargas", "Es un solo archivo. Ábrelo con doble clic en el ordenador; el juego va sin internet; las webs de los talleres, no"],
      ["Qué guarda", "El apodo, el dibujo, la edad elegida, el idioma, el avance, los puntos, lo que se compra con ellos (sin dinero real) y lo que se escribe en el juego, solo en el navegador del dispositivo. La partida se puede guardar en un archivo para seguir en otro"]
    ]
  },
  {
    nombre: "¡Empuja, Nuez!",
    tema: "Jugar",
    enlace: "empuja-nuez/index.html",
    descarga: "Empuja Nuez.html",
    autor: "Zibert",
    resumen: "Un juego de puzles: empuja cajas, tapa el agua y gira puertas para llevar a la ardilla Nuez a su madriguera.",
    datos: [
      ["Cómo es", "50 niveles en diez mundos, de fácil a difícil. Con las estrellas se ganan puntos para vestir a Nuez, sin dinero. Si te atascas, el juego te enseña la solución"],
      ["Idiomas", "Español, català, English y français"],
      ["Internet", "Funciona sin internet. Es un solo archivo: descárgalo y ábrelo con doble clic en el ordenador. Solo se conecta si pulsas «Buscar versión nueva»"],
      ["Jugadores", "Hasta 12 en el mismo dispositivo, cada uno con su partida"],
      ["Qué guarda", "El idioma, el nombre o apodo, el color elegido, los niveles hechos y las cosas de la tienda, solo en el navegador del dispositivo. La partida se puede guardar en un archivo"],
      ["Condiciones", "Se puede jugar, descargar y compartir gratis y sin cambios, diciendo que lo ha creado Zibert"]
    ]
  },
  {
    nombre: "Tuerca vuelve a casa",
    tema: "Jugar",
    enlace: "tuerca/index.html",
    descarga: "Tuerca vuelve a casa.html",
    autor: "Zibert",
    imagen: "imagenes/tuerca.png",
    resumen: "Un juego de lógica: planifica la ruta del robot Tuerca con pocas órdenes y llévalo a casa.",
    aviso: "Se juega con un adulto al lado.",
    datos: [
      ["Cómo es", "50 retos en cinco partes, de fácil a difícil, con pistas por si te atascas. Cada reto da puntos para vestir a Tuerca en su tienda, siempre sin dinero real"],
      ["Qué se practica", "A pensar un plan antes de actuar, a repetir órdenes y a corregir los fallos"],
      ["Idiomas", "Español, català, English y français"],
      ["Internet", "No hace falta, salvo si pulsas «Buscar versión nueva». Es un solo archivo: descárgalo y ábrelo con doble clic en el ordenador"],
      ["Jugadores", "Hasta 12 en el mismo dispositivo, cada uno con su partida"],
      ["Qué guarda", "El idioma, el nombre o apodo, el color del gorro, las estrellas, los fallos y pistas de cada reto, los puntos y lo que se consigue con ellos, solo en el navegador del dispositivo. La partida se puede guardar en un archivo"],
      ["Condiciones", "Se puede jugar, descargar y compartir gratis y sin cambios, diciendo que lo ha creado Zibert"]
    ]
  }
];
