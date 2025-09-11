// script.js

document.addEventListener("DOMContentLoaded", function () {
  console.log("Website loaded successfully!");

  // Intersection Observer for scroll animations
  const sections = document.querySelectorAll('section');

  const observerOptions = {
    root: null, // relative to the viewport
    rootMargin: '0px',
    threshold: 0.1 // 10% of the item must be visible
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target); // Stop observing once it's visible
      }
    });
  }, observerOptions);

  sections.forEach(section => {
    observer.observe(section);
  });
});