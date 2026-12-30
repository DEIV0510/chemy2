# Informe de validación — CHEMY

## Validaciones ejecutadas

| Comprobación | Resultado |
|---|---|
| Análisis sintáctico de `app.js`, `config.js` y `products.js` con Node.js | Correcto |
| Lectura sintáctica del HTML | Correcta |
| Selectores de elementos usados por JavaScript frente a IDs del HTML | Sin referencias ausentes |
| Rutas locales de CSS, JavaScript y recursos | Sin referencias ausentes |
| Rutas de fotografías usadas por el catálogo | Sin referencias ausentes |
| Balance de llaves CSS | Correcto |
| Lectura del XML del sitemap | Correcta |
| Carga de los datos del catálogo | 4 productos configurados: PITBOSS, RADAR, MFRAME y BATWOLF; 4 variantes MFRAME |
| Fotografías vinculadas | 7 PITBOSS, 1 RADAR, 3 MFRAME y 7 BATWOLF; rutas cotejadas con el árbol del repositorio |
| Videos locales | 2 videos incluidos y vinculados a PITBOSS y MFRAME; reproducción manual |
| Integración de detalles comerciales | PITBOSS, RADAR, MFRAME, rango de precios, envíos y garantía agregados |
| Verificación de precio exacto | No configurado; solo se muestra el rango informado de $130.000–$195.000 COP |

## Validaciones no completadas

La ejecución de Chromium/Playwright para inspección visual e interacción fue bloqueada por la política del entorno de ejecución (`ERR_BLOCKED_BY_ADMINISTRATOR`). Por eso no declaro como probados el renderizado real en navegador, el menú en dispositivos físicos ni la apertura efectiva de WhatsApp.

Tampoco se pueden verificar pedidos reales sin configurar el número de WhatsApp, precios y disponibilidad. No existe pasarela de pagos ni persistencia de inventario en esta versión.

## Pendientes antes de publicar

1. Configurar el número de WhatsApp en `js/config.js`.
2. Cargar precios y disponibilidad verificados en `js/products.js`.
3. Asignar el precio individual de cada modelo dentro del rango, cuando quede confirmado.
4. Sustituir el dominio de ejemplo en `sitemap.xml` y `robots.txt`.
5. Confirmar características comerciales y documentación de producto antes de publicarlas.
6. Confirmar precio, disponibilidad, características y contenido del kit BATWOLF antes de ampliar su descripción comercial.
7. Configurar HTTPS y cabeceras de seguridad en el proveedor de hosting.
8. Implementar backend, base de datos y autenticación del servidor si se necesita panel administrativo.


## Corrección de imágenes — 30 de diciembre de 2026

Se corrigió `js/products.js`, que estaba dejando `window.CHEMY_PRODUCTS` como un arreglo vacío. Ahora contiene los cuatro productos y sus galerías, utilizando rutas relativas que corresponden a archivos presentes en el repositorio. También se actualizó este informe y la guía de configuración para eliminar la instrucción obsoleta que indicaba que el catálogo estaba vacío.

La comprobación confirma que los nombres de archivo referenciados existen en el árbol de GitHub. No se ejecutó Chromium en esta sesión, por lo que la inspección visual en navegador y la publicación desplegada siguen pendientes de verificación.


## Reorganización visual del catálogo — 30 de diciembre de 2026

- Se eliminó el tratamiento de tarjeta destacada para el primer producto.
- Los cuatro modelos usan tarjetas de catálogo con estructura y jerarquía consistentes.
- Escritorio y tablet: cuadrícula de dos columnas.
- Móvil: una columna con botones apilados.
- Las fotografías usan `object-fit: contain` para evitar recortes de los productos y sus accesorios.
- La selección de miniaturas se conserva dentro de la ficha modal de cada producto.
- Los botones de WhatsApp y de detalles permanecen conectados al producto correspondiente.

Se verificó el contenido actualizado en GitHub, la presencia de los estilos responsive, el balance de llaves CSS/JavaScript y la conservación de los manejadores de galería y compra. No se ejecutó una prueba visual real en Chromium en esta sesión; el renderizado final debe revisarse después del despliegue.
