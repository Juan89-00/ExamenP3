// app.js: archivo principal; arma el servidor, la sesión y conecta las rutas
// No hay middleware propio: la revisión de la sesión se hace dentro del controller

// Importa Express, la librería que crea el servidor y maneja las rutas
const express = require('express');
// Importa express-session, que crea y administra las sesiones y su cookie
const session = require('express-session');
// Importa crypto, un módulo que YA viene con Node (por eso no se instala); "node:" indica que es interno
const crypto = require('node:crypto');
// Importa path, otro módulo interno de Node, para armar rutas de carpetas
const path = require('path');
// Lee el archivo .env y guarda sus valores en process.env (DB_HOST, SESSION_SECRET, etc.)
require('dotenv').config();
// Importa las rutas de login y logout (las funciones que las atienden están en authController)
const authRoutes = require('./routes/authRoutes');
// Importa la ruta del catálogo
const catalogoRoutes = require('./routes/catalogoRoutes');

// Crea la aplicación (el servidor)
const app = express();

// convierte los datos que envía un formulario HTML en el objeto req.body
app.use(express.urlencoded({ extended: true }));
// lee cuerpos en formato JSON
app.use(express.json());

// DEBE ir antes de las rutas, para que req.session exista dentro de ellas
app.use(session({
    // Nombre con el que el navegador guarda la cookie (lo ves en F12 -> Application -> Cookies)
    name: 'sesion.sid',
    // Clave para firmar la cookie y detectar si alguien la altera
    // "||" significa "o": si no hay SESSION_SECRET en el .env, genera una clave aleatoria (cambia en cada reinicio)
    secret: process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex'),
    // false: no vuelve a guardar la sesión si no cambió nada
    resave: false,
    // false: no crea sesión ni cookie para visitantes que no han iniciado sesión
    saveUninitialized: false,
    // Opciones de la cookie
    cookie: {
        // true: el JavaScript del navegador NO puede leer la cookie (protege contra robo por scripts)
        httpOnly: true,
        // false: la cookie viaja también por HTTP; en producción debe ser true (HTTPS)
        secure: false,
        // lax: el navegador no manda la cookie en peticiones que vienen de otros sitios (reduce riesgos CSRF)
        sameSite: 'lax',
        // Duración en milisegundos: 1000 ms * 60 s * 30 min = 30 minutos
        maxAge: 1000 * 60 * 30
    }
}));

// Hace públicos los archivos de la carpeta frontend (HTML, CSS, JS e imágenes)
// __dirname es la carpeta de app.js (backend); '../frontend' sube un nivel y entra a frontend
// index: 'login.html' hace que al entrar a http://localhost:3000 se muestre el login (sin ruta extra ni redirección)
app.use(express.static(path.join(__dirname, '../frontend'), { index: 'login.html' }));

// Conecta las rutas POST /login y POST /logout
app.use(authRoutes);
// Conecta la ruta GET /catalogo
app.use(catalogoRoutes);

// Deja el servidor escuchando en el puerto 3000; la función se ejecuta una vez al arrancar
app.listen(3000, () =>
{
    console.log('Servidor ejecutandose en el puerto 3000');
});
