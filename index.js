document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll("header nav a");
  const backToTopBtn = document.getElementById("backToTop");

  // Hide all sections except About
  sections.forEach(sec => sec.style.display = "none");
  document.getElementById("about").style.display = "block";

  // Navigation click event
  navLinks.forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const targetId = link.getAttribute("href").substring(1);

      sections.forEach(sec => sec.style.display = "none");
      document.getElementById(targetId).style.display = "block";

      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  // Show button when user scrolls down
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      backToTopBtn.style.display = "block";
    } else {
      backToTopBtn.style.display = "none";
    }
  });

  // Scroll to top when button clicked
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
