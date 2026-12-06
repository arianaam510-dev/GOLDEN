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