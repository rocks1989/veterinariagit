// 1. Seleccionamos los elementos del DOM
const video = document.getElementById('miVideo');
const btnPlayPause = document.getElementById('btnPlayPause');
const contenedorVideo = document.getElementById('contenedorVideo');

// 2. Función principal para alternar entre Play y Pause
function togglePlay() {
  // La propiedad .paused devuelve true si el video está pausado
  if (video.paused) {
    video.play();
    btnPlayPause.textContent = 'Pausar';
    // Agregamos una clase para ocultar el botón por CSS
    contenedorVideo.classList.add('reproduciendo');
  } else {
    video.pause();
    btnPlayPause.textContent = 'Reproducir';
    // Quitamos la clase para que el botón vuelva a verse siempre
    contenedorVideo.classList.remove('reproduciendo');
  }
}

// 3. Escuchamos el evento de clic en el botón
btnPlayPause.addEventListener('click', togglePlay);

// Opcional: También permite pausar/reproducir haciendo clic en cualquier parte del video
video.addEventListener('click', togglePlay);