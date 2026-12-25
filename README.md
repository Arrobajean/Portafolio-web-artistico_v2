# Portfolio de artista

Web de ejemplo de 404studios para artistas que quieren enseñar su obra fuera de las redes. Los textos y los datos de contacto son de muestra; las obras y las fotos son de sus autores.

**Demo:** https://arrobajean.github.io/Portafolio-web-artistico_v2/ · **Ficha:** https://www.404studios.es/casos-de-exito/ananda-de-sousa

## Qué enseña

- Portada con las cuatro categorías: en el ordenador la obra cambia al pasar por cada nombre; en el móvil hay una por pantalla.
- Obra ordenada por categoría, con filtro y cada pieza entera, sin recortar.
- Visor a pantalla completa con ratón, teclado y dedo.

## Stack

Webpack, JavaScript y Sass, sin librerías en el navegador.

## Cómo ejecutarlo

```bash
npm install
npm start            # desarrollo, en http://localhost:8081
npm run build        # build en dist/
npm test             # cada obra tiene sus imágenes, título, descripción y medidas
npm run build:pages  # tests, build y copia de dist/ en la raíz
```

## Publicarla

GitHub Pages sirve la raíz de la rama `gh-pages`, que guarda también el código. Antes de subir cambios a esa rama hay que ejecutar `npm run build:pages`: `index.html`, `main.js`, `css/`, `images/`, `favicon.png` y `og.jpg` de la raíz se generan, no se editan a mano.

## Adaptarla a un cliente

1. `src/utils/demoNotice.js`: `IS_DEMO = false`. Desaparece el aviso y los enlaces de contacto funcionan.
2. `src/data/works.js`: categorías, títulos y descripciones. Cada obra necesita dos WebP en `src/assets/works/` (`nombre.webp`, de 1600 px como mucho, y `nombre-640.webp`) y cada categoría, dos portadas en `src/assets/cover/`.
3. `src/views/about.js` y `src/views/contact.js`: textos, correo y redes.
4. `src/index.html`: quitar `noindex` y cambiar el título, la descripción y la dirección de `og:image`.
5. `src/views/notice.js`: poner el aviso legal y la política de privacidad del cliente.
