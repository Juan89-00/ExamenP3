// catalogo.js: lee las frutas de la URL y crea las tarjetas de catalogo.html
// No redirige: si no hay sesión, solo muestra un aviso con un enlace al login

// Elementos de la página donde se va a escribir
const rejilla = document.getElementById('rejilla');
const lateral = document.getElementById('lateral');

// Separa los parámetros de la URL: ?usuario=...&datos=...
const parametros = new URLSearchParams(window.location.search);
// datos: el texto JSON con la lista de frutas (o null si la URL no lo trae)
const datos = parametros.get('datos');
// usuario: el nombre del usuario que inició sesión
const usuario = parametros.get('usuario');

// Muestra el aviso de "sin sesión" con un enlace para ir al login (no cambia de página por sí solo)
function avisarSinSesion() {
    rejilla.innerHTML = '';
    const p = document.createElement('p');
    p.textContent = 'Debes iniciar sesión para ver el catálogo. ';
    const a = document.createElement('a');
    a.href = 'login.html';
    a.textContent = 'Ir al inicio de sesión';
    p.appendChild(a);
    rejilla.appendChild(p);
    lateral.textContent = '';
}

// Muestra en el cuadro lateral el nombre, el precio y el stock de la fruta elegida
// Los datos ya vienen en la URL, por eso no hace falta pedir nada más al servidor
function mostrarDetalle(fruta) {
    // Borra lo que hubiera en el cuadro
    lateral.innerHTML = '';

    const nombre = document.createElement('strong');
    nombre.textContent = fruta.nombreFruta;

    const precio = document.createElement('div');
    precio.textContent = '$' + fruta.precioFruta + ' / kg';

    // Si hay existencias muestra cuántas; si no, avisa que está agotado
    const stock = document.createElement('div');
    if (fruta.stockFruta > 0) {
        stock.textContent = fruta.stockFruta + ' disp.';
    } else {
        stock.textContent = 'Agotado';
        stock.className = 'agotado';
    }

    lateral.appendChild(nombre);
    lateral.appendChild(precio);
    lateral.appendChild(stock);
}

// Crea la tarjeta de una fruta (título + caja con imagen) y la agrega a la rejilla
function crearTarjeta(fruta) {
    const div = document.createElement('div');
    div.className = 'fruta';

    // Título con el nombre de la fruta
    const titulo = document.createElement('h3');
    titulo.textContent = fruta.nombreFruta;

    // Caja (botón) que contiene la imagen; al hacer clic muestra el detalle
    const caja = document.createElement('button');
    caja.type = 'button';
    caja.className = 'caja';
    caja.setAttribute('aria-label', 'Ver ' + fruta.nombreFruta);

    // Imagen de la fruta: /img/ es la carpeta frontend/img, que express.static ya sirve
    const imagen = document.createElement('img');
    imagen.src = '/img/' + fruta.imagenFruta;
    imagen.alt = fruta.nombreFruta;
    imagen.className = 'imagen-fruta';
    // Si la imagen no existe o no carga, la oculta y pone el emoji de la fruta
    imagen.onerror = function () {
        imagen.hidden = true;
        caja.textContent = fruta.emojiFruta || '🍎';
    };
    caja.appendChild(imagen);

    // Al hacer clic: marca esta caja como activa y muestra el detalle de la fruta
    caja.addEventListener('click', function () {
        document.querySelectorAll('.caja').forEach(function (c) {
            c.classList.remove('activa');
        });
        caja.classList.add('activa');
        mostrarDetalle(fruta);
    });

    div.appendChild(titulo);
    div.appendChild(caja);
    rejilla.appendChild(div);
}

// Si no hay datos, la persona no pasó por GET /catalogo (no hay sesión)
if (!datos) {
    avisarSinSesion();
} else {
    // Escribe el nombre del usuario en la cabecera
    document.getElementById('usuarioActivo').textContent = usuario;

    // JSON.parse convierte el texto de la URL otra vez en un arreglo de frutas
    const frutas = JSON.parse(datos);

    // Catálogo vacío: avisa y termina
    if (frutas.length === 0) {
        rejilla.textContent = 'No hay frutas en el catálogo';
    } else {
        // forEach repite la función por cada fruta
        frutas.forEach(crearTarjeta);
    }
}
