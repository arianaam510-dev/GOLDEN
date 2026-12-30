(() => {
    "use strict";

    console.log("JavaScript de GOLDEN conectado");

    // TÍTULO DE LA SECCIÓN DE FAVORITOS

if (document.querySelector(".catalogo")) {

    const esFavoritos = new URLSearchParams(
        window.location.search
    ).get("favoritos") === "true";

    const tituloTienda = document.querySelector("main h1");

    if (esFavoritos && tituloTienda) {
        tituloTienda.textContent = "Mis favoritos";
    }
}
    // 01. MENÚ HAMBURGUESA

    const botonMenu = document.querySelector(".menu-toggle");
    const menu = document.querySelector(".menu");
    const navegacion = document.querySelector(".navegacion");

    if (botonMenu && menu && navegacion) {

        navegacion.classList.add("menu-listo");

        botonMenu.addEventListener("click", function alternarMenu() {

            const abierto = menu.classList.toggle("is-open");

            botonMenu.setAttribute("aria-expanded", String(abierto));

        });
    }


    // 02. FILTROS DESPLEGABLES

    const botonFiltros = document.querySelector(".boton-filtros");
    const panelFiltros = document.querySelector("#panel-filtros");
    const catalogo = document.querySelector(".catalogo");

    if (botonFiltros && panelFiltros && catalogo) {

        catalogo.classList.add("filtros-listos");

        botonFiltros.addEventListener("click", function alternarFiltros() {

            const abierto = panelFiltros.classList.toggle("is-open");

            botonFiltros.setAttribute("aria-expanded", String(abierto));

        });
    }


    // Rúbrica (revisión con ChatGPT): sincronizar variantes WebP al cambiar la foto.
    const variantesMoviles = new Set(["aplicacion.webp", "banner-principal.webp", "banner_2.webp", "banner_3.webp", "montaje.webp", "producto-anua.webp", "textura.webp"]);

    function actualizarFuentes(imagen, ruta) {
        const picture = imagen.closest("picture");
        if (!picture) return;
        const webp = ruta.replace(/\.(jpe?g|png)$/i, ".webp");
        const nombre = webp.split("/").pop();
        const movil = variantesMoviles.has(nombre) ? webp.replace(/\.webp$/i, "-movil.webp") : webp;
        const fuenteMovil = picture.querySelector("source[media]");
        const fuenteNormal = picture.querySelector("source:not([media])");
        if (fuenteMovil) fuenteMovil.srcset = movil;
        if (fuenteNormal) fuenteNormal.srcset = webp;
    }

    // 03. SLIDER DEL BANNER

    const imagenBanner = document.querySelector("#imagen-banner");
    const flechaIzquierda = document.querySelector(".flecha.izquierda");
    const flechaDerecha = document.querySelector(".flecha.derecha");
    const indicadores = document.querySelectorAll(".indicadores .circulo");

    const etiquetaBanner = document.querySelector(".banner .etiqueta-banner");
    const tituloBanner = document.querySelector(".banner h1");
    const descripcionBanner = document.querySelector(".banner .contenido p");
    const banner = document.querySelector(".banner");

    const imagenes = [
        "img/banner-principal.jpg",
        "img/banner_2.jpg",
        "img/banner_3.jpg"
    ];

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

    if (imagenBanner && flechaIzquierda && flechaDerecha && banner) {

        function cambiarBanner(indice) {

            indiceActual = (indice + imagenes.length) % imagenes.length;

            const texto = textosBanner[indiceActual];

            actualizarFuentes(imagenBanner, imagenes[indiceActual]);
            imagenBanner.src = imagenes[indiceActual];
            // Las dimensiones del banner inicial y las siguientes diapositivas son distintas.
            imagenBanner.width = indiceActual === 0 ? 1398 : 1908;
            imagenBanner.height = indiceActual === 0 ? 604 : 824;
            imagenBanner.alt = texto.alt;
            banner.dataset.slide = indiceActual;

            if (etiquetaBanner && tituloBanner && descripcionBanner) {

                etiquetaBanner.textContent = texto.etiqueta;
                tituloBanner.textContent = texto.titulo;
                descripcionBanner.textContent = texto.descripcion;

            }

            indicadores.forEach((indicador, posicion) => {

                indicador.classList.toggle(
                    "activo",
                    posicion === indiceActual
                );

                if (posicion === indiceActual) {
                    indicador.setAttribute("aria-current", "true");
                } else {
                    indicador.removeAttribute("aria-current");
                }

            });
        }

        flechaDerecha.addEventListener("click", function siguienteBanner() {
            cambiarBanner(indiceActual + 1);
        });

        flechaIzquierda.addEventListener("click", function anteriorBanner() {
            cambiarBanner(indiceActual - 1);
        });

        indicadores.forEach((indicador, posicion) => {

            indicador.addEventListener("click", function elegirDiapositiva() {
                cambiarBanner(posicion);
            });

        });
    }


    // 04. FILTROS, BUSCADOR Y FAVORITOS

    const casillas = document.querySelectorAll(".filtros input");
    const productos = document.querySelectorAll(".productos .producto");
    const buscador = document.querySelector(".buscador input");
    const sinResultados = document.querySelector("#sin-resultados");

    const parametros = new URLSearchParams(window.location.search);
    const modoFavoritos = parametros.get("favoritos") === "true";

    function filtrarProductos() {

        const categorias = Array.from(casillas)
            .filter(casilla => casilla.checked && casilla.name === "categoria")
            .map(casilla => casilla.value);

        const marcas = Array.from(casillas)
            .filter(casilla => casilla.checked && casilla.name === "marca")
            .map(casilla => casilla.value);

        const busqueda = buscador
            ? buscador.value.toLowerCase().trim()
            : "";

        const favoritosGuardados = JSON.parse(
            localStorage.getItem("golden-favoritos")
        ) || [];

        productos.forEach(producto => {

            const coincideCategoria =
                categorias.length === 0 ||
                categorias.includes(producto.dataset.categoria);

            const coincideMarca =
                marcas.length === 0 ||
                marcas.includes(producto.dataset.marca);

            const coincideBusqueda =
                producto.textContent.toLowerCase().includes(busqueda);

            const botonFavorito =
                producto.querySelector(".boton-favorito");

            const coincideFavorito =
                !modoFavoritos ||
                (botonFavorito &&
                favoritosGuardados.includes(botonFavorito.dataset.favorito));

            producto.hidden = !(
                coincideCategoria &&
                coincideMarca &&
                coincideBusqueda &&
                coincideFavorito
            );

        });

        if (sinResultados) {

            sinResultados.hidden = Array.from(productos)
                .some(producto => !producto.hidden);

            sinResultados.textContent = modoFavoritos
                ? "No hay favoritos que coincidan con tu selección."
                : "No encontramos productos que coincidan con tu búsqueda.";

        }
    }

    casillas.forEach(casilla => {

        casilla.addEventListener("change", filtrarProductos);

    });

    if (buscador) {

        if (catalogo) {

            buscador.value = parametros.get("buscar") || "";

            filtrarProductos();

            buscador.addEventListener("input", filtrarProductos);

        } else {

            buscador.addEventListener("keydown", evento => {

                if (evento.key === "Enter") {

                    evento.preventDefault();

                    window.location.href = "tienda.html?buscar=" +
                        encodeURIComponent(buscador.value.trim());

                }
            });
        }
    }

    if (catalogo) {

        document.addEventListener(
            "favoritosActualizados",
            filtrarProductos
        );

    }


    // 05. GALERÍA INTERACTIVA DE PRODUCTO

    const miniaturas = document.querySelectorAll(".miniaturas button");
    const principal = document.querySelector("#foto-principal");

    if (principal && miniaturas.length > 0) {

        miniaturas.forEach(boton => {

            boton.addEventListener("click", function seleccionarFoto() {

                const imagen = boton.querySelector("img");

                if (!imagen) return;

                actualizarFuentes(principal, imagen.src);
                principal.src = imagen.src;
                principal.width = imagen.getAttribute("width");
                principal.height = imagen.getAttribute("height");
                principal.alt = imagen.alt;

                miniaturas.forEach(elemento => {
                    elemento.setAttribute("aria-pressed", "false");
                });

                boton.setAttribute("aria-pressed", "true");

            });
        });
    }

    // Compartir la ficha existente: menú nativo o copia del enlace.
    const botonCompartir = document.querySelector(".boton-compartir");

    async function compartirProducto() {
        const url = window.location.href;
        if (navigator.share) {
            try {
                await navigator.share({ title: document.title, url });
                return;
            } catch (error) {
                if (error.name === "AbortError") return;
            }
        }
        try {
            await navigator.clipboard.writeText(url);
            alert("Enlace copiado.");
        } catch {
            prompt("Copia el enlace del producto:", url);
        }
    }

    if (botonCompartir) {
        botonCompartir.addEventListener("click", compartirProducto);
    }

})();