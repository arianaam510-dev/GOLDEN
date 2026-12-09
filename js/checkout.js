(() => {
    "use strict";

    // RECUPERAR ELEMENTOS DEL HTML

    const productos = document.querySelectorAll(".producto-resumen");
    const subtotalCheckout = document.querySelector("#subtotal-checkout");
    const envioCheckout = document.querySelector("#envio-checkout");
    const totalCheckout = document.querySelector("#total-checkout");
    const formulario = document.querySelector(".formulario-envio");
    const contadorBolsa = document.querySelector(".iconos > span");

    // RECUPERAR CARRITO

    const carrito = JSON.parse(
        localStorage.getItem("golden-carrito")
    ) || { anua: 1, beauty: 1 };

    let subtotal = 0;
    let unidades = 0;

    // ACTUALIZAR PRODUCTOS

    productos.forEach(producto => {

        const id = producto.dataset.id;
        const precio = Number(producto.dataset.precio);
        const cantidad = carrito[id] || 0;

        if (cantidad === 0) {
            producto.remove();
        } else {
            producto.querySelector(".cantidad-resumen").textContent = cantidad;
            producto.querySelector("strong").textContent = `${precio * cantidad} €`;

            subtotal += precio * cantidad;
            unidades += cantidad;
        }
    });

    // ACTUALIZAR RESUMEN

    if (subtotalCheckout && totalCheckout && envioCheckout) {

        subtotalCheckout.textContent = `${subtotal} €`;
        totalCheckout.textContent = `${subtotal} €`;

        envioCheckout.textContent = subtotal === 0
            ? "—"
            : subtotal >= 20 ? "Gratis" : "Por calcular";
    }

    if (contadorBolsa) {
        contadorBolsa.textContent = unidades;
    }

    // VALIDACIÓN DEL FORMULARIO

    if (formulario) {

        formulario.addEventListener("submit", evento => {
            evento.preventDefault();

            if (subtotal === 0) {
                alert("Tu carrito está vacío.");
                return;
            }

           const confirmacion = document.querySelector("#confirmacion-pedido");

localStorage.setItem(
    "golden-carrito",
    JSON.stringify({ anua: 0, beauty: 0 })
);

confirmacion.showModal();

confirmacion.addEventListener("close", () => {
    window.location.href = "Index.html";
}, { once: true });
        });
    }

})();