// script.js
let currentIndex = 0;
const slides = document.querySelectorAll('.testi-card');
const dots = document.querySelectorAll('.p-dot');
const wrapper = document.querySelector('.testi-wrapper');

function currentSlide(index) {
    currentIndex = index;
    updateSlider();
}

function updateSlider() {
    // Geser wrapper sesuai index (0, -100%, -200%, -300%)
    wrapper.style.transform = `translateX(-${currentIndex * 100}%)`;
    
    // Update active class pada dots
    dots.forEach((dot, index) => {
        if (index === currentIndex) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

// Opsional: Auto slide setiap 5 detik
setInterval(() => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateSlider();
}, 5000);