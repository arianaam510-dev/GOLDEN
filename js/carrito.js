(() => {
    "use strict";

    // 01. ELEMENTOS DEL CARRITO

    const productos = document.querySelectorAll(".producto-carrito");
    const subtotalCarrito = document.querySelector("#subtotal-carrito");
    const descuentoCarrito = document.querySelector("#descuento-carrito");
    const envioCarrito = document.querySelector("#envio-carrito");
    const totalCarrito = document.querySelector("#total-carrito");
    const carritoVacio = document.querySelector("#carrito-vacio");
    const botonPago = document.querySelector(".orden .boton-pago");
    const subtitulo = document.querySelector(".lista-carrito .subtitulo");
    const contadorBolsa = document.querySelector(".iconos > span");

    const formularioPromocion = document.querySelector("#formulario-promocion");
    const codigoPromocional = document.querySelector("#codigo-promocional");
    const mensajePromocion = document.querySelector("#mensaje-promocion");


    // 02. RECUPERAR DATOS GUARDADOS

    const carrito = JSON.parse(
        localStorage.getItem("golden-carrito")
    ) || {
        anua: 1,
        beauty: 1
    };

    let descuentoActivo =
        localStorage.getItem("golden-promocion") === "GOLDEN10";


    // 03. FORMATO DE PRECIOS

    function formatoPrecio(precio) {

        return precio.toLocaleString("es-ES", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }) + " €";

    }


    // 04. ACTUALIZAR RESUMEN

    function actualizarResumen() {

        let subtotal = 0;
        let unidades = 0;

        productos.forEach(producto => {

            const id = producto.dataset.id;
            const precio = Number(producto.dataset.precio);
            const cantidad = carrito[id] || 0;

            subtotal += precio * cantidad;
            unidades += cantidad;

        });

        if (unidades === 0) {

            descuentoActivo = false;
            localStorage.removeItem("golden-promocion");

            codigoPromocional.value = "";
            mensajePromocion.textContent = "";

        }

        const descuento = descuentoActivo
            ? Math.round(subtotal * 10) / 100
            : 0;

        const total = subtotal - descuento;

        subtotalCarrito.textContent = formatoPrecio(subtotal);

        descuentoCarrito.textContent = descuento > 0
            ? "−" + formatoPrecio(descuento)
            : formatoPrecio(0);

        totalCarrito.textContent = formatoPrecio(total);

        envioCarrito.textContent = unidades === 0
            ? "—"
            : subtotal >= 20 ? "Gratis" : "Por calcular";

        carritoVacio.hidden = unidades !== 0;
        botonPago.hidden = unidades === 0;

        subtitulo.textContent = unidades === 1
            ? "1 producto seleccionado"
            : `${unidades} productos seleccionados`;

        contadorBolsa.textContent = unidades;

        localStorage.setItem(
            "golden-carrito",
            JSON.stringify(carrito)
        );

    }


    // 05. CÓDIGO PROMOCIONAL

    if (formularioPromocion && codigoPromocional && mensajePromocion) {

        if (descuentoActivo) {

            codigoPromocional.value = "GOLDEN10";

            mensajePromocion.textContent =
                "Descuento del 10 % aplicado.";

        }

        formularioPromocion.addEventListener("submit", function aplicarPromocion(evento) {

            evento.preventDefault();

            const codigo = codigoPromocional.value
                .trim()
                .toUpperCase();

            if (codigo === "GOLDEN10") {

                descuentoActivo = true;

                localStorage.setItem(
                    "golden-promocion",
                    "GOLDEN10"
                );

                mensajePromocion.textContent =
                    "Descuento del 10 % aplicado.";

            } else {

                descuentoActivo = false;

                localStorage.removeItem("golden-promocion");

                mensajePromocion.textContent = codigo
                    ? "Código promocional no válido."
                    : "Descuento eliminado.";

            }

            actualizarResumen();

        });

        // Habilitar sólo con el envío simulado preparado (revisión con ChatGPT).
        formularioPromocion.querySelector('button[type="submit"]').disabled = false;
    }


    // 06. CANTIDADES Y ELIMINACIÓN

    productos.forEach(producto => {

        const id = producto.dataset.id;
        const precio = Number(producto.dataset.precio);
        const botones = producto.querySelectorAll(".cantidad button");
        const contador = producto.querySelector(".cantidad span");
        const importe = producto.querySelector(".datos-producto strong");
        const quitar = producto.querySelector(".quitar");

        function actualizarProducto() {

            const cantidad = carrito[id] || 0;

            contador.textContent = cantidad;
            importe.textContent = formatoPrecio(cantidad * precio);

            botones[0].disabled = cantidad <= 1;

            if (cantidad === 0) {
                producto.remove();
            }

        }

        botones[0].addEventListener("click", function restarUnidad() {

            if (carrito[id] > 1) {

                carrito[id]--;

                actualizarProducto();
                actualizarResumen();

            }

        });

        botones[1].addEventListener("click", function sumarUnidad() {

            carrito[id]++;

            actualizarProducto();
            actualizarResumen();

        });

        quitar.addEventListener("click", function quitarProducto() {

            carrito[id] = 0;

            actualizarProducto();
            actualizarResumen();

        });

        actualizarProducto();

    });

    actualizarResumen();

})();