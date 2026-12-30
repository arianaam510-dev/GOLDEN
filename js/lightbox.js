(() => {
    "use strict";

    const abrir = document.querySelector(".abrir-lightbox");
    const cerrar = document.querySelector(".cerrar-lightbox");
    const lightbox = document.querySelector("#lightbox");
    const foto = document.querySelector("#foto-principal");

    if (abrir && cerrar && lightbox && foto) {

        // Solo se construye la imagen cuando se abre el diálogo.
        // Conserva una alternativa WebP y la imagen original.
        const picture = document.createElement("picture");
        const fuente = document.createElement("source");
        fuente.type = "image/webp";
        const imagenAmpliada = document.createElement("img");

        function abrirFotoAmpliada() {
            fuente.srcset = foto.closest("picture")?.querySelector("source:not([media])")?.srcset || foto.currentSrc;
            imagenAmpliada.src = foto.src;
            imagenAmpliada.alt = foto.alt;
            imagenAmpliada.width = Number(foto.getAttribute("width"));
            imagenAmpliada.height = Number(foto.getAttribute("height"));

            picture.replaceChildren(fuente, imagenAmpliada);
            if (!picture.isConnected) lightbox.appendChild(picture);
            lightbox.showModal();
        }

        function cerrarFotoAmpliada() {
            lightbox.close();
        }

        abrir.addEventListener("click", abrirFotoAmpliada);
        cerrar.addEventListener("click", cerrarFotoAmpliada);
    }
})();