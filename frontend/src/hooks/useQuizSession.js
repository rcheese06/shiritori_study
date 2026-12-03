import { useReducer, useCallback } from "react";
import {createSession, reducer } from './utils/quizReducer'

export function useQuizSession(words) {
    const [state, dispatch] = useReducer(reducer, null, () =>
        createSession(words, pool)
    );

    const { cards, index, phase, selected, results, status } = state;

    const currentCard = status === "in progress" ? cards[index] : null;
    const isCorrect = currentCard && phase === "answer" ? results[currentCard.id] : null;
    const total = cards.length;
    const position = status === "finished" ? total : index + 1;
    const score = Object.values(results).filter(Boolean).length;
    const missedCards = cards.filter((c) => results[c.id] === false);


    const submit = useCallback(
        (choice) => dispatch({ type: "submit", choice }), 
        []
    );
    const next = useCallback(() => dispatch({ type: "next" }), []);
    const restart = useCallback(
        () => dispatch({ type: "restart", words, shuffle }),
        [words, shuffle]
    );
    const retryMissed = useCallback(
        () => dispatch({ type: "retryMissed", shuffle }),
        [shuffle]
    );

    return {
        currentCard, phase, status, selected, isCorrect, position, total, score, missedCards, 
        submit, next, restart, retryMissed,
    };
}
