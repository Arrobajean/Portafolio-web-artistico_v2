import { categories } from "../data/works";
import { coverImage } from "../utils/images";

export default function home() {
  const panels = categories.map(
    ({ id, name, cover, coverTitle }, index) => `
      <li>
        <a href="#gallery?filter=${id}">
          <picture>
            <source media="(max-width: 750px)" srcset="${coverImage(`${cover}-movil`)}" />
            <img src="${coverImage(cover)}" alt="" ${index ? "" : 'fetchpriority="high"'} />
          </picture>
          <span class="panel-name">${name}</span>
          <span class="panel-title">${coverTitle}</span>
        </a>
      </li>`
  );

  return `
    <section class="showcase">
      <h1 tabindex="-1">Ananda de Sousa</h1>
      <ul>${panels.join("")}</ul>
    </section>
  `;
}
