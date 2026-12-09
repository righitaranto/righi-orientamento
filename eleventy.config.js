import yaml from "js-yaml";
import markdownIt from "markdown-it";

// Prefisso degli URL. Su GitHub Pages (https://utente.github.io/nome-repo/) vale "/nome-repo/":
// lo imposta da solo il workflow in .github/workflows/deploy.yml. In locale resta "/".
const BASE = ("/" + (process.env.PATH_PREFIX || "/").replace(/^\/+|\/+$/g, "") + "/").replace(/\/+/g, "/");

const md = markdownIt({ html: false, linkify: true, typographer: true });

export default function (eleventyConfig) {
  eleventyConfig.setLibrary("md", md);
  eleventyConfig.addDataExtension("yml,yaml", (contents) => yaml.load(contents));
  eleventyConfig.addGlobalData("base", BASE);
  eleventyConfig.addGlobalData("anno", new Date().getFullYear());

  // File copiati così come sono
  eleventyConfig.addPassthroughCopy({ "src/assets/img": "assets/img" });
  eleventyConfig.addPassthroughCopy({ "src/assets/css": "assets/css" });
  eleventyConfig.addPassthroughCopy({ "src/assets/js/*.js": "assets/js" });
  eleventyConfig.addPassthroughCopy({
    "node_modules/@fontsource/arimo/files/arimo-latin-400-normal.woff2": "assets/fonts/arimo-400.woff2",
    "node_modules/@fontsource/arimo/files/arimo-latin-700-normal.woff2": "assets/fonts/arimo-700.woff2",
    "node_modules/@fontsource/arimo/files/arimo-latin-400-italic.woff2": "assets/fonts/arimo-400-italic.woff2",
  });

  // Tutti gli indirizzi, nell'ordine indicato dal campo "ordine"
  eleventyConfig.addCollection("indirizzi", (api) =>
    api.getFilteredByGlob("src/indirizzi/*.md").sort((a, b) => (a.data.ordine ?? 99) - (b.data.ordine ?? 99))
  );

  // URL con il prefisso del sito: {{ "/quiz/" | u }}
  eleventyConfig.addFilter("u", (path = "/") => {
    if (/^(https?:)?\/\//.test(path) || path.startsWith("#") || path.startsWith("mailto:")) return path;
    return BASE + String(path).replace(/^\/+/, "");
  });
  // Percorso di un'immagine in src/assets/img
  eleventyConfig.addFilter("img", (file) => BASE + "assets/img/" + file);
  // Markdown in linea (per testi brevi con **grassetto**) e a blocchi
  eleventyConfig.addFilter("md", (s) => md.renderInline(String(s ?? "")));
  eleventyConfig.addFilter("mdblock", (s) => md.render(String(s ?? "")));
  // Somma della colonna i di una tabella (righe come [materia, ore, ore, ...])
  eleventyConfig.addFilter("somma", (rows, i) => (rows || []).reduce((s, r) => s + (Number(r[i]) || 0), 0));
  eleventyConfig.addFilter("json", (v) => JSON.stringify(v));
  eleventyConfig.addFilter("isoDate", (d) => new Date(d).toISOString().slice(0, 10));
  const GIORNI = ["dom", "lun", "mar", "mer", "gio", "ven", "sab"];
  const MESI = ["gen", "feb", "mar", "apr", "mag", "giu", "lug", "ago", "set", "ott", "nov", "dic"];
  const MESI_LUNGHI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];
  eleventyConfig.addFilter("giorno", (d) => GIORNI[new Date(d).getUTCDay()]);
  eleventyConfig.addFilter("gg", (d) => new Date(d).getUTCDate());
  eleventyConfig.addFilter("mese", (d) => MESI[new Date(d).getUTCMonth()]);
  eleventyConfig.addFilter("dataLunga", (d) => {
    const x = new Date(d);
    return `${GIORNI[x.getUTCDay()]} ${x.getUTCDate()} ${MESI_LUNGHI[x.getUTCMonth()]} ${x.getUTCFullYear()}`;
  });
  eleventyConfig.addFilter("perGruppo", (items, g) => items.filter((i) => i.data.gruppo === g));
  eleventyConfig.addFilter("conVideo", (items) => items.filter((i) => i.data.video));
  eleventyConfig.addFilter("trova", (arr, key, val) => (arr || []).find((x) => x[key] === val));


  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    templateFormats: ["njk", "md", "11ty.js"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
