
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

// Abrir y cerrar menú
menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");

  menuBtn.textContent =
    navLinks.classList.contains("active") ? "✕" : "☰";
});

// Cerrar menú al seleccionar una sección
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuBtn.textContent = "☰";
  });
});

// Animación de aparición
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".section").forEach(section => {
  section.classList.add("reveal");
  observer.observe(section);
});
