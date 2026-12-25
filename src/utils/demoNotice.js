/** Esta web es una demo de 404studios. Al adaptarla a un cliente: `IS_DEMO = false`. */
const IS_DEMO = true;

export const DEMO_CASE_URL = "https://www.404studios.es/casos-de-exito/ananda-de-sousa";
const DEMO_CONTACT_URL = "https://www.404studios.es/contacto";

/** Enlaces que en una demo no deben llegar a nadie: teléfono, correo, WhatsApp y redes. */
const CONTACT_LINKS =
  'a[href^="tel:"], a[href^="mailto:"], a[href*="wa.me"], a[href*="whatsapp.com"], a[href*="instagram.com"], a[href*="tiktok.com"], a[href*="youtube.com"], a[href*="facebook.com"]';

/** Etiqueta fija y aviso de que la web es un ejemplo de 404studios. */
export function initDemoNotice() {
  if (!IS_DEMO) return;

  document.body.insertAdjacentHTML(
    "beforeend",
    `<button type="button" class="demo-tag">Web de ejemplo<span> · ¿La quieres?</span></button>
    <dialog id="demo-notice" aria-labelledby="demo-notice-title">
      <div>
        <h2 id="demo-notice-title">Esta web es un ejemplo. La próxima puede ser la tuya.</h2>
        <p>
          Los textos y los datos de contacto son de muestra: aquí no se vende ninguna obra y no se envía ni se guarda
          nada. En tu web, quien quiera una pieza te escribiría a ti.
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
  document.addEventListener(
    "click",
    (event) => {
      if (!event.target.closest?.(CONTACT_LINKS)) return;
      event.preventDefault();
      dialog.showModal();
    },
    true
  );
}
