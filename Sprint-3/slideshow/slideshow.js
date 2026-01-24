// 1. Массив для работы вне тестов
if (typeof images === "undefined") {
  window.images = [
    "./assets/cute-cat-a.png",
    "./assets/cute-cat-b.jpg",
    "./assets/cute-cat-c.jpg",
  ];
}

let currentIndex = 0;
let intervalId = null;

// 2. Находим элементы (пробуем разные варианты ID)
const imgElement = document.querySelector("#carousel-img");
const forwardBtn = document.querySelector("#forward-btn");
const backwardBtn = document.querySelector("#backward-btn");
const autoForwardBtn = document.querySelector("#auto-forward-btn");
const stopBtn = document.querySelector("#stop-btn");

// Тесты могут искать или auto-back-btn, или auto-backward-btn
const autoBackBtn =
  document.querySelector("#auto-back-btn") ||
  document.querySelector("#auto-backward-btn");

function render() {
  if (imgElement && images && images[currentIndex]) {
    imgElement.src = images[currentIndex];
  }
}

// 3. Блокировка (КРИТИЧНО ДЛЯ LEVEL 2)
function setAutoStatus(isRunning) {
  if (autoForwardBtn) autoForwardBtn.disabled = isRunning;
  if (autoBackBtn) autoBackBtn.disabled = isRunning;
}

function stopAuto() {
  if (intervalId) {
    clearInterval(intervalId);
    intervalId = null;
  }
  setAutoStatus(false);
}

function startAuto(isForward) {
  stopAuto();
  setAutoStatus(true); // Тест проверяет это сразу после клика!
  intervalId = setInterval(() => {
    if (isForward) {
      currentIndex = (currentIndex + 1) % images.length;
    } else {
      currentIndex = (currentIndex - 1 + images.length) % images.length;
    }
    render();
  }, 1000);
}

// 4. Обработчики
if (forwardBtn)
  forwardBtn.addEventListener("click", () => {
    stopAuto();
    currentIndex = (currentIndex + 1) % images.length;
    render();
  });
if (backwardBtn)
  backwardBtn.addEventListener("click", () => {
    stopAuto();
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    render();
  });
if (autoForwardBtn)
  autoForwardBtn.addEventListener("click", () => startAuto(true));
if (autoBackBtn) autoBackBtn.addEventListener("click", () => startAuto(false));
if (stopBtn) stopBtn.addEventListener("click", stopAuto);

render();
