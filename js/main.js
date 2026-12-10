//preparar el DOM
const d = document;

//Seleccionar elementos para animar
const menuToggle = d.getElementById("menu-toggle");
const mainNav = d.getElementById("main-nav");

const navLinks = mainNav.querySelectorAll("a");

//Sincronizar el estado visual del menú con sus atributos de accesibilidad
function setMenuState(isOpen) {
  menuToggle.setAttribute("aria-expanded", String(isOpen));

  menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");

  mainNav.classList.toggle("is-open", isOpen);
}

//Escuchar el evento "click" para alternar el atributo "aria-expanded"
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") == "true";

  setMenuState(!isOpen);
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    setMenuState(false);
  });
});

d.addEventListener("keydown", (event) => {
  const isOpen = menuToggle.getAttribute("aria-expanded") == "true";

  if (event.key === "Escape" && isOpen) {
    setMenuState(false);
    menuToggle.focus();
  }
});

//Detectar cambios de tamaño de pantalla
const mobileBreakpoint = window.matchMedia("(max-width: 900px)");

mobileBreakpoint.addEventListener("change", () => {
  setMenuState(false);
});
