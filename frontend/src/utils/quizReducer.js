import {shuffler, buildOptions} from './quizOptions'

export function createSession(words, pool = words) {
    const shuffled = shuffler(words);
    return {
        pool,
        cards: shuffled.map((w) => ({ ...w, options: buildOptions(w, pool) })), //question cards
        index: 0,
        phase: "question",
        selected: null, 
        results: {}, 
        status: words.length === 0 ? "finished" : "in progress",
    }
}

export function reducer(state, action) {
    switch (action.type) {
        case "submit": {
            if (state.status !== "in progress" || state.phase !== "question") {
                return state;
            }
            const card = state.cards[state.index];
            return {
                ...state,
                phase: "answer",
                selected: action.choice,
                results: {
                ...state.results,
                [card.id]: action.choice === card.reading,
                },
            };
        }

        case "next": {
            if (state.status !== "in progress" || state.phase !== "answer") {
                return state;
            }
            const isLast = state.index === state.cards.length - 1;
            return {
                ...state,
                index: isLast ? state.index : state.index + 1,
                phase: "question",
                selected: null,
                status: isLast ? "finished" : "in progress",
            };
        }

        case "restart":
            return createSession(action.words, action.shuffle);

        case "retryMissed": {
            const missed = state.cards.filter((c) => state.results[c.id] === false);
            return createSession(missed, action.shuffle, state.pool);
        }

        default:
            return state;
    }
}