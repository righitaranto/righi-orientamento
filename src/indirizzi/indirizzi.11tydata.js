// Impostazioni comuni a tutti i file di questa cartella (un file = un indirizzo).
export default {
  layout: "layouts/indirizzo.njk",
  permalink: (data) => `/indirizzi/${data.page.fileSlug}/`,
  eleventyComputed: {
    title: (data) => data.titolo,
    description: (data) => data.slogan,
  },
};
