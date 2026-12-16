const images = [
    "./assets/cute-cat-a.png",
    "./assets/cute-cat-b.jpg",
    "./assets/cute-cat-c.jpg",
    "./assets/cute-cat-d.jpg",
];

const backwardButton = document.querySelector("#backward-btn");
const forwardButton = document.querySelector("#forward-btn");
const slideshowImage = document.querySelector("#carousel-img") || document.querySelector("img");

let currentIndex = 0;

function showImage(index) {
    if (slideshowImage) {
        slideshowImage.src = images[index];
    }
}

backwardButton?.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showImage(currentIndex);
});

forwardButton?.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % images.length;
    showImage(currentIndex);
});

showImage(currentIndex);