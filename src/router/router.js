import about from "../views/about";
import contact from "../views/contact";
import gallery from "../views/gallery";
import home from "../views/home";
import notice from "../views/notice";
import { setMenu } from "../utils/menu";

const routes = {
  home: { view: home, title: "Máscaras, escultura, collage y performance" },
  gallery: { view: gallery, title: "Obra" },
  about: { view: about, title: "Sobre mí" },
  contact: { view: contact, title: "Contacto" },
  aviso: { view: notice, title: "Aviso sobre esta web" },
};

function render(event) {
  const [name, query] = window.location.hash.slice(1).split("?");
  const id = Object.hasOwn(routes, name) ? name : "home";
  const main = document.getElementById("views");

  document.getElementById("viewer").close();
  setMenu(false);
  document.body.dataset.view = id;
  document.title = `Ananda de Sousa · ${routes[id].title}`;
  document.querySelectorAll("#menu a").forEach((link) => {
    if (link.hash === `#${id}`) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  main.innerHTML = routes[id].view(new URLSearchParams(query));

  window.scrollTo(0, 0);
  // Al cambiar de vista, el lector de pantalla y el teclado empiezan por el título.
  if (event) main.querySelector("h1").focus({ preventScroll: true });
}

export function initRouter() {
  window.addEventListener("hashchange", render);
  render();
}
