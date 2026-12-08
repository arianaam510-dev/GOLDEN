(() => {
    "use strict";

    const acordeones = document.querySelectorAll(".detalle-producto details");

    acordeones.forEach(acordeon => {

        acordeon.addEventListener("toggle", () => {

            if (acordeon.open) {

                acordeones.forEach(otro => {
                    if (otro !== acordeon) {
                        otro.open = false;
                    }
                });

            }

        });

    });
})();