// script.js

document.addEventListener('DOMContentLoaded', function () {
    const heroSection = document.querySelector('.hero');

    // Change background image on click (example)
    heroSection.addEventListener('click', function () {
        heroSection.style.backgroundImage = "url('new-hero-bg.jpg')"; // Replace with another image URL
    });
});
