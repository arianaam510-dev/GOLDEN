(() => {
    "use strict";

    const sumar = document.querySelector("#sumar-cantidad");
    const restar = document.querySelector("#restar-cantidad");
    const contador = document.querySelector("#cantidad-producto");
    const botonCarro = document.querySelector(".boton-carro");

    let cantidad = 1;
    const precio = 19;

    if (sumar && restar && contador && botonCarro) {

        function actualizarCantidad() {
            contador.textContent = cantidad;
            botonCarro.textContent = `Añadir al carro — ${cantidad * precio} €`;
            restar.disabled = cantidad === 1;
        }

        sumar.addEventListener("click", function aumentarCantidad() {
            cantidad++;
            actualizarCantidad();
        });

        restar.addEventListener("click", function disminuirCantidad() {
            if (cantidad > 1) {
                cantidad--;
                actualizarCantidad();
            }
        });

        // GUARDAR PRODUCTO EN EL CARRITO

        botonCarro.addEventListener("click", function agregarAlCarrito() {

            const carrito = JSON.parse(
                localStorage.getItem("golden-carrito")
            ) || {
                anua: 1,
                beauty: 1
            };

            carrito.anua = (carrito.anua || 0) + cantidad;

            localStorage.setItem(
                "golden-carrito",
                JSON.stringify(carrito)
            );
            // El botón guarda la selección y navega al carrito (revisión con ChatGPT).
            window.location.href = "carrito.html";
        });

        actualizarCantidad();
    }
})();