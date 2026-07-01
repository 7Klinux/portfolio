/* ==========================================================
   PORTFOLIO - TYPING.JS
   Efecto máquina de escribir optimizado
========================================================== */

const typingElement = document.querySelector(".hero h2");

const texts = [
  "Full Stack Developer",
  "Frontend Developer",
  "Backend Developer",
  "Estudiante de Desarrollo de Software",
  "Creando aplicaciones modernas"
];

let textIndex = 0;
let charIndex = 0;
let deleting = false;
let typingTimeout = null;

const SPEED = 80;
const DELETE_SPEED = 45;
const DELAY = 1800;

/**
 * Limpia el timeout actual
 */
function clearTypingTimeout() {
  if (typingTimeout) {
    clearTimeout(typingTimeout);
    typingTimeout = null;
  }
}

/**
 * Función principal de animación de escritura
 */
function typing() {
  if (!typingElement) return;

  const currentText = texts[textIndex];

  if (!deleting) {
    typingElement.textContent = currentText.substring(0, charIndex++);

    if (charIndex > currentText.length) {
      deleting = true;
      typingTimeout = setTimeout(typing, DELAY);
      return;
    }
  } else {
    typingElement.textContent = currentText.substring(0, charIndex--);

    if (charIndex === 0) {
      deleting = false;
      textIndex++;

      if (textIndex >= texts.length) {
        textIndex = 0;
      }
    }
  }

  const speed = deleting ? DELETE_SPEED : SPEED;
  typingTimeout = setTimeout(typing, speed);
}

/**
 * Inicia la animación cuando el DOM está listo
 */
document.addEventListener("DOMContentLoaded", () => {
  typing();
});

/**
 * Limpia timeouts cuando se descarga la página
 */
window.addEventListener("beforeunload", () => {
  clearTypingTimeout();
});
