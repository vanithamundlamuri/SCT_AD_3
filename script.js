let startTime = 0;
let elapsedTime = 0;
let timerInterval;

function updateDisplay() {
  let time = Date.now() - startTime + elapsedTime;
  
  let milliseconds = Math.floor((time % 1000) / 10);
  let seconds = Math.floor((time / 1000) % 60);
  let minutes = Math.floor((time / (1000 * 60)) % 60);

  let formattedTime =
    (minutes < 10 ? "0" : "") + minutes + ":" +
    (seconds < 10 ? "0" : "") + seconds + ":" +
    (milliseconds < 10 ? "0" : "") + milliseconds;

  document.getElementById("display").textContent = formattedTime;
}

function startTimer() {
  if (!timerInterval) {
    startTime = Date.now();
    timerInterval = setInterval(updateDisplay, 10);
  }
}

function pauseTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
    elapsedTime += Date.now() - startTime;
  }
}

function resetTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  startTime = 0;
  elapsedTime = 0;
  document.getElementById("display").textContent = "00:00:00";
}
