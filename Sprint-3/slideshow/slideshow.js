const images = [
    "./assets/cute-cat-a.png",
    "./assets/cute-cat-b.jpg",
    "./assets/cute-cat-c.jpg",
    // "./assets/cute-cat-d.jpg",
];
// // What do these three lines find, and where?
const backwardButton = document.querySelector("#backward-btn");
const forwardButton = document.querySelector("#forward-btn");
const slideshowImage = document.querySelector("#carousel-img");
const autoBackwardButton = document.querySelector("#auto-backward");
const autoForwardButton = document.querySelector("#auto-forward");
const stopButton = document.querySelector("#stop");

const intervalTime = 2000; // 2 seconds
let currentIndex = 0; // which image we are on
let timerId = null; // remembers the timer so we can stop it


function showImage(index) {
    // index is an empty box that gets filled with a number each time you call the function.
    if (slideshowImage) {
        slideshowImage.src = images[index];
        // gets one path from the array
        // slideshowImage.src = puts that path in the src of your <img>, so the browser loads the new picture.
    }
}

function goForward() {
  currentIndex = (currentIndex + 1) % images.length;
  showImage(currentIndex);
}

function goBackward() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  showImage(currentIndex);

}


// Turns both auto buttons off (true) or on (false)
function setAutoButtonsDisabled(isDisabled) {
  autoForwardButton.disabled = isDisabled;
  autoBackwardButton.disabled = isDisabled;
}


// Repeats goForward or goBackward every 2 seconds
function startAuto(moveFunction) {
  timerId = setInterval(moveFunction, intervalTime);
  setAutoButtonsDisabled(true);
}

function stopAuto() {
  clearInterval(timerId);
  setAutoButtonsDisabled(false);
}

forwardButton.addEventListener("click", goForward);
backwardButton.addEventListener("click", goBackward);
autoForwardButton.addEventListener("click", () => startAuto(goForward));
autoBackwardButton.addEventListener("click", () => startAuto(goBackward));
stopButton.addEventListener("click", stopAuto);

showImage(currentIndex);

// function showImage(index) {
//     // index is an empty box that gets filled with a number each time you call the function.
//     if (slideshowImage) {
//         slideshowImage.src = images[index];
//         // gets one path from the array
//         // slideshowImage.src = puts that path in the src of your <img>, so the browser loads the new picture.
//     }
// }



// // when someone clicks Backwards, go to the previous image and show it.
// backwardButton?.addEventListener("click", () => {
//     currentIndex = (currentIndex - 1 + images.length) % images.length;
//     // % images.length brings it back to between 0 and 3.
//     // + images.length stops the number from being negative. stops the number from going too low (below 0).

//     showImage(currentIndex);
// });

// forwardButton?.addEventListener("click", () => {
//     currentIndex = (currentIndex + 1) % 
//     //  stops the number from going too high (above 3).
//     showImage(currentIndex);
// });

// showImage(currentIndex);