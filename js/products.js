/*
 * Catálogo editable de CHEMY.
 * Las rutas son relativas a index.html y corresponden a archivos existentes
 * en el repositorio (raíz o carpeta assets/).
 *
 * Los precios individuales no están definidos: se muestra el rango general
 * informado para la colección hasta que CHEMY confirme el precio de cada modelo.
 */
window.CHEMY_PRODUCTS = [
  {
    id: "pitboss",
    name: "OAKLEY PITBOSS",
    tagline: "ESTILO QUE IMPONE PRESENCIA.",
    description: "Gafa deportiva PITBOSS con lente polarizado y accesorios incluidos.",
    price: null,
    priceRange: { min: 130000, max: 195000 },
    availability: "Consultar disponibilidad",
    badge: "PITBOSS",
    cover: 0,
    images: [
      { src: "assets/pitboss-black.webp", name: "Negro clásico" },
      { src: "assets/pitboss-black-silver.webp", name: "Negro y plata" },
      { src: "assets/pitboss-blue-lens.webp", name: "Lente azul" },
      { src: "assets/pitboss-gray-lens.webp", name: "Lente gris" },
      { src: "assets/pitboss-orange-lens.webp", name: "Lente naranja" },
      { src: "assets/pitboss-gold-detail.webp", name: "Detalle dorado" },
      { src: "assets/pitboss-lifestyle.webp", name: "Vista lifestyle" }
    ],
    features: [
      "Lente polarizado (garantizado según información comercial)",
      "Protección UV400 (garantizada según información comercial)"
    ],
    includes: [
      "Paño marcado",
      "Funda marcada",
      "Líquido de limpieza marcado",
      "Caja marcada",
      "Estuche rígido marcado"
    ]
  },
  {
    id: "radar",
    name: "OAKLEY RADAR",
    tagline: "UN MODELO. DIFERENTES FORMAS DE DESTACAR.",
    description: "Kit deportivo con siete lentes intercambiables, incluido un lente fotocromático que se oscurece con el sol y se aclara en la sombra.",
    price: null,
    priceRange: { min: 130000, max: 195000 },
    availability: "Consultar disponibilidad",
    badge: "7 LENTES INTERCAMBIABLES",
    cover: 0,
    images: [
      { src: "radar-kit.webp", name: "Kit Radar y lentes intercambiables" }
    ],
    features: [
      "7 lentes intercambiables",
      "Incluye lente fotocromático",
      "El lente fotocromático se oscurece al sol y se aclara en la sombra",
      "Marco irrompible (según información comercial)"
    ],
    includes: [
      "Paño de microfibra",
      "Funda de microfibra",
      "Estuche marcado Oakley"
    ]
  },
  {
    id: "mframe",
    name: "OAKLEY MFRAME — 6 LENTES",
    tagline: "PREPARADO PARA CADA MOVIMIENTO.",
    description: "Kit MFRAME con seis lentes, incluido uno fotocromático, y accesorios para complementar el modelo.",
    price: null,
    priceRange: { min: 130000, max: 195000 },
    availability: "Variantes disponibles",
    badge: "6 LENTES",
    cover: 0,
    images: [
      { src: "assets/mframe-full-kit.webp", name: "Kit completo" },
      { src: "assets/mframe-lens-kit.webp", name: "Lentes intercambiables" },
      { src: "assets/mframe-accessories.webp", name: "Accesorios incluidos" }
    ],
    lensCount: 6,
    features: [
      "Marco irrompible (según información comercial)",
      "6 lentes, uno fotocromático",
      "Filtro UV400 anunciado con prueba de UVómetro"
    ],
    includes: [
      "6 lentes intercambiables",
      "Funda de tela",
      "Kit de limpieza, paño y líquido",
      "Strap Oakley",
      "Funda rígida Oakley",
      "Nariguera de repuesto",
      "Caja y folletos"
    ],
    variants: ["Murciélago", "Híbrido", "Strike", "Híbrido S"]
  },
  {
    id: "batwolf",
    name: "OAKLEY BATWOLF",
    tagline: "PRESENCIA Y ESTILO EN CADA ÁNGULO.",
    description: "Modelo BATWOLF presentado en varias opciones de lente. Consulta por WhatsApp los detalles del kit y la disponibilidad.",
    price: null,
    priceRange: { min: 130000, max: 195000 },
    availability: "Consultar precio y disponibilidad",
    badge: "BATWOLF",
    cover: 0,
    images: [
      { src: "batwolf-black.webp", name: "Lente oscuro" },
      { src: "batwolf-blue.webp", name: "Lente azul" },
      { src: "batwolf-blue-angle.webp", name: "Ángulo lateral azul" },
      { src: "batwolf-brown.webp", name: "Lente marrón" },
      { src: "batwolf-clear.webp", name: "Lente claro" },
      { src: "batwolf-orange.webp", name: "Lente naranja" },
      { src: "batwolf-violet-blue.webp", name: "Lente violeta y azul" }
    ],
    features: [
      "Fotografías de distintas opciones de lente",
      "Consulta las características y el contenido del kit antes de comprar"
    ],
    includes: []
  }
];
