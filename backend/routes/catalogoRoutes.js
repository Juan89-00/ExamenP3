// routes/catalogoRoutes.js: ruta del catálogo

const express = require('express');
const router = express.Router();
// Importa el controller del catálogo
const catalogoController = require('../controllers/catalogoController');

// GET (el único del proyecto): cuando alguien entra a /catalogo, ejecuta consultarCatalogo
router.get('/catalogo', catalogoController.consultarCatalogo);

module.exports = router;
