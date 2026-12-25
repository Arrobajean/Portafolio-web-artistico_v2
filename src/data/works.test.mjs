// En Linux las mayúsculas cuentan y webpack no avisa si falta una imagen: se comprueba aquí.
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import test from "node:test";
import { categories } from "./works.js";

const list = (folder) => readdirSync(new URL(`../assets/${folder}/`, import.meta.url)).sort();

test("cada obra tiene sus dos imágenes, y no sobra ninguna", () => {
  const files = categories.flatMap(({ works }) => works.flatMap(({ file }) => [`${file}.webp`, `${file}-640.webp`]));
  assert.deepEqual(files.sort(), list("works"));
});

test("cada obra tiene título, descripción y medidas", () => {
  for (const { file, title, alt, size } of categories.flatMap(({ works }) => works)) {
    assert.ok(title && alt && size.length === 2 && size.every((side) => side > 0), file);
  }
});

test("cada categoría tiene portada de escritorio y de móvil", () => {
  for (const { cover } of categories) {
    for (const file of [`${cover}.webp`, `${cover}-movil.webp`]) assert.ok(list("cover").includes(file), file);
  }
});
