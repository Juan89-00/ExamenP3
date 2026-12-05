// controllers/catalogoController.js: lógica del GET /catalogo (ruta protegida por sesión)
// A esta ruta se llega desde authController.iniciarSesion (res.redirect('/catalogo')) cuando el login es correcto
// La protección es solo la revisión de req.session.usuario dentro de la función (no se usa middleware)

// Importa el modelo del catálogo
const catalogoModel = require('../models/catalogoModel');

async function consultarCatalogo(req, res) {
    try {
        // 401 (solo referencia): si no existe req.session.usuario, nadie ha iniciado sesión
        // El navegador manda la cookie sesion.sid y express-session recupera la sesión con ella
        if (!req.session.usuario) {
            // Va a catalogo.html SIN datos: catalogo.js muestra el aviso "Debes iniciar sesión" con un enlace al login
            // (no se manda al login de golpe)
            return res.redirect('/catalogo.html');
        }

        // Hay sesión: pide las frutas al modelo y espera la respuesta
        const frutas = await catalogoModel.consultarCatalogo();

        // Arma los parámetros de la URL: el nombre del usuario y la lista de frutas
        // JSON.stringify convierte el arreglo de frutas en un solo texto
        const parametros = new URLSearchParams({
            usuario: req.session.usuario.usuario,
            datos: JSON.stringify(frutas)
        });

        // Manda al navegador a catalogo.html con los datos en la URL; catalogo.js los lee y llena la página
        return res.redirect(`/catalogo.html?${parametros.toString()}`);
    }
    catch (error) {
        // Error inesperado (por ejemplo, tabla mal escrita): se imprime en la terminal
        console.error('Error al consultar el catálogo:', error);

        const aviso = new URLSearchParams({ mensaje: 'Error al consultar el catálogo' });

        // Muestra el aviso en el login
        return res.redirect(`/login.html?${aviso.toString()}`);
    }
}

// Se exporta un objeto, porque catalogoRoutes usa catalogoController.consultarCatalogo
module.exports = {
    consultarCatalogo
};
