# GOLDEN.

## Descripción del proyecto

GOLDEN. es una tienda online de cosmética coreana que propone el cuidado de la piel como un ritual personal. Su identidad visual combina una estética minimalista y editorial con una navegación sencilla e intuitiva.

## PEC 5 — Añadiendo interacción

En esta PEC se continúa el proyecto desarrollado en la PEC 4, incorporando JavaScript para mejorar la experiencia de usuario y conectar el diseño visual con diferentes comportamientos interactivos.

Se mantiene la identidad visual, la paleta cromática, la tipografía Manrope y la estructura del proyecto anterior.

## Tecnologías utilizadas

- HTML5.
- CSS3.
- Flexbox y CSS Grid.
- Sass (SCSS).
- JavaScript.
- LocalStorage.
- Figma.
- Visual Studio Code.
- Git y GitHub.

## Páginas del proyecto

| Página | Archivo |
| --- | --- |
| Home | index.html |
| Tienda | tienda.html |
| Producto | producto.html |
| Carrito | carrito.html |
| Checkout | checkout.html |

## Interacciones implementadas

| Interacción | Página | Funcionamiento |
| --- | --- | --- |
| Menú hamburguesa | Navegación | Permite mostrar y ocultar el menú en dispositivos móviles. |
| Slider | Home | Permite cambiar entre tres banners mediante flechas e indicadores, actualizando las imágenes y los textos. |
| Filtros desplegables | Tienda | Permite mostrar y ocultar el panel de filtros en móvil. |
| Filtrado de productos | Tienda | Filtra los productos según la categoría y marca seleccionadas. |
| Buscador global | Navegación y Tienda | Permite buscar productos por nombre o marca desde las diferentes páginas. |
| Mensaje sin resultados | Tienda | Informa al usuario cuando no existen productos que coincidan con su búsqueda. |
| Sistema de favoritos | Tienda y Producto | Permite guardar y eliminar productos favoritos mediante LocalStorage. |
| Consulta de favoritos | Navegación y Tienda | Muestra los productos guardados al pulsar el corazón de la cabecera. |
| Galería de imágenes | Producto | Cambia la imagen principal al seleccionar una miniatura. |
| Lightbox | Producto | Permite ampliar la fotografía del producto. |
| Acordeones | Producto | Muestra y oculta los apartados de información. |
| Selector de cantidad | Producto | Modifica las unidades y actualiza el precio. |
| Añadir al carrito | Producto | Almacena las unidades seleccionadas mediante LocalStorage. |
| Gestión del carrito | Carrito | Permite modificar cantidades y eliminar productos. |
| Resumen dinámico | Carrito | Actualiza los precios, subtotal, descuento y total de compra. |
| Contador de productos | Cabecera | Muestra las unidades almacenadas en el carrito. |
| Código promocional | Carrito | Valida el código GOLDEN10 y aplica un descuento del 10 %. |
| Resumen de compra | Checkout | Recupera los productos, cantidades y descuento almacenados. |
| Validación de formularios | Checkout | Comprueba los campos obligatorios y evita finalizar una compra con el carrito vacío. |
| Confirmación de pedido | Checkout | Muestra una ventana de confirmación y elimina los productos y la promoción del carrito. |
| Newsletter | Footer | Valida el correo electrónico y muestra un mensaje de suscripción. |

## Organización de JavaScript

El código JavaScript se encuentra separado del HTML en archivos externos, organizados según su funcionalidad.

- interacciones.js: menú responsive, slider, filtros, buscador y galería.
- lightbox.js: ampliación de fotografías.
- acordeones.js: información desplegable del producto.
- cantidad.js: selección de unidades y actualización del precio.
- carrito.js: gestión de productos, código promocional y cálculo de importes.
- checkout.js: resumen de compra, recuperación del descuento y confirmación del pedido.
- contador.js: contador de productos del carrito.
- newsletter.js: gestión del formulario de suscripción.
- favoritos.js: gestión y almacenamiento de productos favoritos.

Durante el desarrollo se han utilizado conceptos trabajados en clase:

- Selección de elementos del DOM.
- Variables y constantes.
- Funciones.
- Eventos de usuario.
- Condicionales.
- Arrays.
- Manipulación de clases.
- Actualización dinámica del contenido.
- Creación dinámica de elementos HTML.
- Almacenamiento local.
- Validación de formularios.
- Funciones autoejecutables (IIFE).
- Modo estricto de JavaScript.

Las interacciones se gestionan mediante archivos externos y eventos con addEventListener, evitando incorporar eventos JavaScript directamente en las etiquetas HTML.

