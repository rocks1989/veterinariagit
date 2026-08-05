const menuToggle = document.getElementById('menu-toggle');
    const mainNav = document.getElementById('main-nav');

    // Abre/Cierra al pulsar el logo
    menuToggle.addEventListener('click', () => {
        mainNav.classList.toggle('nav-active');
    });

    // Cierra automáticamente al elegir una sección
    document.querySelectorAll('.main-nav a').forEach(link => {
        link.addEventListener('click', () => {
            mainNav.classList.remove('nav-active');
        });
    });