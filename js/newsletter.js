(() => {
    "use strict";

    const formulario = document.querySelector(".formulario-newsletter");

    if (formulario) {
        formulario.addEventListener("submit", function simularSuscripcion(evento) {
            evento.preventDefault();

            alert("¡Gracias por suscribirte! Suscripción simulada.");

            formulario.reset();
        });

        // Habilitar sólo con el envío simulado preparado (revisión con ChatGPT).
        formulario.querySelector('button[type="submit"]').disabled = false;
    }

})();
