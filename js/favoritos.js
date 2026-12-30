(() => {
    "use strict";


    // 01. CREAR BOTONES DE FAVORITOS

    const productos = document.querySelectorAll(".productos .producto");

    productos.forEach(producto => {

        const imagen = producto.querySelector("img");
        const nombre = producto.querySelector("h3");

        if (!imagen) return;

        let boton = producto.querySelector(".boton-favorito");

        if (!boton) {

            boton = document.createElement("button");

            boton.classList.add("boton-favorito");
            boton.type = "button";
            boton.dataset.favorito = imagen.getAttribute("src");

            boton.setAttribute(
                "aria-label",
                nombre ? "Favorito: " + nombre.textContent : "Favorito"
            );

            producto.prepend(boton);

        }

        if (imagen.getAttribute("src") === "img/producto-anua.jpg") {

            boton.dataset.favorito = "anua";

        }
    });


    // 02. RECUPERAR FAVORITOS GUARDADOS

    const botones = document.querySelectorAll(".boton-favorito");

    let favoritos = JSON.parse(
        localStorage.getItem("golden-favoritos")
    ) || [];


    // 03. ACTUALIZAR LOS CORAZONES

    function actualizarBotones() {

        botones.forEach(boton => {

            const guardado = favoritos.includes(
                boton.dataset.favorito
            );

            boton.classList.toggle("activo", guardado);

            boton.textContent = guardado ? "♥" : "♡";
            // También se aplica al botón generado dinámicamente (revisión con ChatGPT).
            boton.title = guardado ? "Quitar de favoritos" : "Guardar en favoritos";

            boton.setAttribute(
                "aria-pressed",
                String(guardado)
            );

        });
    }


    // 04. GUARDAR Y ELIMINAR FAVORITOS

    botones.forEach(boton => {

        boton.addEventListener("click", function alternarFavorito() {

            const id = boton.dataset.favorito;

            if (favoritos.includes(id)) {

                favoritos = favoritos.filter(
                    favorito => favorito !== id
                );

            } else {

                favoritos.push(id);

            }

            localStorage.setItem(
                "golden-favoritos",
                JSON.stringify(favoritos)
            );

            actualizarBotones();

            document.dispatchEvent(
                new Event("favoritosActualizados")
            );

        });
    });


    // 05. INICIALIZAR FAVORITOS

    actualizarBotones();

    document.dispatchEvent(
        new Event("favoritosActualizados")
    );

})();