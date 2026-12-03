export function shuffler(array) { //randomise cards, and options within cards
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

export function buildOptions(answer, pool) { //create multiple options for MCQ
    //pool contains words from same JLPT level (TO-DO)
    //mix in 3 random words from pool
    const options = [answer];
    while (options.length < 4) {
        const randomWord = pool[Math.floor(Math.random() * pool.length)];
        if (!options.includes(randomWord)) {
            options.push(randomWord);
        }
    }
    return shuffler(options);
}