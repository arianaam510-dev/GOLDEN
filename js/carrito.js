(() => {
    "use strict";

    const productos = document.querySelectorAll(".producto-carrito");
    const subtotalCarrito = document.querySelector("#subtotal-carrito");
    const envioCarrito = document.querySelector("#envio-carrito");
    const totalCarrito = document.querySelector("#total-carrito");
    const carritoVacio = document.querySelector("#carrito-vacio");
    const botonPago = document.querySelector(".orden .boton-pago");
    const subtitulo = document.querySelector(".lista-carrito .subtitulo");
    const contadorBolsa = document.querySelector(".iconos > span");

    // RECUPERAR CARRITO GUARDADO

    const carrito = JSON.parse(
        localStorage.getItem("golden-carrito")
    ) || {
        anua: 1,
        beauty: 1
    };

    // ACTUALIZAR RESUMEN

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

        subtotalCarrito.textContent = `${subtotal} €`;
        totalCarrito.textContent = `${subtotal} €`;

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

    // CANTIDADES Y ELIMINACIÓN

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
            importe.textContent = `${cantidad * precio} €`;
            botones[0].disabled = cantidad <= 1;

            if (cantidad === 0) {
                producto.remove();
            }
        }

        botones[0].addEventListener("click", () => {
            if (carrito[id] > 1) {
                carrito[id]--;
                actualizarProducto();
                actualizarResumen();
            }
        });

        botones[1].addEventListener("click", () => {
            carrito[id]++;
            actualizarProducto();
            actualizarResumen();
        });

        quitar.addEventListener("click", () => {
            carrito[id] = 0;
            actualizarProducto();
            actualizarResumen();
        });

        actualizarProducto();
    });

    actualizarResumen();

})();