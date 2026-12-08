export function shuffle(array) { //randomise cards, and options within cards
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

export function buildOptions(answer, pool, settings, count = 4) { //create multiple options for MCQ
    const correct = answer[settings];
    //settings can be reading or meaning
    //pool contains words from same JLPT level (TO-DO)
    //mix in 3 random words from pool
    const options = shuffle(
    [...new Set(pool.map((w) => w[settings]))].filter((value) => value !== correct && value != null)
  ).slice(0, count - 1);
  return shuffle([correct, ...options]);
}