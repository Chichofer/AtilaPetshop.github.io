document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Efecto de aparición suave para el título principal
    const titulo = document.getElementById("titulo-animado");
    titulo.style.opacity = "0";
    titulo.style.transform = "translateX(-20px)";
    titulo.style.transition = "all 1s ease-out";
    
    // Un pequeño retraso para que el efecto se note al cargar
    setTimeout(() => {
        titulo.style.opacity = "1";
        titulo.style.transform = "translateX(0)";
    }, 300);

    // 2. Interacción con la imagen principal
    const imagenGatitos = document.getElementById("imagen-gatitos");
    
    imagenGatitos.addEventListener("click", () => {
        // Al hacer clic, la imagen gira ligeramente como una animación divertida
        imagenGatitos.style.transform = "rotate(3deg) scale(1.05)";
        
        setTimeout(() => {
            imagenGatitos.style.transform = "rotate(0deg) scale(1)";
        }, 300);
    });
});