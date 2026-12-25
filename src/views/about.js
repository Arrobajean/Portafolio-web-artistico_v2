import { coverImage } from "../utils/images";

export default function about() {
  return `
    <div class="split">
      <img src="${coverImage("taller")}" width="1500" height="1320" alt="Manos trabajando una máscara roja en el taller, con otras dos en primer plano" />
      <div class="split-text">
        <h1 tabindex="-1">Hola, soy <span class="red">Ananda de Sousa</span></h1>
        <p>Trabajo la cerámica, el collage y la performance.</p>
        <p>
          Mi obra habla de la migración, de la ausencia y del color rojo. Busco que una historia lejana se sienta
          cercana.
        </p>
        <p>
          Ahora hago sobre todo cerámica de alta temperatura. De ahí salen <em>Los Diablos</em> y <em>Ausencias</em>:
          máscaras, jarrones y figuras hechas a mano.
        </p>
        <p class="links">
          <a href="#gallery">Ver la obra</a>
          <a href="#contact">Escribirme</a>
        </p>
      </div>
    </div>
  `;
}
