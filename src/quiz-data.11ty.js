// Genera /assets/js/quiz-data.js con i dati degli indirizzi usati dal quiz.
// Non serve modificarlo: i pesi del quiz si cambiano nel campo "quiz" dei file in src/indirizzi/.
export const data = {
  permalink: "/assets/js/quiz-data.js",
  eleventyExcludeFromCollections: true,
};

export function render({ collections, gruppi, base }) {
  const indirizzi = collections.indirizzi.map((item) => {
    const d = item.data;
    return {
      id: item.page.fileSlug,
      titolo: d.titolo,
      breve: d.breve,
      gruppo: d.gruppo,
      url: base + item.url.replace(/^\//, ""),
      foto: d.foto && d.foto.length ? base + "assets/img/" + d.foto[0] : null,
      aree: d.quiz?.aree || {},
      pratica: d.quiz?.pratica ?? 0,
      rapidita: d.quiz?.rapidita ?? 0,
    };
  });
  return `/* File generato automaticamente: non modificarlo a mano. */\nwindow.RIGHI_QUIZ = ${JSON.stringify({ gruppi, indirizzi }, null, 1)};\n`;
}
