const button = document.querySelector(".menu-button");

export function setMenu(open) {
  button.setAttribute("aria-expanded", open);
  button.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  document.documentElement.classList.toggle("no-scroll", open);
  document.querySelectorAll("body > :not(header)").forEach((el) => (el.inert = open));
}

export function initMenu() {
  button.addEventListener("click", () => setMenu(button.getAttribute("aria-expanded") === "false"));
  document.addEventListener("keydown", (event) => event.key === "Escape" && setMenu(false));
  // El enlace de la página actual no cambia el hash, así que el router no cierra el menú.
  document.getElementById("menu").addEventListener("click", (event) => event.target.closest("a") && setMenu(false));
  // Si la ventana pasa a escritorio con el menú abierto, la página no puede quedarse bloqueada.
  window.matchMedia("(min-width: 751px)").addEventListener("change", () => setMenu(false));
}
