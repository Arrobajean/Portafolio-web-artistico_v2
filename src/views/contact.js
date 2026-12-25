import { workImage } from "../utils/images";

export default function contact() {
  return `
    <div class="split">
      <img src="${workImage("esculturas-02")}" width="1200" height="1600" alt="Tres piezas de la serie Ausencias juntas sobre fondo negro" />
      <div class="split-text">
        <h1 tabindex="-1">Escríbeme</h1>
        <p>
          Si te interesa una pieza, dime cuál es. Te cuento si está disponible, cuánto mide y cómo te la puedo enviar.
        </p>
        <p>También respondo sobre exposiciones y encargos.</p>
        <p class="links">
          <a href="mailto:hola@anandadesousa.example">hola@anandadesousa.example</a>
          <a href="https://www.instagram.com/">Instagram</a>
        </p>
      </div>
    </div>
  `;
}
