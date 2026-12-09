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
| Home | Index.html |
| Tienda | tienda.html |
| Producto | producto.html |
| Carrito | carrito.html |
| Checkout | checkout.html |

## Interacciones implementadas

| Interacción | Página | Funcionamiento |
| --- | --- | --- |
| Menú hamburguesa | Navegación | Permite mostrar y ocultar el menú en dispositivos móviles. |
| Slider | Home | Permite cambiar entre tres banners mediante flechas e indicadores. |
| Filtros desplegables | Tienda | Permite mostrar y ocultar el panel de filtros en móvil. |
| Filtrado de productos | Tienda | Filtra los productos según la categoría y marca seleccionadas. |
| Galería de imágenes | Producto | Cambia la imagen principal al seleccionar una miniatura. |
| Lightbox | Producto | Permite ampliar la fotografía del producto. |
| Acordeones | Producto | Muestra y oculta los apartados de información. |
| Selector de cantidad | Producto | Modifica las unidades y actualiza el precio. |
| Añadir al carrito | Producto | Almacena las unidades seleccionadas mediante LocalStorage. |
| Gestión del carrito | Carrito | Permite modificar cantidades y eliminar productos. |
| Resumen dinámico | Carrito | Actualiza los precios, subtotal y total de compra. |
| Contador de productos | Header | Muestra las unidades almacenadas en el carrito. |
| Resumen de compra | Checkout | Recupera los productos y cantidades almacenados. |
| Confirmación de pedido | Checkout | Muestra una ventana de confirmación tras validar el formulario. |
| Newsletter | Footer | Valida el correo electrónico y muestra un mensaje de suscripción simulada. |

## Organización de JavaScript

El código JavaScript se encuentra separado del HTML en archivos externos, organizados según su funcionalidad.

- interacciones.js: menú responsive, slider, filtros y galería.
- lightbox.js: ampliación de fotografías.
- acordeones.js: información desplegable del producto.
- cantidad.js: selección de unidades y actualización del precio.
- carrito.js: gestión de productos y cálculo de importes.
- checkout.js: resumen y confirmación de compra.
- contador.js: contador de productos del carrito.
- newsletter.js: gestión del formulario de suscripción.

Durante el desarrollo se han utilizado conceptos trabajados en clase:

- Selección de elementos del DOM.
- Variables y constantes.
- Funciones.
- Eventos de usuario.
- Condicionales.
- Arrays.
- Manipulación de clases.
- Actualización dinámica del contenido.
- Almacenamiento local.
- Validación de formularios.

## Bloques completados respecto a la PEC 4

- Slider del banner principal.
- Filtros interactivos del catálogo.
- Galería de imágenes del producto.
- Lightbox y acordeones.
- Selector de cantidades.
- Gestión dinámica del carrito.
- Contador de productos.
- Formulario de checkout.
- Ventana de confirmación de pedido.
- Formulario de newsletter.

También se ha trabajado en la adaptación responsive de las páginas y en la organización del código.

## Diseño responsive

La web utiliza Flexbox, CSS Grid y media queries para adaptar su estructura a diferentes tamaños de pantalla.

Se mantiene la identidad visual del proyecto tanto en escritorio como en dispositivos móviles, reorganizando los elementos según el espacio disponible.

## Flujo de navegación y compra

```mermaid
flowchart TD
    A[Home] --> B[Tienda]
    B --> C[Producto]
    C --> D[Seleccionar cantidad]
    D --> E[Carrito]
    E --> F[Checkout]
    F --> G[Confirmación del pedido]
    G --> A
    E --> B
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

http://localhost:8000/Index.html

## Conclusiones

El desarrollo de la PEC 5 ha permitido transformar la maquetación estática de la PEC 4 en una experiencia interactiva, aplicando los conocimientos adquiridos sobre JavaScript y manipulación del DOM.

Las interacciones incorporadas buscan mejorar la navegación, facilitar la consulta de productos y simular el proceso de compra de una tienda online.

## Alcance del proyecto

GOLDEN. es un prototipo académico de comercio electrónico. El proceso de compra y la suscripción al newsletter son simulaciones y no realizan transacciones reales.

El buscador, los favoritos y el código promocional quedan como posibilidades de desarrollo futuro.

## Autora

Ariana Ayala Muñoz

PEC 5 — Añadiendo interacción