// Obtener el botón y el body del documento
const themeToggleButton = document.getElementById('theme-toggle');
const body = document.body;

// Añadir un listener para el evento 'click'
themeToggleButton.addEventListener('click', () => {
    // Alternar la clase 'dark-mode' en el body
    body.classList.toggle('dark-mode');

    // Cambiar el texto del botón según el modo actual
    if (body.classList.contains('dark-mode')) {
        themeToggleButton.textContent = 'Modo Claro';
    } else {
        themeToggleButton.textContent = 'Modo Oscuro';
    }
});