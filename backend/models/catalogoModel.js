// models/catalogoModel.js: consulta las frutas del catálogo

const db = require('../config/database');

async function consultarCatalogo() {
    // SELECT trae las columnas; AS les pone el nombre que leerá catalogo.js
    // (id -> idFruta, nombre -> nombreFruta, emoji -> emojiFruta, etc.)
    // imagen: nombre del archivo de la imagen (el archivo está en frontend/img)
    // emoji: se muestra si la imagen no carga
    // precio y stock: se muestran en el cuadro lateral al elegir una fruta
    const sql = `SELECT id AS idFruta, nombre AS nombreFruta, emoji AS emojiFruta, imagen AS imagenFruta, precio AS precioFruta, stock AS stockFruta FROM frutas ORDER BY id`;
    // No hay "?" porque la consulta no necesita valores; [filas] es la lista de frutas
    const [filas] = await db.execute(sql);
    // Regresa el arreglo de frutas al controller
    return filas;
}

// Se exporta un objeto, porque el controller usa catalogoModel.consultarCatalogo()
module.exports = { consultarCatalogo };
