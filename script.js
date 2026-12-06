
// Función para resaltar una fotografía
function resaltar(event) {
    const figura = event.currentTarget;
    figura.style.outline = "4px solid #e67e22";
    figura.style.outlineOffset = "4px";
}

// Función para quitar el resaltado
function quitarResaltado(event) {
    const figura = event.currentTarget;
    figura.style.outline = "";
    figura.style.outlineOffset = "";
}

// Función para agregar accesibilidad a la galería
function agregarAccesibilidad() {

    console.log("Se inició la función de accesibilidad");

    // Seleccionar todas las imágenes
    const imagenes = document.querySelectorAll(".galeria img");

    // Recorrer cada imagen
    for (let imagen of imagenes) {

        // Obtener la figura que contiene la imagen
        const figura = imagen.closest("figure");

        // Permitir acceso mediante el teclado
        figura.setAttribute("tabindex", "0");

        // Eventos del ratón
        figura.addEventListener("mouseover", resaltar);
        figura.addEventListener("mouseleave", quitarResaltado);

        // Eventos del teclado
        figura.addEventListener("focus", resaltar);
        figura.addEventListener("blur", quitarResaltado);
    }

    console.log("Accesibilidad agregada a las seis fotografías");
}

// Ejecutar la función cuando cargue la página
window.addEventListener("load", agregarAccesibilidad);
