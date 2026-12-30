# CHEMY — tienda online

Tienda web responsive para CHEMY, construida con HTML, CSS y JavaScript nativos. No necesita instalación de dependencias ni servicios de terceros para mostrar el catálogo y las fichas de producto.

## Ejecutar localmente

1. Descomprime la carpeta `chemy-store`.
2. Abre una terminal dentro de esa carpeta.
3. Inicia un servidor estático, por ejemplo:

   ```bash
   python -m http.server 8080
   ```

4. Visita `http://localhost:8080`.

También puede publicarse como sitio estático en un hosting compatible.

## Configuración comercial antes de publicar

### WhatsApp

Edita `js/config.js` y completa `whatsappNumber` con el número comercial en formato internacional, solo dígitos. Para Colombia, empieza por `57` seguido del número. No incluyas `+`, espacios ni guiones.

### Catálogo y precios

El catálogo activo está en `js/products.js` e incluye PITBOSS, RADAR, MFRAME y BATWOLF. Cada producto usa rutas locales a fotografías existentes en la raíz del proyecto o en `assets/`. Los precios individuales están pendientes de confirmación; por ahora se muestra el rango general informado de $130.000 a $195.000 COP. Con `price` se muestra el precio exacto; si es `null` y hay `priceRange`, el rango; si no, "Consultar precio".

### Fotografías

Las fotografías del catálogo actual están enlazadas desde `js/products.js`. Para añadir nuevas fotos, guarda el archivo en `assets/` y agrega una entrada en `images` con `src` y `name`. `cover` indica cuál abre la tarjeta. Un producto sin fotos muestra una ilustración con tantos lentes como indique `lensCount`.

### Logos

Salen de los dos originales de la marca, recortados sobre transparencia para usarlos encima de negro:

| Archivo | Uso |
|---|---|
| `logo-leon.webp` y `logo-nombre.webp` | Cabecera; el león también en la portada |
| `logo-elegancia.webp` | Sección Nosotros |
| `logo-conecta.webp` | Pie de página |
| `favicon.png`, `apple-touch-icon.png`, `og-chemy.jpg` | Pestaña, icono en el móvil y vista previa al compartir |

### Tipografías

Tektur (títulos) e Instrument Sans (textos), alojadas en `assets/fonts/` con su licencia OFL. No se cargan fuentes de terceros.

### Dominio y SEO

Antes de publicar, sustituye `https://TU-DOMINIO.com` por el dominio definitivo en `sitemap.xml` y `robots.txt`. Ajusta también la descripción Open Graph en `index.html` si se define una campaña o dominio específico.

## Qué está implementado

- Diseño responsive para móvil, tablet y escritorio.
- Selector de lente en la portada, que cambia el color del lente que lleva puesto el león.
- Navegación móvil y header que cambia al desplazarse.
- Catálogo renderizado desde un archivo de datos editable.
- Fichas de producto en modal con galería, miniaturas y variantes.
- Mensajes de WhatsApp personalizados por producto y variante, una vez configurado el número.
- Estados honestos de precio y disponibilidad por confirmar.
- Metadatos SEO básicos, Open Graph, robots y sitemap editable.
- Imágenes adjuntas integradas como archivos locales.
- Respeto por `prefers-reduced-motion`.

## Límites deliberados y requisitos para producción

Esta entrega es una tienda estática de catálogo y captación por WhatsApp. No procesa pagos, no mantiene inventario sincronizado y no incluye un panel administrativo autenticado. Un panel seguro requiere backend, base de datos, autenticación del lado del servidor, autorización por roles, almacenamiento de imágenes y controles de auditoría. No es seguro simular ese panel con una contraseña o rol guardado en JavaScript.

WhatsApp no se puede probar contra el número comercial hasta que se configure. Los precios, stock y datos de envío deben confirmarse antes del lanzamiento. No se afirma autenticidad, certificación ni características adicionales fuera de la información entregada en el brief.

## Pruebas realizadas en esta entrega

- Verificación de que los archivos de recursos existen y que las rutas locales de las imágenes están incluidas.
- Validación de sintaxis JavaScript con Node.js.
- Validación básica del HTML y del XML del sitemap.
- Verificación de estructura responsive y presencia de los identificadores usados por el JavaScript.

No se ejecutaron pruebas de compra real, transacciones, rendimiento en dispositivos físicos, despliegue de producción ni flujo real de WhatsApp: requieren número, precios, dominio y entorno publicados.

Consulta `QA_REPORT.md` para ver exactamente qué validaciones se ejecutaron y cuáles quedaron pendientes.
