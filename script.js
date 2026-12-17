// script.js: small enhancements for the Takamul page

document.addEventListener('DOMContentLoaded', function () {
    // Fade sections in as they scroll into view
    const sections = document.querySelectorAll('section');
    if (!('IntersectionObserver' in window)) return;

    sections.forEach(function (section) {
        section.classList.add('reveal');
    });

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(function (section) {
        observer.observe(section);
    });
});
