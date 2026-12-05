// models/usuarioModel.js: habla con la base de datos para validar usuarios
// El modelo solo consulta MySQL: no valida campos ni responde al navegador

// Importa la conexión (pool) a MySQL
const db = require('../config/database');

// Busca un usuario con ese nombre y contraseña; si no existe regresa undefined
async function validarUsuario(usuario, contrasena) {
    // Consulta SQL. Los "?" son marcadores: los valores se mandan aparte,
    // lo que evita la inyección SQL (alguien escribiendo SQL dentro del campo)
    // "id AS idUsuario" renombra la columna id para usarla con ese nombre en el controller
    // La contraseña se acepta en texto normal o cifrada con SHA-256 (así se guarda en tienda_frutas.sql):
    // SHA2(?, 256) cifra lo que escribió la persona para compararlo con lo guardado
    const sql = `SELECT id AS idUsuario, usuario
        FROM usuarios
        WHERE usuario = ? AND (contrasena = ? OR contrasena = SHA2(?, 256))`;

    // execute ejecuta el SQL; el arreglo da los valores en el MISMO orden que los "?"
    // Devuelve dos cosas y [filas] toma solo la primera: la lista de filas encontradas
    const [filas] = await db.execute(sql, [usuario, contrasena, contrasena]);

    // filas[0] es la primera fila (el usuario). Si no hubo coincidencias, filas está vacío y esto es undefined
    return filas[0];
}

// IMPORTANTE: se exporta un OBJETO con la función, porque el controller la llama como usuarioModel.validarUsuario(...)
module.exports = { validarUsuario };
