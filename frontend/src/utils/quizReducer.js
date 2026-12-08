import {shuffle, buildOptions} from './quizOptions'
import {QUESTION_TYPES} from './questionTypes'

export function createSession(words, settings, pool = words) {
    const shuffled = shuffle(words)
        .map((w) => {
        const usable = settings.filter((t) => {
            const { promptField, answerField } = QUESTION_TYPES[t];
            return w[promptField] != null && w[answerField] != null;
        });
        console.log("word:", w);
        console.log("usable types:", usable);
        if (usable.length === 0) return null;

        const typeKey = usable[Math.floor(Math.random() * usable.length)];
        const { promptField, answerField } = QUESTION_TYPES[typeKey];

        return {
            ...w,
            typeKey,
            prompt: w[promptField],
            correctAnswer: w[answerField],
            options: buildOptions(w, pool, answerField),
        };
        })
        .filter(Boolean);

    return {
        pool,
        settings,
        cards: shuffled,
        index: 0,
        phase: "question",
        selected: null, 
        results: {}, 
        status: shuffled.length === 0 ? "finished" : "in progress",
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
                [card.id]: action.choice === card.correctAnswer,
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
            return createSession(action.words, state.settings);

        case "retryMissed": {
            const missed = state.cards.filter((c) => state.results[c.id] === false);
            return createSession(missed, state.settings, state.pool);
        }

        default:
            return state;
    }
}