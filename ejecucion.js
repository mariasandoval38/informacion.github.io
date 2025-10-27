function mostrarInformacion(idgatitos){
    const panel = document.getElementById(idgatitos);

    if(panel){
        panel.style.display = 'flex';
        panel.style.justifyContent = 'center';
        panel.style.alignItems = 'center';
    }
}

function cerrarInformacion(idgatitos){
    const panel = document.getElementById(idgatitos);

    if(panel){
        panel.style.display = 'none';
    }
}
