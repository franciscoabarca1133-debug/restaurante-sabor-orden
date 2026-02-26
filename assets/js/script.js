function procesarReserva() {
    // 1. Capturamos los datos
    const nombre = document.getElementById('nombreCliente').value;
    const fecha = document.getElementById('fechaReserva').value;
    const mensaje = document.getElementById('mensajeExito');

    if (nombre === "" || fecha === "") {
        alert("Por favor, rellena todos los campos."); // Alerta simple
    } else {
        // 2. Alerta de éxito
        alert("¡Datos capturados con éxito!");

        // 3. Modificamos el contenido del DOM
        mensaje.innerText = `¡Gracias ${nombre}! Reserva lista para el ${fecha}.`;
        
        // 4. Modificamos el estilo del DOM
        mensaje.style.color = "green";
        mensaje.style.fontSize = "1.2rem";
    }
    function mostrarConfirmacion() {
    // Esta es la alerta que aparecerá en pantalla
    alert("¡Su reserva está confirmada! Lo esperamos en Sabor & Orden.");
}
}function mostrarConfirmacion() {
    // Esta es la alerta que aparecerá en pantalla
    alert("¡Su reserva está confirmada! Lo esperamos en Sabor & Orden.");
}