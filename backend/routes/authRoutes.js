// routes/authRoutes.js: dice qué función atiende cada ruta de autenticación

// Importa Express
const express = require('express');
// Crea un Router: un "mini servidor" que solo contiene rutas
const router = express.Router();
// Importa el controller con las funciones iniciarSesion y cerrarSesion
const authController = require('../controllers/authController');

// POST #1: cuando el formulario del login envía los datos a /login, ejecuta iniciarSesion
router.post('/login', authController.iniciarSesion);
// POST #2: cuando se presiona "Cerrar sesión", ejecuta cerrarSesion
router.post('/logout', authController.cerrarSesion);

// Exporta el router para que app.js lo use con app.use
module.exports = router;
