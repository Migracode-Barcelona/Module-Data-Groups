const input = document.getElementById('input-time');
const setButton = document.getElementById('set-alarm');
const stopButton = document.getElementById('stop-alarm');
const display = document.getElementById('time-remaining');
const alarmSound = document.getElementById('alarm-sound');

let countdownInterval;

function formatTime(seconds) {
  const minutes = String(Math.floor(seconds / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');
  return `${minutes}:${secs}`;
}

setButton.addEventListener('click', () => {
  let time = Number(input.value);

  clearInterval(countdownInterval);
  display.textContent = formatTime(time);

  countdownInterval = setInterval(() => {
    time--;
    display.textContent = formatTime(time);

    if (time <= 0) {
      clearInterval(countdownInterval);
      document.body.style.backgroundColor = 'red';
      alarmSound.play();
    }
  }, 1000);
});

stopButton.addEventListener('click', () => {
  alarmSound.pause();
  alarmSound.currentTime = 0;
  document.body.style.backgroundColor = '';
});
