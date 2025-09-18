let seconds = 0;
let minutes = 0;
let hours = 0;
let interval = null;

const tickSound = document.getElementById("tick-sound");

function updateDisplay() {
  const h = String(hours).padStart(2, '0');
  const m = String(minutes).padStart(2, '0');
  const s = String(seconds).padStart(2, '0');
  document.getElementById("display").textContent = `${h}:${m}:${s}`;
}

function start() {
  if (interval) return;

  interval = setInterval(() => {
    seconds++;
    if (seconds === 60) {
      seconds = 0;
      minutes++;
    }
    if (minutes === 60) {
      minutes = 0;
      hours++;
    }
    updateDisplay();
  }, 1000);

  // Inicia o som em loop ao clicar em start
  tickSound.currentTime = 0;
  tickSound.play();
}

function stop() {
  clearInterval(interval);
  interval = null;

  // Pausa o som ao clicar em stop
  tickSound.pause();
  tickSound.currentTime = 0;
}

function reset() {
  stop();
  seconds = 0;
  minutes = 0;
  hours = 0;
  updateDisplay();
}

updateDisplay();



