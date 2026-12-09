(() => {
    "use strict";

    const contador = document.querySelector(".iconos > span");

    const carrito = JSON.parse(
        localStorage.getItem("golden-carrito")
    ) || { anua: 1, beauty: 1 };

    const unidades = Object.values(carrito)
        .reduce((total, cantidad) => total + cantidad, 0);

    if (contador) {
        contador.textContent = unidades;
    }

})();