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
| Carga de los datos del catálogo | 3 productos cargados; 4 variantes MFRAME |

## Validaciones no completadas

La ejecución de Chromium/Playwright para inspección visual e interacción fue bloqueada por la política del entorno de ejecución (`ERR_BLOCKED_BY_ADMINISTRATOR`). Por eso no declaro como probados el renderizado real en navegador, el menú en dispositivos físicos ni la apertura efectiva de WhatsApp.

Tampoco se pueden verificar pedidos reales sin configurar el número de WhatsApp, precios y disponibilidad. No existe pasarela de pagos ni persistencia de inventario en esta versión.

## Pendientes antes de publicar

1. Configurar el número de WhatsApp en `js/config.js`.
2. Cargar precios y disponibilidad verificados en `js/products.js`.
3. Añadir fotografía inequívoca del modelo RADAR.
4. Sustituir el dominio de ejemplo en `sitemap.xml` y `robots.txt`.
5. Confirmar características comerciales y documentación de producto antes de publicarlas.
6. Configurar HTTPS y cabeceras de seguridad en el proveedor de hosting.
7. Implementar backend, base de datos y autenticación del servidor si se necesita panel administrativo.
