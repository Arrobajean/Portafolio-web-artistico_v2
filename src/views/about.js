import { coverImage } from "../utils/images";

export default function about() {
  return `
    <div class="split portrait">
      <img src="${coverImage("retrato")}" width="1200" height="1800" alt="Ananda de Sousa en el taller, trabajando sobre una máscara roja" />
      <div class="split-text">
        <h1 tabindex="-1">Hola, soy <span class="red">Ananda de Sousa</span></h1>
        <p><strong>Los Teques, 1994.</strong> Soy una artista multidisciplinar venezolana y vivo en Madrid.</p>
        <p>
          Mi obra explora la migración, la semiótica del color como elemento político, social y cultural en Venezuela, la
          reapropiación cultural, el éxodo y las formas de añoranza que nacen de ahí. Quiero abrir una ventana al mundo:
          mirar realidades que parecen lejanas y sentirlas tan cerca como nuestra propia casa.
        </p>
        <p>
          Ahora me dedico sobre todo a la escultura en cerámica de alta temperatura, que me permite llevar esas
          reflexiones a objetos que habitan distintos espacios. <em>Los Diablos</em> y <em>Ausencias</em> están muy unidos
          a mi camino como mujer migrante: a las tensiones, las ausencias y las transformaciones del desplazamiento.
        </p>
        <p>
          Mi obra es un puente entre lo individual y lo colectivo, una invitación a pensar cómo el arte nos une a otras
          personas y nos hace parte de historias de otros mundos.
        </p>
        <p class="links">
          <a href="#gallery">Ver la obra</a>
          <a href="#contact">Escribirme</a>
        </p>
      </div>
    </div>
  `;
}
