const destinos = [
    "¡Hoy es un gran día para surfear en El Tunco!",
    "¿Qué tal una caminata por el Volcán de Santa Ana?",
    "Suchitoto te espera con sus calles empedradas.",
    "El Lago de Coatepeque tiene el agua perfecta hoy.",
    "No olvides pasar por unas pupusas de Olocuilta."
];

const botonExplorar = document.getElementById('btn-explorar');

botonExplorar.addEventListener('click', () => {
    // Generar un número aleatorio basado en la lista de destinos
    const indiceAleatorio = Math.floor(Math.random() * destinos.length);
    const mensaje = destinos[indiceAleatorio];
    
    // Mostrar una alerta interactiva
    alert(`💡 Recomendación del día: ${mensaje}`);
});