let currentSlide = 0;
const totalSlides = 4;
const track = document.getElementById("sliderTrack");
const dots = document.querySelectorAll("#sliderDots .dot");
const sliderEl = document.getElementById("homeSlider");

function updateSlider() {
    if (!track) return;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === currentSlide);
    });
}

function moveSlide(step) {
    currentSlide = (currentSlide + step + totalSlides) % totalSlides;
    updateSlider();
}

function goToSlide(index) {
    currentSlide = index;
    updateSlider();
}

let autoSlide = setInterval(() => moveSlide(1), 4500);

if (sliderEl) {
    sliderEl.addEventListener("mouseenter", () => clearInterval(autoSlide));
    sliderEl.addEventListener("mouseleave", () => {
        autoSlide = setInterval(() => moveSlide(1), 4500);
    });
}