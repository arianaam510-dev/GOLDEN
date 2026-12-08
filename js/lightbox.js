(() => {
    "use strict";

    const abrir = document.querySelector(".abrir-lightbox");
    const cerrar = document.querySelector(".cerrar-lightbox");
    const lightbox = document.querySelector("#lightbox");
    const foto = document.querySelector("#foto-principal");

    if (abrir && cerrar && lightbox && foto) {

        const imagenAmpliada = document.createElement("img");
        lightbox.appendChild(imagenAmpliada);

        abrir.addEventListener("click", () => {
            imagenAmpliada.src = foto.src;
            imagenAmpliada.alt = foto.alt;
            lightbox.showModal();
        });

        cerrar.addEventListener("click", () => {
            lightbox.close();
        });
    }
})();