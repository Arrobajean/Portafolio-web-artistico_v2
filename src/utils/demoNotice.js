/** Demo de 404studios con la obra real de Ananda de Sousa: su correo y su Instagram funcionan. `false` quita el aviso. */
const IS_DEMO = true;

export const DEMO_CASE_URL = "https://www.404studios.es/casos-de-exito/ananda-de-sousa";
const DEMO_CONTACT_URL = "https://www.404studios.es/contacto";

/** Etiqueta fija y aviso de que la web es un ejemplo de 404studios. */
export function initDemoNotice() {
  if (!IS_DEMO) return;

  document.body.insertAdjacentHTML(
    "beforeend",
    `<button type="button" class="demo-tag">Demo de 404studios<span> · ¿La quieres?</span></button>
    <dialog id="demo-notice" aria-labelledby="demo-notice-title">
      <div>
        <h2 id="demo-notice-title">La próxima web puede ser la tuya.</h2>
        <p>
          Esta la hicimos en 404studios con la obra de la artista Ananda de Sousa. Si te interesa una pieza, escríbele a
          ella desde Contacto. Si quieres una web así, escríbenos a nosotros.
        </p>
        <p class="demo-actions">
          <a href="${DEMO_CONTACT_URL}">Quiero una web así</a>
          <a href="${DEMO_CASE_URL}">Ver qué incluye</a>
        </p>
        <form method="dialog"><button>Seguir viendo la demo</button></form>
      </div>
    </dialog>`
  );

  const dialog = document.getElementById("demo-notice");
  document.querySelector(".demo-tag").addEventListener("click", () => dialog.showModal());
  dialog.addEventListener("click", (event) => event.target === dialog && dialog.close());
}
