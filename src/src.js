console.log("Oi, mundo!")

const botaoEstrela = document.getElementById('star-eg');
const domenica = new Audio("../sfx/domeeenica.mp3");

botaoEstrela.addEventListener('click', () => {domenica.currentTime = 0; domenica.play()})