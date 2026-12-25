const arrow = (d) =>
  `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}" /></svg>`;

/** Visor a pantalla completa: recorre las obras (`a.work`) que haya en la página. */
export function initViewer() {
  const dialog = document.createElement("dialog");
  dialog.id = "viewer";
  dialog.setAttribute("aria-label", "Obra a pantalla completa");
  dialog.innerHTML = `
    <p aria-live="polite"><strong></strong> <span></span></p>
    <button type="button" class="viewer-close" aria-label="Cerrar">${arrow("M6 6l12 12M18 6L6 18")}</button>
    <button type="button" class="viewer-prev" aria-label="Obra anterior">${arrow("M15 5l-7 7 7 7")}</button>
    <button type="button" class="viewer-next" aria-label="Obra siguiente">${arrow("M9 5l7 7-7 7")}</button>
  `;
  document.body.append(dialog);

  const img = new Image();
  let links = [];
  let index = 0;

  const show = (next) => {
    index = (next + links.length) % links.length;
    const link = links[index];
    img.src = link.href;
    img.alt = link.querySelector("img").alt;
    dialog.querySelector("strong").textContent = link.dataset.title;
    dialog.querySelector("span").textContent = `${index + 1} de ${links.length}`;
    new Image().src = links[(index + 1) % links.length].href;
  };

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a.work");
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    links = [...document.querySelectorAll("a.work")];
    show(links.indexOf(link));
    dialog.prepend(img);
    dialog.showModal();
  });

  dialog.querySelector(".viewer-close").addEventListener("click", () => dialog.close());
  dialog.querySelector(".viewer-prev").addEventListener("click", () => show(index - 1));
  dialog.querySelector(".viewer-next").addEventListener("click", () => show(index + 1));
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") show(index - 1);
    if (event.key === "ArrowRight") show(index + 1);
  });
  // Al cerrar se vuelve a la última obra vista, no a la primera que se abrió.
  dialog.addEventListener("close", () => links[index]?.focus());

  let startX = null;
  dialog.addEventListener("touchstart", (event) => {
    // Con zoom, el dedo mueve la imagen: no es un gesto para pasar de obra.
    startX = event.touches.length === 1 && window.visualViewport.scale === 1 ? event.touches[0].clientX : null;
  }, { passive: true });
  dialog.addEventListener("touchend", (event) => {
    if (startX === null) return;
    const distance = event.changedTouches[0].clientX - startX;
    if (Math.abs(distance) > 50) show(index + (distance < 0 ? 1 : -1));
  });
}
