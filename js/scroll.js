/* ==========================================================
   PORTFOLIO - SCROLL.JS
   Animaciones y efectos al hacer scroll - Optimizado
========================================================== */

// ===== INTERSECTION OBSERVER PARA REVEAL =====

const revealElements = document.querySelectorAll(
  ".about-card, .skill-card, .project-card, .contact-card"
);

const observerOptions = {
  threshold: 0.15,
  rootMargin: "0px 0px -80px 0px"
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
      revealObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

revealElements.forEach(element => {
  element.classList.add("reveal");
  revealObserver.observe(element);
});

// ===== ACTIVE LINK EN NAVBAR =====

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");
let lastActive = null;

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navItems.forEach(link => {
    const href = link.getAttribute("href");
    const isActive = href === "#" + current;

    link.classList.toggle("active-link", isActive);

    if (isActive && lastActive !== current) {
      lastActive = current;
    }
  });
});

// ===== COUNTERS =====

const counters = document.querySelectorAll(".counter");
let countersStarted = false;

/**
 * Inicia la animación de contadores
 */
function startCounters() {
  if (countersStarted) return;

  counters.forEach(counter => {
    const target = Number(counter.dataset.target);
    let value = 0;

    const update = () => {
      const increment = target / 60;

      if (value < target) {
        value += increment;
        counter.innerText = Math.ceil(value);
        requestAnimationFrame(update);
      } else {
        counter.innerText = target;
      }
    };

    update();
  });

  countersStarted = true;
}

/**
 * Observer para iniciar contadores cuando se ve la sección
 */
const aboutSection = document.querySelector("#about");

if (aboutSection) {
  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        startCounters();
        counterObserver.unobserve(entry.target);
      }
    });
  });

  counterObserver.observe(aboutSection);
}

// ===== PARALLAX SUAVE =====

let ticking = false;

window.addEventListener("scroll", () => {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      const scroll = window.scrollY;
      const background = document.querySelector(".background-blur");

      if (background) {
        background.style.transform = "translateY(" + (scroll * 0.15) + "px)";
      }

      ticking = false;
    });

    ticking = true;
  }
});
