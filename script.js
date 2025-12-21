// // Smooth scroll
// document.querySelectorAll('a[href^="#"]').forEach(link => {
//   link.addEventListener('click', e => {
//     e.preventDefault();
//     document
//       .querySelector(link.getAttribute('href'))
//       .scrollIntoView({ behavior: 'smooth' });
//   });
// });

// Smooth scrolling
document.querySelectorAll("a[href^='#']").forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});

// Simple fade-in animation
const sections = document.querySelectorAll(".section");

window.addEventListener("scroll", () => {
  sections.forEach(sec => {
    const top = sec.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      sec.style.opacity = "1";
      sec.style.transform = "translateY(0)";
    }
  });
});

// Initial hidden state
sections.forEach(sec => {
  sec.style.opacity = "0";
  sec.style.transform = "translateY(40px)";
  sec.style.transition = "all 0.6s ease";
});

