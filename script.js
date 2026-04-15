const formulario = document.getElementById("formulario");
const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const edad = document.getElementById("edad");
const curso = document.getElementById("curso");
const inspiracion = document.getElementById("inspiracion");
const terminos = document.getElementById("terminos");

const errorNombre = document.getElementById("errorNombre");
const errorCorreo = document.getElementById("errorCorreo");
const errorEdad = document.getElementById("errorEdad");
const errorCurso = document.getElementById("errorCurso");
const errorInspiracion = document.getElementById("errorInspiracion");
const errorTerminos = document.getElementById("errorTerminos");
const mensajeExito = document.getElementById("mensajeExito");

formulario.addEventListener("submit", function (e) {
    e.preventDefault();
    limpiarErrores();
    limpiarClases();
    let esValido = true;

    if (nombre.value.trim() === "") {
        errorNombre.textContent = "El nombre es obligatorio.";
        nombre.classList.add("invalido");
        esValido = false;
    } else {
        nombre.classList.add("valido");
    }

    if (correo.value.trim() === "") {
        errorCorreo.textContent = "El correo es obligatorio.";
        correo.classList.add("invalido");
        esValido = false;
    } else if (!validarCorreo(correo.value)) {
        errorCorreo.textContent = "Ingrese un correo válido.";
        correo.classList.add("invalido");
        esValido = false;
    } else {
        correo.classList.add("valido");
    }

    if (edad.value === "" || isNaN(edad.value) || edad.value < 12) {
        errorEdad.textContent = "La edad debe ser un número mayor o igual a 12.";
        edad.classList.add("invalido");
        esValido = false;
    } else {
        edad.classList.add("valido");
    }

    if (curso.value === "") {
        errorCurso.textContent = "Debe seleccionar un curso.";
        curso.classList.add("invalido");
        esValido = false;
    } else {
        curso.classList.add("valido");
    }

    if (inspiracion.value.trim() === "") {
        errorInspiracion.textContent = "El motivo de inspiración es obligatorio.";
        inspiracion.classList.add("invalido");
        esValido = false;
    } else if (inspiracion.value.trim().length < 15) {
        errorInspiracion.textContent = "El motivo debe tener al menos 15 caracteres.";
        inspiracion.classList.add("invalido");
        esValido = false;
    } else {
        inspiracion.classList.add("valido");
    }

    if (!terminos.checked) {
        errorTerminos.textContent = "Debe aceptar los términos y condiciones.";
        esValido = false;
    }

    if (esValido) {
        mensajeExito.textContent = "Formulario enviado correctamente.";
        setTimeout(() => {
            formulario.reset();
            limpiarClases();
            limpiarErrores();
            mensajeExito.textContent = "";
        }, 1500);
    }
});

function validarCorreo(correo) {
    const expresion = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return expresion.test(correo);
}

function limpiarErrores() {
    errorNombre.textContent = "";
    errorCorreo.textContent = "";
    errorEdad.textContent = "";
    errorCurso.textContent = "";
    errorInspiracion.textContent = "";
    errorTerminos.textContent = "";
}

function limpiarClases() {
    nombre.classList.remove("valido", "invalido");
    correo.classList.remove("valido", "invalido");
    edad.classList.remove("valido", "invalido");
    curso.classList.remove("valido", "invalido");
    inspiracion.classList.remove("valido", "invalido");
}