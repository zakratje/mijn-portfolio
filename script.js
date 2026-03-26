// Smooth appearance when scrolling
document.addEventListener("DOMContentLoaded", () => {
  const revealElements = document.querySelectorAll(".reveal");

  const revealCallback = (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target); // Stop observation once the element is visible
      }
    });
  };

  const observerOptions = {
    threshold: 0.15, // When 15% of the element is visible
  };

  const observer = new IntersectionObserver(revealCallback, observerOptions);

  revealElements.forEach((el) => {
    observer.observe(el);
  });

  // Simple Scroll Magic for Navbar
  const nav = document.querySelector("nav");
  let lastScrollY = window.scrollY;

  window.addEventListener("scroll", () => {
    if (window.scrollY > lastScrollY) {
      // Scrolling down
      nav.style.top = "-100px";
    } else {
      // Scrolling up
      nav.style.top = "20px";
    }
    lastScrollY = window.scrollY;
  });

  // Adding hover logic for cards (optional extras)
  const cards = document.querySelectorAll(".expertise-card");
  cards.forEach(card => {
    card.addEventListener("mouseenter", () => {
      card.style.borderColor = "var(--accent-color)";
    });
    card.addEventListener("mouseleave", () => {
      card.style.borderColor = "var(--border-color)";
    });
  });
});
