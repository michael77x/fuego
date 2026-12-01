(function () {
    var nav = document.getElementById('site-navbar');
    if (!nav) return;

    // Detectar profundidad contando ../ en la ruta del script navbar.js
    var scripts = document.querySelectorAll('script[src*="navbar"]');
    var depth = 0;
    for (var i = 0; i < scripts.length; i++) {
        var src = scripts[i].getAttribute('src');
        if (src) {
            var matches = src.match(/\.\.\//g);
            depth = matches ? matches.length : 0;
            break;
        }
    }
    
    // Construir base según profundidad
    var base = '';
    for (var i = 0; i < depth; i++) {
        base += '../';
    }

    nav.innerHTML = `
        <div class="logo">
            <a href="${base}index.html" style="text-decoration:none;color:inherit;display:flex;align-items:center;gap:10px;">
                <img src="${base}system/icono.png" alt="Logo" class="logo-icon">
                <span class="logo-text">Urb. Bonavila Etapa Fuego</span>
            </a>
        </div>
        <ul class="nav-links">
            <li><a href="${base}index.html" data-page="index">Inicio</a></li>
            <li><a href="${base}directorio.html" data-page="directorio">Directorio</a></li>
            <li><a href="${base}eventos.html" data-page="eventos">Eventos</a></li>
            <li><a href="${base}reuniones.html" data-page="reuniones">Reuniones</a></li>
            <li><a href="${base}emprendimientos.html" data-page="emprendimientos">Emprendimientos</a></li>
            <li><a href="${base}mapa.html" data-page="mapa">Mapa</a></li>
            <li><a href="${base}index.html#contacto">Contacto</a></li>
        </ul>
        <button class="menu-toggle" aria-label="Menú">☰</button>
    `;

    var filename = window.location.pathname.split('/').pop() || 'index.html';

    var pageMap = {
        'index.html': 'index',
        'directorio.html': 'directorio',
        'eventos.html': 'eventos',
        'reuniones.html': 'reuniones',
        'emprendimientos.html': 'emprendimientos',
        'mapa.html': 'mapa'
    };

    var activePage = pageMap[filename];

    if (!activePage && filename.startsWith('evento-')) {
        activePage = 'eventos';
    }

    if (!activePage && filename.startsWith('reunion-')) {
        activePage = 'reuniones';
    }

    if (activePage) {
        var link = nav.querySelector('a[data-page="' + activePage + '"]');
        if (link) link.classList.add('active');
    }
})();
