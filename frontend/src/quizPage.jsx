import { useCurrentDeck } from './hooks/useDecks.js';
import Quiz from './quiz.jsx'

export default function QuizPage() {
    const { deck, loading, error } = useCurrentDeck();

    if (loading) return <p>Loading…</p>;
    if (error) return <p>Couldn't load your deck.</p>;
    if (!deck) return <p>Deck not found.</p>;
    
    const terms = deck.terms ?? [];

    return <Quiz key={deck.id} terms={terms} settings={deck.question_settings}/>;
}