const revealReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

// Establecer el estado final

function finishReveal(element) {
  element.classList.remove("is-pending", "is-animating");
  element.classList.add("is-visible");
}

// Ejecutar la animación

function revealElement(element) {
  revealObserver.unobserve(element);

  element.classList.remove("is-pending");

  if (revealReducedMotion.matches || element.matches(":focus-within")) {
    finishReveal(element);
    return;
  }

  element.addEventListener("animationend", () => finishReveal(element), { once: true });

  element.addEventListener("animationcancel", () => finishReveal(element), { once: true });

  element.classList.add("is-animating");
}

// Observador

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        revealElement(entry.target);
      }
    });
  },
  {
    threshold: 0.05,
  },
);

// Registrar elementos

function initReveal(container = document) {
  const elements = container.querySelectorAll(".reveal:not(.is-pending):not(.is-animating):not(.is-visible)");

  elements.forEach((element) => {
    // El Hero se anima inmediatamente
    if (element.closest(".hero") || revealReducedMotion.matches) {
      revealElement(element);
      return;
    }

    element.classList.add("is-pending");

    revealObserver.observe(element);
  });
}

// Configurar grupos escalonados

function initStagger(container = document) {
  const groups = container.querySelectorAll("[data-stagger]");

  groups.forEach((group) => {
    const children = Array.from(group.children).filter((child) => child.classList.contains("reveal"));

    children.forEach((child, index) => {
      child.style.setProperty("--reveal-index", Math.min(index, 5));
    });
  });
}

// Inicialización general

function refreshReveal() {
  initStagger();
  initReveal();
}

refreshReveal();
