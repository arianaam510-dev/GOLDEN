(() => {
    "use strict";
    console.log("JavaScript de GOLDEN conectado");

    // MENÚ HAMBURGUESA
    const botonMenu = document.querySelector(".menu-toggle");
    const menu = document.querySelector(".menu");
    const navegacion = document.querySelector(".navegacion");

    if (botonMenu && menu && navegacion) {

        navegacion.classList.add("menu-listo");

        botonMenu.addEventListener("click", () => {

            const abierto = menu.classList.toggle("is-open");

            botonMenu.setAttribute("aria-expanded", String(abierto));

        });
    }

})();
// FILTROS DESPLEGABLES

const botonFiltros = document.querySelector(".boton-filtros");
const panelFiltros = document.querySelector("#panel-filtros");
const catalogo = document.querySelector(".catalogo");

if (botonFiltros && panelFiltros && catalogo) {

    catalogo.classList.add("filtros-listos");

    botonFiltros.addEventListener("click", () => {
        const abierto = panelFiltros.classList.toggle("is-open");

        botonFiltros.setAttribute("aria-expanded", String(abierto));
    });
}
// SLIDER DEL BANNER

const imagenBanner = document.querySelector("#imagen-banner");
const flechaIzquierda = document.querySelector(".flecha.izquierda");
const flechaDerecha = document.querySelector(".flecha.derecha");
const indicadores = document.querySelectorAll(".indicadores .circulo");

const imagenes = [
    "img/banner principal.jpg",
    "img/banner_2.jpg",
    "img/banner_3.jpg"
];

const etiquetaBanner = document.querySelector(".banner .etiqueta-banner");
const tituloBanner = document.querySelector(".banner h1");
const descripcionBanner = document.querySelector(".banner .contenido p");

const textosBanner = [
    {
        etiqueta: "THE GOLDEN RITUAL",
        titulo: "Tu piel,\ntu momento.",
        descripcion: "Descubre el cuidado coreano para una piel sana, equilibrada y luminosa.",
        alt: "Modelo aplicándose crema facial"
    },
    {
        etiqueta: "THE ANUA EDIT",
        titulo: "Tu ritual diario.",
        descripcion: "Equilibrio e hidratación en cada paso.",
        alt: "Modelo y productos de cuidado facial Anua"
    },
    {
        etiqueta: "THE SKINCARE EDIT",
        titulo: "Esenciales para tu piel.",
        descripcion: "Encuentra el cuidado que tu piel necesita.",
        alt: "Selección de productos de skincare coreano"
    }
];
let indiceActual = 0;

if (imagenBanner && flechaIzquierda && flechaDerecha) {

    function cambiarBanner(indice) {
        indiceActual = (indice + imagenes.length) % imagenes.length;

       imagenBanner.src = imagenes[indiceActual];
       imagenBanner.closest(".banner").dataset.slide = indiceActual;

    const texto = textosBanner[indiceActual];

if (etiquetaBanner && tituloBanner && descripcionBanner) {
    etiquetaBanner.textContent = texto.etiqueta;
    tituloBanner.textContent = texto.titulo;
    descripcionBanner.textContent = texto.descripcion;
    imagenBanner.alt = texto.alt;
}

        indicadores.forEach((indicador, posicion) => {
            indicador.classList.toggle("activo", posicion === indiceActual);

            if (posicion === indiceActual) {
                indicador.setAttribute("aria-current", "true");
            } else {
                indicador.removeAttribute("aria-current");
            }
        });
    }

    flechaDerecha.addEventListener("click", () => {
        cambiarBanner(indiceActual + 1);
    });

    flechaIzquierda.addEventListener("click", () => {
        cambiarBanner(indiceActual - 1);
    });

    indicadores.forEach((indicador, posicion) => {
        indicador.addEventListener("click", () => {
            cambiarBanner(posicion);
        });
    });
}

// FILTRADO DE PRODUCTOS

// FILTRADO DE PRODUCTOS

const casillas = document.querySelectorAll(".filtros input");
const productos = document.querySelectorAll(".productos .producto");

function filtrarProductos() {

    const categorias = Array.from(casillas)
        .filter(casilla => casilla.checked && casilla.name === "categoria")
        .map(casilla => casilla.value);

    const marcas = Array.from(casillas)
        .filter(casilla => casilla.checked && casilla.name === "marca")
        .map(casilla => casilla.value);

    productos.forEach(producto => {

        const coincideCategoria =
            categorias.length === 0 ||
            categorias.includes(producto.dataset.categoria);

        const coincideMarca =
            marcas.length === 0 ||
            marcas.includes(producto.dataset.marca);

        producto.hidden = !(coincideCategoria && coincideMarca);
    });
}

casillas.forEach(casilla => {
    casilla.addEventListener("change", filtrarProductos);
});

// GALERÍA INTERACTIVA DE PRODUCTO

const miniaturas = document.querySelectorAll(".miniaturas button");
const principal = document.querySelector("#foto-principal");

if (principal && miniaturas.length > 0) {

    miniaturas.forEach(boton => {
        boton.addEventListener("click", () => {

            const imagen = boton.querySelector("img");

            principal.src = imagen.src;
            principal.alt = imagen.alt;

            miniaturas.forEach(elemento => {
                elemento.setAttribute("aria-pressed", "false");
            });

            boton.setAttribute("aria-pressed", "true");
        });
    });
}