const fechaInicio = new Date(2026, 2, 21, 8, 0, 0); 

function actualizarReloj() {
    const ahora = new Date();
    const diferencia = ahora - fechaInicio;

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferencia / (1000 * 60 * 60)) % 24);
    const minutos = Math.floor((diferencia / (1000 * 60)) % 60);
    const segundos = Math.floor((diferencia / 1000) % 60);

    const textoContador = dias + " días " + horas + " h " + minutos + " m " + segundos + " s ";
    
    document.getElementById('contador').innerText = textoContador;
}

setInterval(actualizarReloj, 1000);
actualizarReloj();