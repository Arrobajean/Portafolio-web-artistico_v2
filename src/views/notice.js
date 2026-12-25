import { DEMO_CASE_URL } from "../utils/demoNotice";

const points = [
  ["Quién la ha hecho", "404studios, con la obra de Ananda de Sousa, como ejemplo del portfolio que puede tener un artista."],
  ["Si te interesa una pieza", "Escríbele a ella desde Contacto. 404studios no vende las obras."],
  ["De quién son la obra y las fotos", "La obra es de Ananda de Sousa y las fotos, de sus autores. No las reutilices sin permiso."],
  ["Qué pasa con tus datos", "Nada: la web no tiene formularios, no guarda lo que haces y no usa cookies."],
];

export default function notice() {
  return `
    <div class="notice">
      <h1 tabindex="-1">Aviso sobre esta web</h1>
      <dl>
        ${points.map(([title, text]) => `<div><dt>${title}</dt><dd>${text}</dd></div>`).join("")}
      </dl>
      <p class="links"><a href="${DEMO_CASE_URL}">Ver qué incluye esta demo</a></p>
    </div>
  `;
}
