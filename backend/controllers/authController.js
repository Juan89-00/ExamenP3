// controllers/authController.js: lógica del login y del logout
// El controller recibe la petición, valida, llama al modelo y decide la respuesta

// Importa el modelo de usuarios
const usuarioModel = require('../models/usuarioModel');

// Función auxiliar: regresa a login.html con un mensaje que se mostrará en la interfaz
// res es la respuesta; mensaje es el texto a mostrar
function volverALogin(res, mensaje) {
    // Arma el parámetro de la URL: { mensaje } equivale a { mensaje: mensaje }
    const parametros = new URLSearchParams({ mensaje });

    // redirect le dice al navegador "ve a esta dirección"; toString() codifica el texto para la URL
    return res.redirect(`/login.html?${parametros.toString()}`);
}

// Función del POST /login; es async porque usa await
async function iniciarSesion(req, res) {
    // Si algo dentro del try falla, el programa salta al catch en lugar de caerse
    try {
        // Saca usuario y contraseña de req.body; los nombres coinciden con los "name" de login.html
        // ?? {} significa "si req.body no existe, usa un objeto vacío"
        const { usuario, contrasena } = req.body ?? {};

        // Si el usuario es texto, le quita espacios (trim); si no, queda vacío ''
        const nombreUsuario = typeof usuario === 'string' ? usuario.trim() : '';
        // La contraseña se deja tal cual (no se recorta ni se cambia)
        const clave = typeof contrasena === 'string' ? contrasena : '';

        // 400 (solo referencia; la respuesta real es un redirect): datos faltantes
        // !nombreUsuario es verdadero cuando el texto está vacío
        if (!nombreUsuario) {
            // return corta la función aquí
            return volverALogin(res, 'El usuario es obligatorio');
        }

        if (!clave) {
            return volverALogin(res, 'La contraseña es obligatoria');
        }

        // Pregunta al modelo si existe un usuario con ese nombre y contraseña; await espera la respuesta de MySQL
        const usuarioEncontrado = await usuarioModel.validarUsuario(nombreUsuario, clave);

        // 401 (solo referencia): si no hubo coincidencia, usuarioEncontrado es undefined
        if (!usuarioEncontrado) {
            return volverALogin(res, 'Usuario o contraseña incorrectos');
        }

        // AQUÍ se crea la sesión: se guardan datos del usuario en req.session
        // express-session genera el id de sesión y manda la cookie sesion.sid al navegador
        // La contraseña NO se guarda en la sesión
        req.session.usuario = {
            id: usuarioEncontrado.idUsuario,     // id del usuario
            usuario: usuarioEncontrado.usuario   // nombre de usuario para mostrarlo en el catálogo
        };

        // Todo salió bien: manda al navegador directo a la ruta GET /catalogo (sin botones ni pantallas intermedias)
        return res.redirect('/catalogo');
    }
    // Si hubo un error inesperado (por ejemplo MySQL apagado), cae aquí
    catch (error) {
        // Imprime el error en la terminal de Node para ver la causa
        console.error('Error al iniciar sesión:', error);
        // Muestra un mensaje general al usuario en la interfaz
        return volverALogin(res, 'Error al iniciar sesión');
    }
}

// Función del POST /logout
function cerrarSesion(req, res) {
    // destroy borra la sesión del servidor; recibe una función que se ejecuta al terminar
    req.session.destroy((error) => {
        // Si no se pudo borrar, responde con un error 500 (fallo del servidor)
        if (error) {
            console.error('Error al cerrar la sesión:', error);
            return res.status(500).send('No se pudo cerrar la sesión');
        }

        // Le pide al navegador que borre la cookie
        // Las opciones deben ser las mismas con las que se creó, o no se borra
        res.clearCookie('sesion.sid', {
            path: '/',
            sameSite: 'lax',
            secure: false
        });

        // Regresa al login con un aviso que se muestra en la interfaz
        return volverALogin(res, 'Sesión cerrada correctamente');
    });
}

// Exporta las dos funciones para que authRoutes las use
module.exports = {
    iniciarSesion,
    cerrarSesion
};
