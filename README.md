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

El catálogo muestra el rango comercial informado de **$130.000 a $195.000 COP**. El precio individual de cada modelo sigue pendiente; edita `js/products.js` para asignarlo en `price` cuando esté confirmado. La disponibilidad y los textos también se editan allí. El catálogo refleja los cambios automáticamente.

### Información comercial incluida

Se integraron las descripciones suministradas para PITBOSS, RADAR y MFRAME; el envío a todo Colombia; la garantía anunciada de 6 meses (con nota para consultar condiciones); y la información de lentes fotocromáticos Transitions cuando aplique. Las afirmaciones de UV400, polarización, prueba con UVómetro, calidad y resistencia se presentan según la información comercial entregada por CHEMY y no se han verificado de forma independiente.

### Fotografías

Las fotografías suministradas se encuentran en `assets/`. Se agregó una imagen del kit RADAR y se organizó una galería independiente para BATWOLF, identificado por la inscripción visible en la varilla de las nuevas fotografías. Las fotos duplicadas se omitieron para evitar repeticiones. También se añadieron los videos adjuntos a las fichas PITBOSS y MFRAME; se reproducen manualmente y no se descargan hasta abrir la ficha.

### Dominio y SEO

Antes de publicar, sustituye `https://TU-DOMINIO.com` por el dominio definitivo en `sitemap.xml` y `robots.txt`. Ajusta también la descripción Open Graph en `index.html` si se define una campaña o dominio específico.

## Qué está implementado

- Diseño responsive para móvil, tablet y escritorio.
- Pantalla de carga breve con salida de seguridad.
- Navegación móvil y header que cambia al desplazarse.
- Catálogo renderizado desde un archivo de datos editable.
- Fichas de producto en modal con galería y miniaturas para PITBOSS, RADAR, MFRAME y BATWOLF.
- Videos de producto bajo demanda en las fichas PITBOSS y MFRAME.
- Selección de variantes MFRAME y mensajes de WhatsApp personalizados por producto y variante, una vez configurado el número.
- Estados honestos de precio y disponibilidad por confirmar.
- Metadatos SEO básicos, Open Graph, robots y sitemap editable.
- Imágenes adjuntas integradas como archivos locales.
- Respeto por `prefers-reduced-motion`.

## Límites deliberados y requisitos para producción

Esta entrega es una tienda estática de catálogo y captación por WhatsApp. No procesa pagos, no mantiene inventario sincronizado y no incluye un panel administrativo autenticado. Un panel seguro requiere backend, base de datos, autenticación del lado del servidor, autorización por roles, almacenamiento de imágenes y controles de auditoría. No es seguro simular ese panel con una contraseña o rol guardado en JavaScript.

WhatsApp no se puede probar contra el número comercial hasta que se configure. Los precios, stock y datos de envío deben confirmarse antes del lanzamiento. No se ha verificado de forma independiente la autenticidad, certificación ni resistencia de los productos. Las afirmaciones comerciales visibles corresponden a la información suministrada por CHEMY y deben respaldarse con la documentación correspondiente.

## Pruebas realizadas en esta entrega

- Verificación de que los archivos de recursos existen y que las rutas locales de las imágenes están incluidas.
- Validación de sintaxis JavaScript con Node.js.
- Validación básica del HTML y del XML del sitemap.
- Verificación de estructura responsive y presencia de los identificadores usados por el JavaScript.

No se ejecutaron pruebas de compra real, transacciones, rendimiento en dispositivos físicos, despliegue de producción ni flujo real de WhatsApp: requieren número, precios, dominio y entorno publicados.

Consulta `QA_REPORT.md` para ver exactamente qué validaciones se ejecutaron y cuáles quedaron pendientes.
