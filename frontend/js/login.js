// login.js: muestra en la página el mensaje que mandó el servidor por la URL
// (por ejemplo "Usuario o contraseña incorrectos" o "Sesión cerrada correctamente")

// Separa los parámetros de la URL: ?mensaje=...
const parametros = new URLSearchParams(window.location.search);
// mensaje: el texto que mandó el servidor (o null si la URL no trae ninguno)
const mensaje = parametros.get('mensaje');

// Si hay mensaje, lo escribe en el párrafo con id="mensaje" de login.html
if (mensaje) {
    document.getElementById('mensaje').textContent = mensaje;
}
