(() => {
    "use strict";

    const formulario = document.querySelector(".formulario-newsletter");

    if (formulario) {
        formulario.addEventListener("submit", evento => {
            evento.preventDefault();

            alert("¡Gracias por suscribirte! Suscripción simulada.");

            formulario.reset();
        });
    }

})();