## Bloques completados respecto a la PEC 4

Se han desarrollado los siguientes bloques interactivos pendientes de la entrega anterior:

1. Slider del banner principal.
2. Filtros y buscador de productos.
3. Sistema de favoritos.
4. Selector de cantidades, gestión del carrito, contador y actualización de precios.
5. Aplicación del código promocional.
6. Formulario de checkout y proceso de compra.
7. Formulario de newsletter.

Además, se han incorporado la galería interactiva, el lightbox, los acordeones y los mensajes de respuesta al usuario.

También se ha trabajado en la adaptación responsive de las páginas y en la organización del código.

## Almacenamiento local

Se utiliza LocalStorage para conservar determinada información durante la navegación:

- golden-carrito: productos y cantidades seleccionadas.
- golden-favoritos: productos guardados como favoritos.
- golden-promocion: código promocional aplicado al pedido.

Esto permite mantener la información al cambiar de página o recargar el navegador.

Al finalizar la compra, se vacía el carrito y se elimina el código promocional aplicado.

## Código promocional

Para comprobar el funcionamiento del sistema de descuentos se ha incorporado el código:

**GOLDEN10**

Este código aplica un descuento del 10 % sobre el subtotal del pedido.

El descuento se recalcula al modificar las cantidades del carrito y se conserva al pasar al checkout.

Si el usuario introduce un código incorrecto, se muestra un mensaje informativo.

## Diseño responsive

La web utiliza Flexbox, CSS Grid y media queries para adaptar su estructura a diferentes tamaños de pantalla.

Se mantiene la identidad visual del proyecto tanto en escritorio como en dispositivos móviles, reorganizando los elementos según el espacio disponible.

Las interacciones se han integrado respetando la paleta cromática, la tipografía y los componentes visuales de GOLDEN.

## Flujo de navegación y compra

```mermaid
flowchart TD
    A[Home] --> B[Tienda]
    A --> C[Buscador global]
    C --> B
    B --> D[Ficha de producto]
    B --> E[Guardar favoritos]
    D --> E
    E --> F[Mis favoritos]
    F --> B
    D --> G[Seleccionar cantidad]
    G --> H[Carrito]
    H --> I[Aplicar código promocional]
    I --> H
    H --> J[Checkout]
    J --> K{Formulario válido y carrito con productos}
    K -->|No| J
    K -->|Sí| L[Confirmación del pedido]
    L --> M[Vaciar carrito y eliminar promoción]
    M --> A
```

## Estructura del proyecto

- Archivos HTML: estructura y contenido.
- css/: hojas de estilo.
- scss/: variables, componentes y diseño responsive.
- js/: funcionalidades e interacciones.
- img/: imágenes, banners e iconos.
- fonts/: tipografía Manrope.

## Visualización del proyecto

Para visualizar correctamente el proyecto, se puede utilizar un servidor local.

Desde la terminal de Visual Studio Code:

```bash
python3 -m http.server 8000
```

Abrir en el navegador:

http://localhost:8000/index.html

Para comprobar las funcionalidades del carrito, los favoritos y el código promocional, se recomienda navegar mediante el servidor local.

## Diseño de referencia

