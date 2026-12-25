import { workImage } from "../utils/images";

export default function contact() {
  return `
    <div class="split">
      <img src="${workImage("esculturas-02")}" width="1200" height="1600" alt="Tres piezas de la serie Ausencias juntas sobre fondo negro" />
      <div class="split-text">
        <h1 tabindex="-1">Escríbeme</h1>
        <p>
          Si mi obra te inspira, escríbeme para saber si una pieza está disponible o para lo que quieras preguntar. Me
          encanta hablar de estas piezas y de lo que hay detrás.
        </p>
        <p>
          Muchas donan parte de su valor a organizaciones no gubernamentales que trabajan en Venezuela y Palestina. Cada
          compra apoya la obra y también esas causas.
        </p>
        <p>Gracias por tu tiempo y por tu interés.</p>
        <p class="links">
          <a href="mailto:anandadesousa@gmail.com">anandadesousa@gmail.com</a>
          <a href="https://www.instagram.com/anandadesov" target="_blank" rel="noopener">Instagram</a>
        </p>
      </div>
    </div>
  `;
}
