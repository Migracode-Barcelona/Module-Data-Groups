var value = 0;
var alarmInterval;

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
}


function setAlarm() {
  const inputElement = document.getElementById("alarmSet");
  value = Number.parseInt(inputElement.value, 10);

  if (!Number.isFinite(value) || value < 0) return;

  const counterElement = document.getElementById("counter");
  counterElement.textContent = formatTime(value);

  clearInterval(alarmInterval);
  alarmInterval = setInterval(() => {
    if (value > 0) {
      value -= 1;
      counterElement.textContent = formatTime(value);
    }

    if (value <= 0) {
      clearInterval(alarmInterval);
      playAlarm();
    }
  }, 1000);
}




// DO NOT EDIT BELOW HERE

var audio = new Audio("alarmsound.mp3");

function setup() {
  document.getElementById("set").addEventListener("click", () => {
    setAlarm();
  });

  document.getElementById("stop").addEventListener("click", () => {
    pauseAlarm();
  });
}

function playAlarm() {
  audio.play();
}

function pauseAlarm() {
  audio.pause();
}

window.onload = setup;
