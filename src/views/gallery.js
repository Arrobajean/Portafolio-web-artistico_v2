import { categories } from "../data/works";
import { workImage } from "../utils/images";

function workHTML({ file, title, alt, size: [width, height] }) {
  const wide = width >= height;
  return `
    <li style="--ratio: ${(width / height).toFixed(3)}">
      <a class="work" href="${workImage(file)}" data-title="${title}">
        <img
          src="${workImage(file)}"
          srcset="${workImage(`${file}-640`)} ${Math.min(640, width)}w, ${workImage(file)} ${width}w"
          sizes="(max-width: 750px) ${wide ? 100 : 50}vw, ${wide ? 65 : 33}vw"
          width="${width}" height="${height}" alt="${alt}" loading="lazy"
        />
      </a>
    </li>`;
}

const poemHTML = ({ title, stanzas }) => `
  <div class="poem" lang="en">
    <h3>${title}</h3>
    ${stanzas.map((lines) => `<p>${lines.join("<br>")}</p>`).join("")}
  </div>`;

const sectionHTML = ({ name, text, poem, works }) => `
  <section class="category">
    <header>
      <h2>${name}</h2>
      ${text.map((paragraph) => `<p>${paragraph}</p>`).join("")}
    </header>
    <ul class="works">${works.map(workHTML).join("")}</ul>
    ${poem ? poemHTML(poem) : ""}
  </section>`;

export default function gallery(params) {
  // Las direcciones antiguas llevaban un punto delante: ?filter=.masks
  const filter = params.get("filter")?.replace(".", "");
  const current = categories.find(({ id }) => id === filter);
  const filterHTML = (href, name, active) =>
    `<li><a href="${href}" ${active ? 'aria-current="page"' : ""}>${name}</a></li>`;

  return `
    <div class="gallery">
      <h1 tabindex="-1">Obra${current ? `<span class="sr-only">: ${current.name}</span>` : ""}</h1>
      <nav class="filters" aria-label="Categorías">
        <ul>
          ${filterHTML("#gallery", "Todo", !current)}
          ${categories.map(({ id, name }) => filterHTML(`#gallery?filter=${id}`, name, id === current?.id)).join("")}
        </ul>
      </nav>
      ${(current ? [current] : categories).map(sectionHTML).join("")}
    </div>
  `;
}
