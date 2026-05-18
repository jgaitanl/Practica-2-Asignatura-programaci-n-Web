/*
==================================================
REGISTRO.JS
Gestiona el formulario de registro de usuarios.
Incluye validaciones, carga de poblaciones,
autocompletado de código postal y almacenamiento
en localStorage.
==================================================
*/

// Espera a que todo el HTML esté cargado antes de ejecutar el código
document.addEventListener("DOMContentLoaded", iniciarRegistro);


/*
==================================================
FUNCIÓN iniciarRegistro()
==================================================
Inicializa la página de registro:
1. Carga las poblaciones en el desplegable.
2. Asocia eventos a los campos y botones.
*/
function iniciarRegistro() {

    cargarPoblaciones();

    document.getElementById("city")
        .addEventListener("change", rellenarCodigoPostal);

    document.getElementById("postalCode")
        .addEventListener("blur", validarCodigoPostal);

    document.getElementById("email")
        .addEventListener("input", autocompletarEmail);

    document.getElementById("saveButton")
        .addEventListener("click", registrarUsuario);

    document.getElementById("backToLoginButton")
        .addEventListener("click", volverLogin);
}


/*
==================================================
FUNCIÓN cargarPoblaciones()
==================================================
Carga en el select las poblaciones definidas
en config.js.
*/
function cargarPoblaciones() {

    const select = document.getElementById("city");

    select.innerHTML = "<option value=''>Selecciona una población</option>";

    poblaciones.forEach(function (p) {
        const option = document.createElement("option");

        option.value = p.name;
        option.textContent = p.name;

        select.appendChild(option);
    });
}


/*
==================================================
FUNCIÓN rellenarCodigoPostal()
==================================================
Cuando el usuario selecciona una población,
se rellena automáticamente su código postal.
*/
function rellenarCodigoPostal() {

    const ciudad = document.getElementById("city").value;
    const cpInput = document.getElementById("postalCode");

    const poblacionEncontrada = poblaciones.find(function (p) {
        return p.name === ciudad;
    });

    if (poblacionEncontrada) {
        cpInput.value = poblacionEncontrada.postalCode;
    }
}


/*
==================================================
FUNCIÓN validarCodigoPostal()
==================================================
Si el usuario escribe el código postal manualmente,
se comprueba si existe una población asociada.
*/
function validarCodigoPostal() {

    const cp = document.getElementById("postalCode").value.trim();
    const select = document.getElementById("city");

    if (cp === "") {
        return;
    }

    const poblacionEncontrada = poblaciones.find(function (p) {
        return p.postalCode === cp;
    });

    if (poblacionEncontrada) {
        select.value = poblacionEncontrada.name;
    } else {
        alert("El código postal no corresponde a ninguna población registrada.");
        select.value = "";
    }
}


/*
==================================================
FUNCIÓN autocompletarEmail()
==================================================
Cuando el usuario escribe @, se sustituye por
@uoc.edu, tal como pide el enunciado.
*/
function autocompletarEmail() {

    const input = document.getElementById("email");

    if (input.value.endsWith("@")) {
        input.value = input.value.replace("@", "@uoc.edu");
    }
}


/*
==================================================
FUNCIÓN registrarUsuario()
==================================================
Valida todos los campos del formulario.
Si todo es correcto, crea un nuevo usuario
y lo guarda en localStorage.
*/
function registrarUsuario() {

    const name = document.getElementById("name").value.trim();
    const surname = document.getElementById("surname").value.trim();
    const address = document.getElementById("address").value.trim();
    const city = document.getElementById("city").value;
    const postalCode = document.getElementById("postalCode").value.trim();
    const email = document.getElementById("email").value.trim();
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    const password2 = document.getElementById("password2").value.trim();

    // Validación de campos obligatorios
    if (!name || !surname || !address || !city || !postalCode || !email || !username || !password || !password2) {
        alert("Todos los campos son obligatorios.");
        return;
    }

    // Validación del código postal
    const cpExiste = poblaciones.some(function (p) {
        return p.postalCode === postalCode;
    });

    if (!cpExiste) {
        alert("El código postal no es válido.");
        return;
    }

    // Validación del email
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!regexEmail.test(email)) {
        alert("El email no tiene un formato válido.");
        return;
    }

    // Validación de contraseñas iguales
    if (password !== password2) {
        alert("Las contraseñas no coinciden.");
        return;
    }

    // Validación de contraseña segura
    const regexPassword = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&.#_-]).{8,}$/;

    if (!regexPassword.test(password)) {
        alert("La contraseña debe tener mínimo 8 caracteres, letras, números y un carácter especial.");
        return;
    }

    // Recuperamos usuarios existentes
    const usuarios = JSON.parse(localStorage.getItem(STORAGE_USERS)) || [];

    // Comprobamos si el usuario ya existe
    const existe = usuarios.some(function (user) {
        return user.username === username;
    });

    if (existe) {
        alert("Ese usuario ya está registrado.");
        return;
    }

    // Creamos el nuevo usuario usando la clase User
    const nuevoUsuario = new User(
        name,
        surname,
        address,
        city,
        postalCode,
        email,
        username,
        password
    );

    // Guardamos el usuario usando el método save() de la clase
    const resultado = nuevoUsuario.save();

    alert(resultado.message);

    if (resultado.ok) {
        window.location.href = "index.html";
    }
}


/*
==================================================
FUNCIÓN volverLogin()
==================================================
Vuelve a la página inicial de login.
*/
function volverLogin() {
    window.location.href = "index.html";
}