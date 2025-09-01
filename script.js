// Smooth scroll for navigation
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(link.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Form submission (demo only)
document.querySelector("form").addEventListener("submit", e => {
  e.preventDefault();
  alert("Thanks for contacting me! I’ll reply soon.");
});