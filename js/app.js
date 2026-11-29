const hoy = new Date();
const opciones = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
document.getElementById('fecha').textContent = hoy.toLocaleDateString('es-ES', opciones);
