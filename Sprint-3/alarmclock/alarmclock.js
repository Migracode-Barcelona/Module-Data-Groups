let timerInterval;

function setAlarm() {
  const alarmInput = document.getElementById("alarmSet");
  const timeDisplay = document.getElementById("timeRemaining");

  let totalSeconds = parseInt(alarmInput.value);

  if (!totalSeconds) {
    return;
  }

  clearInterval(timerInterval);

  function updateTimerDisplay(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    const displayMinutes = minutes < 10 ? "0" + minutes : minutes;
    const displaySeconds =
      remainingSeconds < 10 ? "0" + remainingSeconds : remainingSeconds;

    timeDisplay.innerText =
      "Time Remaining: " + displayMinutes + ":" + displaySeconds;
  }

  updateTimerDisplay(totalSeconds);

  timerInterval = setInterval(() => {
    totalSeconds--;
    updateTimerDisplay(totalSeconds);

    if (totalSeconds <= 0) {
      clearInterval(timerInterval);
      playAlarm();
      document.body.style.backgroundColor = "red";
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
  clearInterval(timerInterval);
  document.body.style.backgroundColor = "white";
}

window.onload = setup;
