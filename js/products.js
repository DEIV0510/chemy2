/*
 * Catálogo editable de CHEMY.
 *
 * price: null muestra "Consultar precio". Pon un número en pesos para publicarlo (ej. 180000).
 * images: cada foto lleva { src, name }. Opcionales:
 *   - color: color del lente. Las fotos con color del PRIMER producto aparecen
 *            en el selector "Elige el lente" de la portada.
 *   - focus: punto de la foto que debe quedar visible al recortarla ("horizontal vertical").
 * cover: posición de la foto que abre la tarjeta del catálogo (0 es la primera).
 * El primer producto de la lista ocupa el espacio destacado del catálogo.
 */
window.CHEMY_PRODUCTS = [
  {
    id: "pitboss",
    name: "Oakley Pitboss",
    tagline: "Estilo que impone presencia.",
    description: "Una silueta deportiva de líneas contundentes, pensada para destacar dentro y fuera de la ruta.",
    price: null,
    availability: "Consultar disponibilidad",
    badge: "Destacado",
    cover: 1,
    images: [
      { src: "assets/pitboss-gold-detail.webp", name: "Negro y dorado", color: "#c8781e", focus: "22% 50%" },
      { src: "assets/pitboss-orange-lens.webp", name: "Lente naranja", color: "#ff4a1c", focus: "62% 50%" },
      { src: "assets/pitboss-blue-lens.webp", name: "Lente azul", color: "#1f45ff", focus: "80% 50%" },
      { src: "assets/pitboss-black-silver.webp", name: "Negro y plata", color: "#aab0b8", focus: "22% 50%" },
      { src: "assets/pitboss-gray-lens.webp", name: "Lente gris", color: "#7d7f9c", focus: "18% 50%" },
      { src: "assets/pitboss-black.webp", name: "Negro", color: "#2b2d33", focus: "30% 50%" },
      { src: "assets/pitboss-lifestyle.webp", name: "Puestas" }
    ],
    features: ["Lente polarizado", "Protección UV400 anunciada"],
    includes: ["Paño", "Funda", "Líquido de limpieza", "Caja", "Estuche rígido"],
    variants: []
  },
  {
    id: "mframe",
    name: "Oakley M-Frame",
    subtitle: "Kit de 6 lentes",
    tagline: "Preparado para cada movimiento.",
    description: "Un kit versátil con diferentes lentes y accesorios para personalizar la experiencia.",
    price: null,
    availability: "Consultar disponibilidad",
    badge: "6 lentes",
    images: [
      { src: "assets/mframe-full-kit.webp", name: "Kit completo" },
      { src: "assets/mframe-lens-kit.webp", name: "Lentes intercambiables" },
      { src: "assets/mframe-accessories.webp", name: "Accesorios" }
    ],
    features: ["6 lentes intercambiables", "Incluye un lente fotocromático", "Protección UV400 anunciada con prueba de UVómetro"],
    includes: ["6 lentes", "Funda de tela", "Kit de limpieza", "Paño", "Líquido", "Strap", "Funda rígida", "Nariguera de repuesto", "Caja", "Folletos"],
    variants: ["Murciélago", "Híbrido", "Strike", "Híbrido S"]
  },
  {
    id: "radar",
    name: "Oakley Radar",
    subtitle: "Kit de 7 lentes",
    tagline: "Un modelo. Diferentes formas de destacar.",
    description: "Un sistema de lentes intercambiables para adaptar el estilo a diferentes condiciones de luz.",
    price: null,
    availability: "Consultar disponibilidad",
    badge: "7 lentes",
    images: [],
    lensCount: 7,
    features: ["7 lentes intercambiables", "Lente fotocromático", "Se oscurece con el sol y se aclara en la sombra"],
    includes: ["7 lentes", "Paño de microfibra", "Funda de microfibra", "Estuche marcado"],
    variants: []
  }
];
