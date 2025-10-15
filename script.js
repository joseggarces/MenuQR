// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    // Obtener todos los botones de navegación
    const navButtons = document.querySelectorAll('.nav-btn');
    const menuSections = document.querySelectorAll('.menu-section');
    
    // Función para mostrar una sección específica
    function showSection(categoryId) {
        // Ocultar todas las secciones
        menuSections.forEach(section => {
            section.classList.remove('active');
        });
        
        // Remover clase active de todos los botones
        navButtons.forEach(btn => {
            btn.classList.remove('active');
        });
        
        // Mostrar la sección seleccionada
        const targetSection = document.getElementById(categoryId);
        if (targetSection) {
            targetSection.classList.add('active');
        }
        
        // Agregar clase active al botón correspondiente
        const activeButton = document.querySelector(`[data-category="${categoryId}"]`);
        if (activeButton) {
            activeButton.classList.add('active');
            
            // Hacer scroll horizontal para mostrar el botón activo
            activeButton.scrollIntoView({
                behavior: 'smooth',
                block: 'nearest',
                inline: 'center'
            });
        }
        
        // Scroll suave hacia arriba
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
    
    // Agregar event listener a cada botón
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            showSection(category);
        });
    });
    
    // Efecto de feedback táctil en los items del menú
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.addEventListener('touchstart', function() {
            this.style.opacity = '0.8';
        });
        
        item.addEventListener('touchend', function() {
            this.style.opacity = '1';
        });
    });
    
    // Mostrar la primera sección por defecto al cargar
    showSection('promos');
});

// Función para detectar cuando el usuario hace scroll
let lastScrollTop = 0;
const categoryNav = document.getElementById('categoryNav');

window.addEventListener('scroll', function() {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Agregar/quitar sombra al nav cuando se hace scroll
    if (scrollTop > 0) {
        categoryNav.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';
    } else {
        categoryNav.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
    
    lastScrollTop = scrollTop;
});