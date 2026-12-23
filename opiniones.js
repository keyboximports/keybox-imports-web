/*
 * OPINIONES, FOTOS Y TESTIMONIOS DE CLIENTES DE KEYBOX IMPORTS
 * ---------------------------------------------------------
 * Fragmentos textuales de las recomendaciones públicas de la página de
 * Facebook de KeyBox Imports. Si agregas una, copia las palabras tal como
 * las escribió el cliente y no pongas opiniones que no existan.
 *
 * Cuando cambie el número de opiniones en Facebook, actualiza "total" y "fecha".
 */
const OPINIONES = {
  recomienda: 100, // porcentaje que muestra Facebook
  total: 12,
  fecha: "23 de diciembre de 2026",
  enlace: "https://www.facebook.com/KeyBoxImports/reviews/",
  lista: [
    { texto: "mi macbook llegó a tiempo y en excelente estado", nombre: "Frank Luis M.", cuando: "septiembre de 2024" },
    { texto: "todo fue transparente y legal", nombre: "Carlos C.", cuando: "abril de 2023" },
    { texto: "recomendado al 100% desde la capital del carnaval, Cajamarca", nombre: "Frank M.", cuando: "agosto de 2023" },
    { texto: "están todo tiempo dispuestos a aclarar dudas", nombre: "Josmel M.", cuando: "septiembre de 2023" },
    { texto: "Me dieron toda la seguridad que necesitaba", nombre: "Leo C.", cuando: "enero de 2023" },
    { texto: "cumplieron un deseo que tenía", nombre: "Rodrigo A.", cuando: "agosto de 2023" },
    { texto: "productos que exceden positivamente la calidad indicada", nombre: "Art V.", cuando: "junio de 2023" },
    { texto: "Confiable, económica y de calidad sus productos", nombre: "Michael A.", cuando: "abril de 2023" },
    { texto: "la seguridad del producto en todo momento", nombre: "Supremo BPM", cuando: "enero de 2023" },
    { texto: "contenta por el producto y atención", nombre: "Cindy C.", cuando: "noviembre de 2022" },
  ],
};

/*
 * FOTOS DE CLIENTES CON SU EQUIPO (salen de los destacados de Instagram)
 * Para agregar una:
 * 1) Pide permiso al cliente para mostrar su foto en la web.
 * 2) Guarda la foto en assets/clientes/ sin DNI, teléfonos ni direcciones a la vista.
 * 3) Copia una línea y cambia los datos. "nombre", "ancho" y "alto" son opcionales.
 * Si un cliente pide que quites su foto, borra su línea y el archivo.
 */
const CLIENTES = [
  { foto: "assets/clientes/sebastian.webp", nombre: "Sebastián", lugar: "Plaza Norte", equipo: "MacBook Pro 2017", ancho: 479, alto: 560 },
  { foto: "assets/clientes/javier.webp", nombre: "Javier", lugar: "Huancayo", equipo: "MacBook Pro con Touch Bar", ancho: 823, alto: 560 },
  { foto: "assets/clientes/camila.webp", nombre: "Camila", lugar: "Huancayo", equipo: "MacBook Air 2018", ancho: 407, alto: 560 },
  { foto: "assets/clientes/rolando.webp", nombre: "Rolando", lugar: "Huancayo", equipo: "Su cuarta compra", ancho: 687, alto: 552 },
  { foto: "assets/clientes/michael.webp", nombre: "Michael", lugar: "Huancayo", equipo: "MacBook Pro", ancho: 910, alto: 540 },
  { foto: "assets/clientes/juan.webp", nombre: "Juan", lugar: "Huancayo", equipo: "MacBook Pro", ancho: 350, alto: 492 },
  { foto: "assets/clientes/san-borja.webp", nombre: "", lugar: "San Borja", equipo: "MacBook Pro 15″", ancho: 782, alto: 535 },
  { foto: "assets/clientes/jhon.webp", nombre: "Jhon", lugar: "Huancayo", equipo: "MacBook Pro 2018", ancho: 870, alto: 456 },
  { foto: "assets/clientes/fernando.webp", nombre: "Fernando", lugar: "Plaza Norte", equipo: "MacBook Pro M1", ancho: 304, alto: 560 },
  { foto: "assets/clientes/jonatan.webp", nombre: "Jonatan", lugar: "Huancayo", equipo: "MacBook Pro 13″", ancho: 827, alto: 560 },
  { foto: "assets/clientes/mall-del-sur.webp", nombre: "", lugar: "Mall del Sur", equipo: "MacBook Pro 13″", ancho: 570, alto: 560 },
  { foto: "assets/clientes/pareja.webp", nombre: "", lugar: "Plaza Norte", equipo: "MacBook Air 2019", ancho: 929, alto: 482 },
  { foto: "assets/clientes/jorge.webp", nombre: "Jorge", lugar: "Huancayo", equipo: "Su segunda MacBook", ancho: 250, alto: 560 },
  { foto: "assets/clientes/juan-pro.webp", nombre: "Juan", lugar: "Huancayo", equipo: "MacBook Pro 13″", ancho: 720, alto: 461 },
  { foto: "assets/clientes/zeus.webp", nombre: "Zeus", lugar: "Huancayo", equipo: "MacBook Pro 15″", ancho: 550, alto: 560 },
  { foto: "assets/clientes/jean-paul.webp", nombre: "Jean Paul", lugar: "Trujillo", equipo: "MacBook Pro 13″", ancho: 270, alto: 560 },
  { foto: "assets/clientes/frank.webp", nombre: "Frank", lugar: "Huancayo", equipo: "MacBook Pro M1", ancho: 518, alto: 516 },
];

/*
 * TESTIMONIOS DE WHATSAPP (capturas del destacado "Testimonios" de Instagram)
 * Recorta la captura para que no se vean números, apellidos ni fotos de perfil.
 * "texto" lleva lo que dice la captura, para quienes usan lector de pantalla.
 */
const CHATS = [
  { foto: "assets/chats/rodrigo.webp", quien: "Rodrigo, Huancayo", ancho: 760, alto: 804,
    texto: "La verdad no pensaba poder tener una MacBook m1. Gracias a ustedes también por su atención y compresión. Mi hermana también está buscando una MacBook. Y obviamente les recomendaré" },
  { foto: "assets/chats/carlos.webp", quien: "Carlos, Cajamarca", ancho: 760, alto: 359,
    texto: "Amigo llegó perfecto la macbook. La caja no estaba malteada ni nada" },
  { foto: "assets/chats/recomendado.webp", quien: "Cliente de accesorios", ancho: 760, alto: 385,
    texto: "La confianza ya está amigo, no creo dudar de su servicio, recomendado" },
  { foto: "assets/chats/leo.webp", quien: "Leo", ancho: 760, alto: 400,
    texto: "Siiii muchas gracias. Gracias por darme toda la seguridad. Unos capos" },
  { foto: "assets/chats/alexander.webp", quien: "Alexander, Ayacucho", ancho: 760, alto: 339,
    texto: "KEYBOX pregunta qué tal le pareció el producto. Alexander responde: Buenos días, esta excelente el producto." },
  { foto: "assets/chats/tony.webp", quien: "Tony, Chorrillos", ancho: 760, alto: 403,
    texto: "recuerda que compre hace en marzo unos hub multipuertos, quisiera tres mas de esos por favor, los tienes en stock?" },
];
