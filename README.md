# GOLDEN.

## Descripción del proyecto

GOLDEN. es una tienda online de cosmética coreana que propone el cuidado de la piel como un ritual personal. Su identidad visual combina una estética editorial y minimalista con el concepto «Tu piel, tu momento» y «The Golden Ritual».

Este proyecto corresponde a la PEC 4 de Diseño Web. El objetivo es trasladar el diseño de Figma de la PEC 3 a una maqueta web en HTML y CSS, manteniendo su identidad visual y preparando las interacciones que se desarrollarán en la PEC 5.

## Tecnologías utilizadas

- HTML5: estructura semántica de las páginas.
- CSS3: estilos, Flexbox, Grid y transiciones.
- JavaScript: interacción de la galería de producto.
- Figma: diseño visual de referencia.
- Visual Studio Code: edición del código.
- Git y GitHub: control de versiones y entrega del proyecto.
- Sass (SCSS): uso de variables, componentes y anidación de estilos.
- Live Sass Compiler: compilación automática de SCSS a CSS.

## Páginas desarrolladas

| Página | Archivo | Contenido |
| --- | --- | --- |
| Home | `Index.html` | Banner principal, categorías y productos destacados. |
| Tienda | `tienda.html` | Catálogo de productos y estructura de filtros. |
| Producto | `producto.html` | Galería, descripción, precio, cantidad e información desplegable. |
| Carrito | `carrito.html` | Productos seleccionados, cantidades, código promocional y resumen del pedido. |
| Checkout | `checkout.html` | Formulario de envío y resumen de la compra. |

## Componentes reutilizables

- Header: logotipo, navegación, aviso de envío gratuito, buscador e iconos de favoritos y carrito.
- Footer: newsletter y copyright.
- Tarjetas de productos: imagen, marca, nombre y precio.
- Botones, campos de formulario y controles de cantidad.

Los estilos compartidos del header, footer y tipografía se centralizan en `css/index.css`. Las demás hojas de estilo contienen los estilos específicos de cada página. El HTML del header y del footer se mantiene en cada archivo HTML.

## Organización del proyecto

- Archivos HTML: páginas principales del sitio web.
- `css/`: estilos generales y específicos de cada página.
- `img/`: fotografías de productos, imágenes de campaña, logotipo e iconos.
- `fonts/`: archivos locales de la tipografía Manrope.

En esta entrega se utiliza CSS directamente. El JavaScript de la galería se encuentra en `producto.html`.

## Cambios respecto al diseño de Figma

- Adaptación de tamaños, proporciones de imágenes y espacios al trasladar el diseño a HTML y CSS.
- Organización de las composiciones mediante Flexbox y Grid.
- Unificación del header, newsletter y footer para mantener la coherencia entre páginas.
- Definición de campos con esquinas ligeramente redondeadas y botones ovalados.
- Incorporación del aviso de envío gratuito y del icono del buscador.
- Actualización del mensaje del banner principal a «The Golden Ritual».

Se mantiene la identidad visual de GOLDEN., la paleta de tonos crema y verde, la tipografía Manrope y el enfoque editorial del diseño. La maquetación se centra en la versión de escritorio.

## Interacciones implementadas

- Navegación mediante enlaces HTML entre las páginas.
- Cambio de imagen principal al seleccionar las miniaturas de la ficha de producto mediante JavaScript.
- Desplegables de información del producto mediante las etiquetas HTML `details` y `summary`.
- Efectos visuales de hover y transiciones mediante CSS.

## Funcionalidades pendientes para la PEC 5

- Activación del slider del banner principal.
- Funcionamiento de los filtros y del buscador de productos.
- Sistema de favoritos.
- Selector de cantidades y actualización dinámica del carrito, contador y precios.
- Aplicación del código promocional.
- Interacciones del formulario de checkout y pasos de compra.
- Comportamiento del formulario de newsletter.

El carrito y el checkout son maquetas de una experiencia de compra; no procesan pedidos, pagos ni suscripciones reales.

## Diseño de referencia

[Figma — Diseño visual de la PEC 3](https://www.figma.com/design/WqtKEZPokvGzIDdZXVrjK9/Ecommerce-Golden?node-id=29-312&t=PepXFpFISiLZwY2D-1)

## Diagrama de navegación
```mermaid
flowchart TD
    A[Home]
    B[Tienda]
    C[Producto]
    D[Carrito]
    E[Checkout]

    A <--> B
    B <--> C
    C --> D
    D <--> E
    D --> B

    H[Header]
    F[Footer]

    H -.-> A
    H -.-> B
    H -.-> C
    H -.-> D
    H -.-> E

    F -.-> A
    F -.-> B
    F -.-> C
    F -.-> D
    F -.-> E

    classDef pagina fill:#E2E5DA,stroke:#405647,color:#242218
    classDef componente fill:#405647,stroke:#405647,color:#FFFFFF

    class A,B,C,D,E pagina
    class H,F componente
```

El diagrama representa el recorrido principal de compra. El menú compartido permite regresar al Home, a la tienda o al carrito desde las distintas páginas.

## Visualización del proyecto

Abrir `Index.html` en el navegador o utilizar Live Server desde Visual Studio Code para visualizar la maqueta y recorrer las páginas.
