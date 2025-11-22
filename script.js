// Referencias a elementos del DOM

const menuToggle = document.getElementById('menu-toggle');
const sidebar = document.getElementById('sidebar');
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// 1_ funcionalidad del menu Hamburguesa (Movil)
menuToggle.addEventListener('click', () => {
    sidebar.classList.toggle('active');
    // Mostrar/Ocultar Sidebar
});

document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {     // Solo en Movil
        if (!sidebar.contains(e.target) && e.target !== menuToggle) {
            sidebar.classList.remove('active');
        }

    }
});

// 2_ Tema oscuro/claro

themeToggle.addEventListener('click', () => {
    const isDark = body.getAttribute('data-theme') === 'dark';

    if (isDark) {
        body.removeAttribute ('data-theme');
        themeToggle.textContent = 'Modo Oscuro';
    } else {
        body.setAttribute('data-theme', 'dark');
        themeToggle.textContent = 'Modo Claro';
    }
});  
