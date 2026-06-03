document.addEventListener("DOMContentLoaded", function () {
    // Variable para llevar el conteo de productos
    let cantidadCarrito = 0;

    // Obtener el elemento contador de la barra de navegación
    const contadorElemento = document.getElementById("carrito-contador");

    // Seleccionar todos los botones de "Añadir al carrito"
    const botonesAgregar = document.querySelectorAll(".btn-agregar");

    // Recorrer cada botón y asignarle el evento click
    botonesAgregar.forEach((boton) => {
        boton.addEventListener("click", function (evento) {
            // Incrementar el contador
            cantidadCarrito++;
            contadorElemento.textContent = cantidadCarrito;

            // Obtener el nombre del producto (subiendo al contenedor de la tarjeta)
            const tarjetaProducto = evento.target.closest(".producto-card");
            const nombreProducto = tarjetaProducto.querySelector(".prod-titulo").textContent;

            // Mostrar un mensaje interactivo elegante en pantalla
            mostrarNotificacion(`¡${nombreProducto} añadido al carrito! 🐾`);
        });
    });

    // Función auxiliar para crear una notificación flotante sin alterar el HTML estático
    function mostrarNotificacion(mensaje) {
        // Crear el contenedor de la alerta
        const alerta = document.createElement("div");
        alerta.innerText = mensaje;

        // Estilos rápidos por código para que aparezca flotando de forma limpia
        alerta.style.position = "fixed";
        alerta.style.bottom = "20px";
        alerta.style.right = "20px";
        alerta.style.backgroundColor = "#003399";
        alerta.style.color = "white";
        alerta.style.padding = "15px 25px";
        alerta.style.borderRadius = "5px";
        alerta.style.fontFamily = "Arial, sans-serif";
        alerta.style.boxShadow = "0px 4px 10px rgba(0,0,0,0.3)";
        alerta.style.zIndex = "1000";
        alerta.style.transition = "opacity 0.5s ease";

        // Añadir al documento
        document.body.appendChild(alerta);

        // Desvanecer y eliminar la alerta después de 2.5 segundos
        setTimeout(() => {
            alerta.style.opacity = "0";
            setTimeout(() => {
                alerta.remove();
            }, 500);
        }, 2500);
    }
});