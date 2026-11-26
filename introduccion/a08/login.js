const VALID_USER = "admin";
const VALID_PASSWORD = "1234";
const isBlocked = false;

const user = prompt("Usuario:");
const password = prompt("Contraseña:");

let message;

if (!user || !password) {
  message = "Debes introducir usuario y contraseña";
} else if (user !== VALID_USER) {
  message = "Usuario incorrecto";
} else if (password !== VALID_PASSWORD) {
  message = "Contraseña incorrecta";
} else if (isBlocked) {
  message = "Acceso denegado: cuenta bloqueada";
} else {
  message = "Acceso concedido";
}

alert(message);