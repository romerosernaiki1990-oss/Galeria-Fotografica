
function upDate(previewPic) {
    console.log("Evento activado: upDate");
    console.log("Texto alternativo:", previewPic.alt);
    console.log("Dirección de imagen:", previewPic.src);

    document.getElementById("image").innerHTML = previewPic.alt;

    document.getElementById("image").style.backgroundImage =
        "url('" + previewPic.src + "')";
}

function undo() {
    console.log("Evento activado: undo");

    document.getElementById("image").style.backgroundImage = "url('')";

    document.getElementById("image").innerHTML =
        "Hover over an image below to display here.";
}
