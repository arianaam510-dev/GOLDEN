(() => {
    "use strict";

    // ELEMENTOS DEL HTML

    const productos = document.querySelectorAll(".producto-resumen");
    const subtotalCheckout = document.querySelector("#subtotal-checkout");
    const descuentoCheckout = document.querySelector("#descuento-checkout");
    const envioCheckout = document.querySelector("#envio-checkout");
    const totalCheckout = document.querySelector("#total-checkout");
    const formulario = document.querySelector(".formulario-envio");
    const contadorBolsa = document.querySelector(".iconos > span");
    const confirmacion = document.querySelector("#confirmacion-pedido");

    // RECUPERAR CARRITO Y PROMOCIÓN

    const carrito = JSON.parse(
        localStorage.getItem("golden-carrito")
    ) || { anua: 1, beauty: 1 };

    const descuentoActivo =
        localStorage.getItem("golden-promocion") === "GOLDEN10";

    let subtotal = 0;
    let unidades = 0;

    // FORMATO DE PRECIOS

    function formatoPrecio(precio) {
        return precio.toFixed(2).replace(".", ",") + " €";
    }

    // ACTUALIZAR PRODUCTOS

    productos.forEach(producto => {

        const id = producto.dataset.id;
        const precio = Number(producto.dataset.precio);
        const cantidad = carrito[id] || 0;

        if (cantidad === 0) {

            producto.remove();

        } else {

            producto.querySelector(".cantidad-resumen")
                .textContent = cantidad;

            producto.querySelector("strong")
                .textContent = formatoPrecio(precio * cantidad);

            subtotal += precio * cantidad;
            unidades += cantidad;

        }
    });

    // CALCULAR DESCUENTO Y TOTAL

    const descuento = descuentoActivo
        ? Math.round(subtotal * 10) / 100
        : 0;

    const total = subtotal - descuento;

    // ACTUALIZAR RESUMEN

    if (subtotalCheckout) {
        subtotalCheckout.textContent = formatoPrecio(subtotal);
    }

    if (descuentoCheckout) {
        descuentoCheckout.textContent = descuento > 0
            ? "−" + formatoPrecio(descuento)
            : formatoPrecio(0);
    }

    if (totalCheckout) {
        totalCheckout.textContent = formatoPrecio(total);
    }

    if (envioCheckout) {
        envioCheckout.textContent = subtotal === 0
            ? "—"
            : subtotal >= 20 ? "Gratis" : "Por calcular";
    }

    if (contadorBolsa) {
        contadorBolsa.textContent = unidades;
    }

    // CONFIRMACIÓN DEL PEDIDO

    if (formulario && confirmacion) {

        formulario.addEventListener("submit", function confirmarPedido(evento) {

            evento.preventDefault();

            if (subtotal === 0) {
                alert("Tu carrito está vacío.");
                return;
            }

            localStorage.setItem(
                "golden-carrito",
                JSON.stringify({ anua: 0, beauty: 0 })
            );

            localStorage.removeItem("golden-promocion");

            if (contadorBolsa) {
                contadorBolsa.textContent = "0";
            }

            confirmacion.showModal();

            confirmacion.addEventListener("close", function volverAlInicio() {
                window.location.href = "index.html";
            }, { once: true });

        });

        // Habilitar sólo con el envío simulado preparado (revisión con ChatGPT).
        formulario.querySelector('button[type="submit"]').disabled = false;
    }

})();