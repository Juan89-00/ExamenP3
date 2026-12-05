// config/database.js: crea la conexión (pool) a MySQL que usan los modelos

// Importa mysql2 en su versión con promesas (permite usar async/await)
const mysql = require('mysql2/promise');
// Lee el archivo .env y guarda sus valores en process.env
require('dotenv').config();

// Un pool es un grupo de conexiones listas para usarse; los datos salen del archivo .env
const pool = mysql.createPool({
    host: process.env.DB_HOST,              // servidor de MySQL (localhost)
    user: process.env.DB_USER,              // usuario de MySQL (root en XAMPP)
    password: process.env.DB_PASSWORD,      // contraseña (vacía en XAMPP)
    database: process.env.DB_NAME,          // base de datos: tienda_frutas
    port: Number(process.env.DB_PORT)       // puerto, convertido de texto a número
});

// Exporta el pool para que los modelos lo importen con require('../config/database')
module.exports = pool;
