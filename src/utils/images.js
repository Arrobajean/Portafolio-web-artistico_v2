const works = require.context("../assets/works", false, /\.webp$/);
const covers = require.context("../assets/cover", false, /\.webp$/);

export const workImage = (file) => works(`./${file}.webp`);
export const coverImage = (file) => covers(`./${file}.webp`);
