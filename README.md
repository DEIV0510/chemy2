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

### Precios y disponibilidad

El catálogo muestra el rango de la colección, de $130.000 a $195.000 COP (`priceRange` en `js/products.js` y el bloque `facts` de `index.html`). Cuando un modelo tenga precio definitivo, ponlo en `price` y reemplaza al rango en su ficha. La disponibilidad y el texto descriptivo también se editan allí. El catálogo refleja los cambios automáticamente.

### Fotografías

Las fotografías suministradas se encuentran en `assets/`. En `js/products.js` cada foto lleva `src` y `name`; si además tiene `color`, aparece en el selector "Elige el lente" de la portada (solo para el primer producto). `cover` indica qué foto abre la tarjeta del catálogo. El modelo RADAR se dejó intencionalmente sin fotografía porque entre los recursos adjuntos no se pudo identificar una imagen inequívoca de ese producto. Mientras tanto la tarjeta muestra una ilustración con tantos lentes como indique `lensCount`. Añade fotos confirmadas en `images` y la ilustración desaparece sola.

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
- Selector de lente en la portada, que cambia la foto y se refleja en la ficha y en el mensaje de WhatsApp.
- Navegación móvil y header que cambia al desplazarse.
- Catálogo renderizado desde un archivo de datos editable.
- Fichas de producto en modal con galería, miniaturas y variante MFRAME.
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
