/*
 * CATÁLOGO DE PRODUCTOS DE KEYBOX IMPORTS
 * ---------------------------------------------------------
 * Este archivo lo escribe el panel ("Panel KEYBOX.html"): agrega, edita,
 * oculta o elimina productos desde ahí. Si lo cambias a mano, conserva el
 * formato (comillas dobles, sin comas al final de una lista).
 *
 *  PRODUCTS -> lo que se ve en la web, en ese orden.
 *  OCULTOS  -> productos guardados que no se muestran.
 *
 *  id, category ("macbooks" | "fundas" | "cargadores" | "otros"), name,
 *  condition ("Usado" | "Nuevo"), specs, price, originalPrice (o null),
 *  availability ("disponible" | "pocas" | "consultar"), photos,
 *  cover (foto de la tarjeta), coverFull (true si la portada no está recortada),
 *  coverPhoto (foto que abre la galería, 1 = la primera), idealFor, fits,
 *  page (carpeta de su página propia), details ([["Dato", "Valor"]]), notes.
 *
 * Versión: 2612231715
 */

const PRODUCTS = [
  {
    "id": "macbook-pro-2020-13",
    "category": "macbooks",
    "name": "MacBook Pro 2020 13\"",
    "condition": "Usado",
    "specs": "13\" · Core i7 · 16GB RAM · 512GB SSD",
    "price": 2499,
    "originalPrice": 2999,
    "availability": "disponible",
    "icon": "macbook",
    "cover": "assets/portadas/macbook-pro-2020-13.webp",
    "coverPhoto": 2,
    "idealFor": "Para programar, estudiar y trabajar todos los días",
    "page": "macbook-pro-2020-13/",
    "details": [
      ["Incluye", "Cargador"],
      ["Resolución", "2560 x 1600, Retina"],
      ["Puertos", "4 USB-C (Thunderbolt 3)"],
      ["Touch ID", "Sí, con Touch Bar"],
      ["Carga", "USB-C"],
      ["Peso", "1.4 kg"],
      ["Última versión de macOS", "macOS 26 Tahoe"]
    ],
    "photos": [
      "assets/products/macbook-pro-2020-13-1.webp",
      "assets/products/macbook-pro-2020-13-2.webp",
      "assets/products/macbook-pro-2020-13-3.webp",
      "assets/products/macbook-pro-2020-13-4.webp",
      "assets/products/macbook-pro-2020-13-5.webp",
      "assets/products/macbook-pro-2020-13-6.webp"
    ],
    "badge": ""
  },
  {
    "id": "macbook-pro-2019-16",
    "category": "macbooks",
    "name": "MacBook Pro 2019 16\"",
    "condition": "Usado",
    "specs": "16\" · Core i7 · 16GB RAM · 512GB SSD",
    "price": 2399,
    "originalPrice": 2899,
    "availability": "disponible",
    "icon": "macbook",
    "cover": "assets/portadas/macbook-pro-2019-16.webp",
    "coverPhoto": 2,
    "idealFor": "Para diseño, edición y quien quiere pantalla grande",
    "page": "macbook-pro-2019-16/",
    "details": [
      ["Incluye", "Cargador"],
      ["Resolución", "3072 x 1920, Retina"],
      ["Puertos", "4 USB-C (Thunderbolt 3)"],
      ["Touch ID", "Sí, con Touch Bar"],
      ["Carga", "USB-C"],
      ["Peso", "2 kg"],
      ["Última versión de macOS", "macOS 26 Tahoe"]
    ],
    "photos": [
      "assets/products/macbook-pro-2019-16-1.webp",
      "assets/products/macbook-pro-2019-16-2.webp",
      "assets/products/macbook-pro-2019-16-3.webp",
      "assets/products/macbook-pro-2019-16-4.webp",
      "assets/products/macbook-pro-2019-16-5.webp",
      "assets/products/macbook-pro-2019-16-6.webp",
      "assets/products/macbook-pro-2019-16-7.webp"
    ],
    "badge": ""
  },
  {
    "id": "macbook-air-2017",
    "category": "macbooks",
    "name": "MacBook Air 2017",
    "condition": "Usado",
    "specs": "13\" · Core i5 · 8GB RAM · 128GB SSD",
    "price": 749,
    "originalPrice": 999,
    "availability": "disponible",
    "icon": "macbook",
    "cover": "assets/portadas/macbook-air-2017.webp",
    "coverPhoto": 2,
    "idealFor": "Para tareas y uso básico, al menor precio",
    "page": "macbook-air-2017/",
    "details": [
      ["Incluye", "Cargador"],
      ["Resolución", "1440 x 900"],
      ["Puertos", "2 USB, Thunderbolt 2 y lector SD"],
      ["Touch ID", "No"],
      ["Carga", "MagSafe 2"],
      ["Peso", "1.35 kg"],
      ["Última versión de macOS", "macOS 12 Monterey"]
    ],
    "photos": [
      "assets/products/macbook-air-2017-1.webp",
      "assets/products/macbook-air-2017-2.webp",
      "assets/products/macbook-air-2017-3.webp",
      "assets/products/macbook-air-2017-4.webp",
      "assets/products/macbook-air-2017-5.webp"
    ],
    "badge": ""
  },
  {
    "id": "cepillo-5-en-1",
    "category": "otros",
    "name": "Cepillo multifuncional 5 en 1",
    "condition": "Nuevo",
    "specs": "Negro con rojo o blanco",
    "price": 10,
    "originalPrice": 40,
    "availability": "disponible",
    "icon": "other",
    "cover": "assets/portadas/cepillo-5-en-1.webp",
    "idealFor": "Para limpiar cualquier dispositivo y cuidar tu MacBook",
    "details": [
      ["Incluye", "Cepillo, extractor de teclas, punta metálica, esponja y cepillo fino"],
      ["Extractor", "Solo para teclados mecánicos, no para las teclas de tu MacBook"],
      ["Colores", "Negro con rojo o blanco"]
    ],
    "notes": [
      "Dinos qué color prefieres al enviar tu pedido"
    ],
    "photos": ["assets/products/cepillo-5-en-1-1.webp", "assets/products/cepillo-5-en-1-2.webp"],
    "badge": ""
  },
  {
    "id": "funda-macbook-pro-13",
    "category": "fundas",
    "name": "Funda protectora MacBook Pro 13\"",
    "condition": "Nuevo",
    "specs": "Compatible con MacBook Pro 13\"",
    "price": 40,
    "originalPrice": 70,
    "availability": "disponible",
    "icon": "case",
    "cover": "assets/portadas/funda-macbook-pro-13.webp",
    "fits": "Modelos A1706, A1708, A1989 y A2159",
    "photos": [
      "assets/products/funda-macbook-pro-13-1.webp",
      "assets/products/funda-macbook-pro-13-2.webp",
      "assets/products/funda-macbook-pro-13-3.webp",
      "assets/products/funda-macbook-pro-13-4.webp"
    ],
    "badge": ""
  },
  {
    "id": "funda-macbook-pro-15",
    "category": "fundas",
    "name": "Funda protectora MacBook Pro 15\"",
    "condition": "Nuevo",
    "specs": "Compatible con MacBook Pro 15\"",
    "price": 50,
    "originalPrice": 80,
    "availability": "disponible",
    "icon": "case",
    "cover": "assets/portadas/funda-macbook-pro-15.webp",
    "fits": "Modelos A1707 y A1990",
    "photos": [
      "assets/products/funda-macbook-pro-15-1.webp",
      "assets/products/funda-macbook-pro-15-2.webp",
      "assets/products/funda-macbook-pro-15-3.webp",
      "assets/products/funda-macbook-pro-15-4.webp"
    ],
    "badge": ""
  },
  {
    "id": "cargador-usb-c-61w",
    "category": "cargadores",
    "name": "Cargador USB-C 61W",
    "condition": "Usado",
    "specs": "Compatible con MacBook Air / Pro",
    "price": 169,
    "originalPrice": 199,
    "availability": "disponible",
    "icon": "charger",
    "cover": "assets/portadas/cargador-usb-c-61w.webp",
    "coverPhoto": 3,
    "fits": "MacBook con puerto USB-C",
    "photos": [
      "assets/products/cargador-usb-c-61w-1.webp",
      "assets/products/cargador-usb-c-61w-2.webp",
      "assets/products/cargador-usb-c-61w-3.webp",
      "assets/products/cargador-usb-c-61w-4.webp",
      "assets/products/cargador-usb-c-61w-5.webp"
    ],
    "badge": ""
  },
  {
    "id": "cargador-usb-c-87w",
    "category": "cargadores",
    "name": "Cargador USB-C 87W",
    "condition": "Usado",
    "specs": "Compatible con MacBook Pro",
    "price": 189,
    "originalPrice": 246,
    "availability": "disponible",
    "icon": "charger",
    "cover": "assets/portadas/cargador-usb-c-87w.webp",
    "coverPhoto": 3,
    "fits": "MacBook Pro con puerto USB-C",
    "photos": [
      "assets/products/cargador-usb-c-87w-1.webp",
      "assets/products/cargador-usb-c-87w-2.webp",
      "assets/products/cargador-usb-c-87w-3.webp"
    ],
    "badge": ""
  },
  {
    "id": "teclado-apple",
    "category": "otros",
    "name": "Apple Magic Keyboard",
    "condition": "Usado",
    "specs": "Modelo A1644",
    "price": 199,
    "originalPrice": 399,
    "availability": "disponible",
    "icon": "other",
    "cover": "assets/portadas/teclado-apple.webp",
    "photos": ["assets/products/teclado-apple-1.webp", "assets/products/teclado-apple-2.webp"],
    "badge": ""
  }
];

const OCULTOS = [];

const CATEGORY_LABELS = {
  macbooks: "MacBooks usadas",
  fundas: "Fundas nuevas",
  cargadores: "Cargadores usados",
  otros: "Otros productos",
};

const AVAILABILITY_LABELS = {
  disponible: "Disponible",
  pocas: "Pocas unidades",
  consultar: "Consultar stock",
};