[Diseño de GOLDEN en Figma](https://www.figma.com/design/WqtKEZPokvGzIDdZXVrjK9/Ecommerce-Golden?node-id=29-312)

## Conclusiones

El desarrollo de la PEC 5 ha permitido transformar la maquetación estática de la PEC 4 en una experiencia interactiva, aplicando los conocimientos adquiridos sobre JavaScript y manipulación del DOM.

Las interacciones incorporadas buscan mejorar la navegación, facilitar la búsqueda y selección de productos, personalizar la experiencia mediante favoritos y representar el proceso de compra de una tienda online.

Durante el desarrollo se han realizado pruebas en el navegador y correcciones relacionadas con la estructura HTML, los estilos y la conexión entre las diferentes funcionalidades.

## Alcance del proyecto

GOLDEN. es un prototipo académico de comercio electrónico desarrollado mediante tecnologías front-end.

El proceso de compra, el código promocional y la suscripción al newsletter tienen una finalidad demostrativa. No se realizan transacciones, cobros ni suscripciones reales.

## Autora

Ariana Ayala Muñoz

PEC 5 — Añadiendo interacción

## Ajustes de auditoría PageSpeed Insights (22/12/2026)

Informe de partida: https://pagespeed.web.dev/analysis/https-arianaam510-dev-github-io-GOLDEN/e65cu85hkrf2k41ec7uni6?form_factor=desktop

- Inicio, escritorio: rendimiento 99, accesibilidad 90, buenas prácticas 100, SEO 91.
- Inicio, móvil: rendimiento 89, accesibilidad 90, buenas prácticas 100, SEO 91.
- Problemas: uso de JPG/PNG pese a existir WebP, prioridad del banner, fuentes, tamaño de los indicadores y contraste de los nombres de marca, falta de metadescripción.

### Apoyo de IA y cambios realizados

ChatGPT se utilizó como apoyo para revisar el diagnóstico y proponer y aplicar cambios concretos sobre el proyecto existente. Solicitud de trabajo: corregir en bloque los avisos de PageSpeed, conservando el diseño y las interacciones. Los cambios asistidos se identifican con comentarios en el código:
- HTML de las cinco páginas: metadescripciones específicas, picture con source WebP y alternativa original, dimensiones de imágenes rasterizadas y carga diferida de imágenes secundarias. El banner inicial tiene fetchpriority="high" y no usa lazy loading.
- CSS y Sass: font-display: swap, áreas pulsables de 28 px para los indicadores conservando su apariencia, mayor contraste de las marcas y ajustes de selectores para los nuevos contenedores de imágenes.
- JS: sincronización de las fuentes WebP del banner y de la galería; uso de currentSrc en el lightbox.
- Se mantienen las funcionalidades existentes y no se incorporan frameworks, backend ni pagos reales.

La nueva auditoría de Lighthouse y la validación W3C deben realizarse después de publicar los cambios. Las puntuaciones indicadas son previas a la actualización. Antes de entregar, la autora debe revisar, comprender y poder explicar estos ajustes, consultar al profesor sobre las partes asistidas por IA y documentarlas también en la memoria.

### Comprobaciones de esta copia

Se revisaron las referencias locales y las dimensiones de las 22 etiquetas picture, las metadescripciones de las cinco páginas y la sintaxis de los scripts con Node. Se realizaron pruebas de lógica simulada de cambio de fuente del carrusel, galería y ampliación de imagen; no sustituyen una prueba de navegador real. Los siete archivos rasterizados de la página de inicio suman 1.608.063 bytes en los formatos de partida y 100.622 bytes en sus versiones WebP (reducción del 93,7 % del peso de esos archivos, no del sitio completo). Pendientes: verificación visual y de interacciones en navegador, W3C y nueva auditoría de Lighthouse.


## Validación HTML y CSS (24/12/2026)

Ante la interrupción del validador web de W3C, se utilizó Nu HTML Checker 26.12.22 de forma local. El diagnóstico inicial fue de 17 errores y 2 advertencias en los cinco HTML, y 0 errores en los seis CSS.

Con ayuda de ChatGPT (solicitud de corrección en bloque del diagnóstico), se normalizaron los nombres de las imágenes con espacios y se actualizaron sus rutas HTML y JS; se corrigieron los encabezados del carrito y los contenedores de maquetación de la ficha de producto. Los cambios conservan los mismos recursos gráficos y estilos visuales. Se debe revisar la versión publicada y documentar estas modificaciones asistidas por IA en la memoria, con la aprobación del profesor en los términos exigidos en el proyecto final.

Revalidación de la copia corregida: 0 errores y 0 advertencias en los cinco archivos HTML, 0 errores ni advertencias en los seis CSS y sintaxis válida en los nueve scripts JavaScript. No se detectaron referencias locales rotas en los HTML. Queda pendiente la comprobación visual en los navegadores requeridos de la versión publicada.


## Revisión de la rúbrica de evaluación (24/12/2026)

En la versión auditada anterior, la página de inicio obtuvo 100/100/100/100 en escritorio y 99/100/100/100 en móvil (rendimiento, accesibilidad, buenas prácticas, SEO): https://pagespeed.web.dev/analysis/https-arianaam510-dev-github-io-GOLDEN/v9l1zp8povzsm7ddobzf3g?form_factor=mobile. Son resultados de esa revisión, no una medición de todos los archivos ni de esta última actualización.

Solicitud a ChatGPT: revisar las capturas de la rúbrica de Classroom y corregir en bloque los requisitos pendientes sin rediseñar la web ni añadir backend. Cambios asistidos:

- Open Graph específico por página, URL e imagen de vista previa y favicon a partir del logotipo original.
- Atributos title en enlaces y botones, incluidos los botones de favoritos generados desde JavaScript; etiquetas asociadas al buscador y al código promocional. Listas semánticas en el menú y los filtros.
- Atributos action y method en los siete formularios; los manejadores de JavaScript impiden el envío real. Los botones de envío sólo se habilitan cuando su manejador simulado está preparado. No se conectan servicios ni backend.
- Reducción de los cuatro JPG/WebP que superaban los 2000 px. Fuentes WebP con media query de 767 px y alternativas en tamaño adecuado cuando reducen peso, manteniendo JPG/PNG de respaldo; las imágenes pequeñas reutilizan su WebP y los iconos SVG se mantienen vectoriales. El carrusel y la galería sincronizan las fuentes, y la ampliación utiliza la imagen de mayor resolución.
- Estados hover/active y foco visible en CSS y Sass; la acción de añadir al carrito utiliza un botón semántico y conserva el almacenamiento y la navegación. Se identificaron manejadores por nombre en las interacciones principales.

Comprobaciones locales con Nu HTML Checker 26.12.22: cero errores y advertencias en los cinco HTML y los seis CSS. Verificación de sintaxis de JavaScript con Node, atributos, rutas de recursos, pesos y dimensiones de imágenes; pruebas simuladas de la lógica del carrusel, galería, cantidades y almacenamiento/navegación del carrito. No se ha realizado una prueba visual completa ni una nueva medición de Lighthouse de esta versión: quedan pendientes la comprobación en navegador, dispositivos físicos y navegadores exigidos por CEI, y la confirmación del profesor de las partes asistidas por IA.

## Comprobación final de la rúbrica (30/12/2026)

Revisión asistida por ChatGPT a partir de la rúbrica de Classroom y de la versión publicada en el commit `ca6ab07`. Solicitud: auditar los requisitos pendientes, conservar la identidad y maquetación y corregir los problemas detectados.

- Colores centralizados en Custom Properties, incluidos los grises y fondos transparentes; medidas CSS en unidades relativas (rem, em, vw, vh y porcentajes), manteniendo los breakpoints en px. Se conservan las dimensiones a tamaño de fuente de 16 px.
- SVG reutilizables mediante un sprite con tres símbolos originales de la cabecera. Los enlaces mantienen nombres accesibles.
- Transiciones limitadas a propiedades concretas; se corrige la aparición de «Explorar» al pasar sobre las categorías y se respeta la preferencia de movimiento reducido. El beige usado detrás de texto blanco se oscurece para aumentar el contraste (de aproximadamente 3,73:1 a 5,40:1).
- Manejadores de eventos identificados por nombre, ampliación de fotografías sólo cuando se solicita y acción para compartir la ficha mediante la función nativa o copia del enlace.

### Pruebas sobre la copia final

- Chromium: 35 comprobaciones (las cinco páginas a 320, 390, 768, 1024, 1440, 1920 y 2560 px de anchura). No se detectaron desbordamientos laterales, imágenes fallidas, errores de JavaScript o respuestas HTTP de error.
- Pruebas interactivas: menú móvil, carrusel, newsletter simulado, filtros, favoritos, galería y ampliación, compartir (alternativa de copia), cantidades, almacenamiento y navegación al carrito, promoción GOLDEN10, cálculo del total en checkout y confirmación de pedido simulada. Sin errores de JavaScript detectados.
- Comprobación estática: cinco títulos únicos y un H1 en cada HTML, enlaces con href y title, siete formularios con action/method, campos etiquetados, metaetiquetas Open Graph, sin anidamiento de enlaces y botones ni eventos HTML intrusivos. Sintaxis de los nueve JS comprobada con Node.
- 50 archivos rasterizados inspeccionados: ninguno supera 2000 px por lado ni 900 KB; el mayor pesa 601.283 bytes. Los iconos de cabecera se reutilizan con SVG symbol/use.
- Recuento orientativo de selectores en las seis hojas CSS: 342 de 360 (95 %) sin selectores ID; las medidas con unidad de longitud de las declaraciones son relativas en el código revisado. No se usa !important ni transition: all.

La revisión se realizó localmente; no sustituye la evaluación oficial ni el test en dispositivos físicos o Safari. No se ha medido Lighthouse ni ejecutado de nuevo el validador Nu tras estos cambios; los resultados anteriores corresponden a otra versión. La nomenclatura CSS descriptiva existente se mantiene sin migración integral a BEM. GOLDEN conserva su alcance de prototipo: no incorpora pagos, suscripciones ni pedidos reales. La autora debe revisar el código y documentar el apoyo de IA en la memoria conforme a las indicaciones del profesor.
