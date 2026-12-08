
// Función para mostrar la fecha y hora local

function actualizarReloj() {

    const ahora = new Date();

    const reloj = document.getElementById("reloj");

    reloj.textContent = ahora.toLocaleString("es-MX");

    reloj.dateTime = ahora.toISOString();

}

// Mostrar la fecha y hora al abrir la página

actualizarReloj();

// Actualizar el reloj cada segundo

setInterval(actualizarReloj, 1000);
// Funcionamiento del formulario de contacto

const formulario = document.getElementById("formulario");

const resultado = document.getElementById("resultado");

formulario.addEventListener("submit", function (evento) {

    evento.preventDefault();

    resultado.textContent = "Datos validados correctamente. Este es un envío de prueba sin almacenamiento real.";

    formulario.reset();

});