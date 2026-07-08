/* COVER SLIDER */

let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const totalSlides = slides.length;
let autoSlideInterval;

function changeSlide(direction) {
    if (totalSlides === 0) return;

    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');

    currentSlide += direction;
    if (currentSlide >= totalSlides) currentSlide = 0;
    if (currentSlide < 0) currentSlide = totalSlides - 1;

    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');

    resetAutoSlide();
}

function goToSlide(index) {
    if (totalSlides === 0) return;

    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');

    currentSlide = index;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');

    resetAutoSlide();
}

function startAutoSlide() {
    if (totalSlides > 0) {
        autoSlideInterval = setInterval(() => changeSlide(1), 5000);
    }
}

function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    startAutoSlide();
}

if (totalSlides > 0) {
    startAutoSlide();
}