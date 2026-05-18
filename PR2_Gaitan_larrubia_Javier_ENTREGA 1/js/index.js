/**
 * index.js — Lógica de la página de login
 */

/* Este script debe gestionar el login de los usuarios. */

/* Añadir las funciones que consideréis necesarias */

// Esperamos a que el contenido HTML esté cargado
document.addEventListener("DOMContentLoaded", iniciarLogin);


/**
 * Función iniciarLogin()
 *
 * Se ejecuta al cargar la página.
 * Comprueba si ya hay un usuario logueado.
 * Si lo hay, redirige directamente a la página de anime.
 * Si no lo hay, activa los eventos de los botones.
 */
function iniciarLogin() {

    // Si hay un usuario logeado, redirigimos a la página índice de Anime
    if (sessionStorage.getItem(STORAGE_SESSION)) {
        window.location.href = "anime.html";
        return;
    }

    // Si no hay un usuario logeado, comprobamos datos de login
    document
        .getElementById("loginButton")
        .addEventListener("click", comprobarLogin);

    // También permitimos iniciar sesión pulsando Enter dentro del formulario
    document
        .getElementById("loginForm")
        .addEventListener("submit", function (event) {
            event.preventDefault();
            comprobarLogin();
        });

    // Al pulsar el botón redirigimos a la página de registro
    document
        .getElementById("newUserButton")
        .addEventListener("click", irARegistro);
}


/**
 * Función comprobarLogin()
 *
 * Lee el usuario y la contraseña introducidos.
 * Comprueba si coinciden con algún usuario guardado en localStorage.
 */
function comprobarLogin() {

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    const errorMsg = document.getElementById("errorMsg");

    limpiarMensajeError();

    // Validamos que no estén vacíos
    if (username === "" || password === "") {
        mostrarError("Debes introducir usuario y contraseña.");
        return;
    }

    // Recuperamos los usuarios guardados en localStorage
    const usuarios = JSON.parse(localStorage.getItem(STORAGE_USERS)) || [];

    // Buscamos si existe un usuario con ese username y password
    const usuarioEncontrado = usuarios.find(function (usuario) {
        return usuario.username === username && usuario.password === password;
    });

    if (usuarioEncontrado) {

        // Guardamos el usuario en sessionStorage para mantener la sesión activa
        sessionStorage.setItem(STORAGE_SESSION, username);

        // Redirigimos a la página principal de anime
        window.location.href = "anime.html";

    } else {

        // Mostramos mensaje de error
        errorMsg.style.display = "block";
        errorMsg.textContent = "Usuario o contraseña incorrectos";

        alert("Usuario o contraseña incorrectos");
    }
}


/**
 * Función irARegistro()
 *
 * Redirige a la página de registro de usuario.
 */
function irARegistro() {
    window.location.href = "registro.html";
}


/**
 * Función mostrarError()
 *
 * Muestra un mensaje de error dentro del div errorMsg.
 */
function mostrarError(mensaje) {

    const errorMsg = document.getElementById("errorMsg");

    errorMsg.style.display = "block";
    errorMsg.textContent = mensaje;

    alert(mensaje);
}


/**
 * Función limpiarMensajeError()
 *
 * Oculta y limpia el mensaje de error antes de una nueva validación.
 */
function limpiarMensajeError() {

    const errorMsg = document.getElementById("errorMsg");

    errorMsg.style.display = "none";
    errorMsg.textContent = "";
}

/* Añadir las funciones que consideréis necesarias */