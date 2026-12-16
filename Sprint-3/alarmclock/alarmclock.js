let timer;

function formatTime(totalSeconds) {
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function setAlarm() {
  const title = document.getElementById("timeRemaining");
  let timeLeft = Number(document.getElementById("alarmSet").value);

  // reset from any earlier alarm
  clearInterval(timer);
  pauseAlarm();
  document.body.style.backgroundColor = "";

  // empty, negative or not a number: show 00:00 and stop
  if (!timeLeft || timeLeft < 0) {
    title.innerText = "Time Remaining: 00:00";
    return;
  }

  title.innerText = `Time Remaining: ${formatTime(timeLeft)}`;

  timer = setInterval(() => {
    timeLeft -= 1;
    title.innerText = `Time Remaining: ${formatTime(timeLeft)}`;

    if (timeLeft <= 0) {
      clearInterval(timer);
      document.body.style.backgroundColor = "tomato";
      audio.loop = true; // keep playing until "Stop Alarm"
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
