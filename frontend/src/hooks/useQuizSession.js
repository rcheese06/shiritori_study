import { useReducer, useCallback } from "react";
import { createSession, reducer } from '../utils/quizReducer'
import { getEnabledTypes } from "../utils/questionTypes";

export function useQuizSession(words, settings) {
    const [state, dispatch] = useReducer(reducer, null, () =>
        createSession(words, getEnabledTypes(settings))
    );

    const { cards, index, phase, selected, results, status } = state;
    console.log(state);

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
        () => dispatch({ type: "restart", words }),
        [words]
    );
    const retryMissed = useCallback(
        () => dispatch({ type: "retryMissed" }),
    );
    
    return {
        currentCard, phase, status, selected, isCorrect, position, total, score, missedCards, 
        submit, next, restart, retryMissed,
    };
}
