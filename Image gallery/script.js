let currentImageIndex = 0;
const images = document.querySelectorAll(".gallery img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

function openLightbox() {
    lightbox.style.display = "block";
}

function closeLightbox() {
    lightbox.style.display = "none";
}

function currentSlide(index) {
    currentImageIndex = index - 1;
    showImage();
}

function changeSlide(step) {
    currentImageIndex += step;
    if (currentImageIndex >= images.length) currentImageIndex = 0;
    if (currentImageIndex < 0) currentImageIndex = images.length - 1;
    showImage();
}

function showImage() {
    lightboxImg.src = images[currentImageIndex].src;
}