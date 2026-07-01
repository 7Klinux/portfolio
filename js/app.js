/* ==========================================================
   PORTFOLIO - APP.JS
   Funciones principales del portfolio
========================================================== */

// Selectores del DOM
const menuBtn = document.querySelector("#menu-btn");
const navLinks = document.querySelector(".nav-links");
const links = document.querySelectorAll(".nav-links a");
const header = document.querySelector("#header");

/* ===== UTILIDADES ===== */

function updateMenuIcon(isOpen) {
  if (!menuBtn) return;
  const icon = menuBtn.querySelector("i");
  if (!icon) return;
  
  icon.classList.toggle("ri-menu-line", !isOpen);
  icon.classList.toggle("ri-close-line", isOpen);
}

/* ===== MENU MOVIL ===== */

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    const isActive = navLinks.classList.toggle("active");
    updateMenuIcon(isActive);
  });
}

/* ===== CERRAR MENU AL NAVEGAR ===== */

if (links && navLinks) {
  links.forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      updateMenuIcon(false);
    });
  });
}

/* ===== CURSOR GLOW ===== */

document.addEventListener("mousemove", (e) => {
  try {
    document.documentElement.style.setProperty("--x", e.clientX + "px");
    document.documentElement.style.setProperty("--y", e.clientY + "px");
  } catch (error) {
    console.warn("Error al actualizar posicion del cursor:", error);
  }
});

/* ===== HEADER BLUR AL SCROLL ===== */

if (header) {
  window.addEventListener("scroll", () => {
    const scrolled = window.scrollY > 50;
    header.style.transform = scrolled ? "translateY(-5px)" : "translateY(0)";
    header.style.transition = ".3s";
  });
}

/* ===== PROTECCION DE ENLACES VACIOS ===== */

document.querySelectorAll('a[href="#"]').forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    console.warn("Enlace pendiente de configurar");
  });
});

/* ===== ANO ACTUAL EN FOOTER ===== */

const yearElement = document.querySelector("footer p");
if (yearElement) {
  const currentYear = new Date().getFullYear();
  yearElement.innerHTML = "© " + currentYear + " Juan Felipe Caballero García";
}

/* ===== PRELOADER ===== */

window.addEventListener("load", () => {
  document.body.classList.add("loaded");
  console.log("Portfolio cargado correctamente");
});
