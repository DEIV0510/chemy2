/*
 * Catálogo editable de CHEMY.
 *
 * La lista está vacía a propósito: mientras no haya productos, la página muestra
 * el aviso "La colección está en camino". Copia este modelo por cada producto y
 * usa solo artículos y fotos con marca propia o sin marcas ajenas.
 *
 *  {
 *    id: "identificador-corto",
 *    name: "Nombre del modelo",
 *    subtitle: "",                    // opcional, ej. "Kit de 3 lentes"
 *    tagline: "Frase corta del modelo.",
 *    description: "Descripción de una o dos líneas.",
 *    price: null,                     // precio exacto en pesos, ej. 180000
 *    availability: "Disponibilidad por confirmar",
 *    badge: "Destacado",              // opcional
 *    cover: 0,                        // foto que abre la tarjeta (0 es la primera)
 *    images: [
 *      { src: "assets/foto.webp", name: "Lente naranja", color: "#ff4a1c" }
 *    ],
 *    lensCount: 6,                    // sin fotos: lentes que dibuja la ilustración
 *    features: ["Característica"],
 *    includes: ["Estuche"],
 *    variants: []                     // opcional: opciones para elegir en la ficha
 *  }
 *
 * priceRange: { min, max } es opcional y se muestra mientras price sea null.
 * El primer producto de la lista ocupa el espacio destacado del catálogo.
 */
window.CHEMY_PRODUCTS = [];
