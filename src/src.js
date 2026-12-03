console.log("Oi, mundo!")

const botaoEstrela = document.getElementById('star-eg');
const domenica = document.getElementById('domenica')

botaoEstrela.addEventListener('click', () => {domenica.currentTime = 0; domenica.play()})