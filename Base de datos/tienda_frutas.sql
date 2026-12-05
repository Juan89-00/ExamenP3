-- ====================================================================
-- tienda_frutas.sql
-- Base de datos para XAMPP (phpMyAdmin > Importar).
--
-- Qué hace este script:
--   1) Crea la base `tienda_frutas` (si no existe).
--   2) Borra y vuelve a crear las tablas `frutas` y `usuarios`.
--   3) Inserta dos usuarios de prueba y nueve frutas.
--
-- Tabla usuarios:
--   id         Identificador autoincremental (clave primaria).
--   usuario    Correo del usuario (se usa como nombre de usuario), único, hasta 50 caracteres.
--   contrasena Contraseña guardada con SHA-256 (64 caracteres).
--
-- Tabla frutas:
--   id      Identificador autoincremental (clave primaria).
--   nombre  Nombre de la fruta.
--   emoji   Emoji que se muestra si la imagen no carga.
--   imagen  Nombre del archivo de la imagen (está en frontend/img).
--   precio  Precio por kilo, con 2 decimales.
--   stock   Existencias; 0 significa agotado.
--
-- Usuarios de prueba: juan90@gmil.com y napo90@gmail.com (contraseña 90909090 en los dos)
-- ====================================================================
CREATE DATABASE IF NOT EXISTS tienda_frutas
  CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE tienda_frutas;

DROP TABLE IF EXISTS frutas;
DROP TABLE IF EXISTS usuarios;

CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario VARCHAR(50) NOT NULL UNIQUE,
    contrasena CHAR(64) NOT NULL          -- guardada con SHA-256
) ENGINE=InnoDB;

CREATE TABLE frutas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL,
    emoji VARCHAR(10),
    imagen VARCHAR(50),
    precio DECIMAL(8,2) NOT NULL,
    stock INT NOT NULL DEFAULT 0
) ENGINE=InnoDB;

-- SHA2(texto, 256) cifra la contraseña antes de guardarla
INSERT INTO usuarios (usuario, contrasena) VALUES
('juan90@gmil.com',  SHA2('90909090', 256)),
('napo90@gmail.com', SHA2('90909090', 256));

INSERT INTO frutas (nombre, emoji, imagen, precio, stock) VALUES
('Manzana', '🍎', 'manzana.jpg', 35.00, 40),
('Melon',   '🍈', 'melon.jpg',   28.00, 15),
('Mango',   '🥭', 'mango.jpg',   45.00, 25),
('Sandia',  '🍉', 'sandia.jpg',  18.00, 10),
('Papaya',  '🍈', 'papaya.jpg',  30.00, 0),
('Kiwi',    '🥝', 'kiwi.jpg',    80.00, 12),
('Naranja', '🍊', 'naranja.jpg', 20.00, 60),
('Platano', '🍌', 'platano.jpg', 22.00, 50),
('Limón',   '🍋', 'limon.jpg',   25.00, 35);
