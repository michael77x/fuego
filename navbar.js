(function () {
    var nav = document.getElementById('site-navbar');
    if (!nav) return;

    var prefix = nav.getAttribute('data-root') || '';

    nav.innerHTML = `
        <div class="logo">
            <a href="${prefix}index.html" style="text-decoration:none;color:inherit;display:flex;align-items:center;gap:10px;">
                <img src="${prefix}system/icono.png" alt="Logo" class="logo-icon">
                <span class="logo-text">Urb. Bonavila Etapa Fuego</span>
            </a>
        </div>
        <ul class="nav-links">
            <li><a href="${prefix}index.html" data-page="index">Inicio</a></li>
            <li><a href="${prefix}directorio.html" data-page="directorio">Directorio</a></li>
            <li><a href="${prefix}eventos.html" data-page="eventos">Eventos</a></li>
            <li><a href="${prefix}reuniones.html" data-page="reuniones">Reuniones</a></li>
            <li><a href="${prefix}emprendimientos.html" data-page="emprendimientos">Emprendimientos</a></li>
            <li><a href="${prefix}mapa.html" data-page="mapa">Mapa</a></li>
            <li><a href="${prefix}index.html#contacto">Contacto</a></li>
        </ul>
        <button class="menu-toggle" aria-label="Menú">☰</button>
    `;

    // Marca el enlace activo según la página actual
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

    // Las páginas de eventos individuales resaltan "Eventos"
    if (!activePage && filename.startsWith('evento-')) {
        activePage = 'eventos';
    }

    // Las páginas de detalle de reuniones resaltan "Reuniones"
    if (!activePage && filename.startsWith('reunion-')) {
        activePage = 'reuniones';
    }

    if (activePage) {
        var link = nav.querySelector('a[data-page="' + activePage + '"]');
        if (link) link.classList.add('active');
    }
})();
