const formulario = document.getElementById("formulario");
const busqueda = document.getElementById("busqueda");

formulario.addEventListener("submit", function(evento) {

    evento.preventDefault();

    const texto = busqueda.value.trim();

    if (texto !== "") {

        window.location.href =
            "https://www.google.com/search?q=" +
            encodeURIComponent(texto);

    }

});