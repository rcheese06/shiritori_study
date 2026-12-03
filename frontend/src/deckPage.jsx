import QuizDecks from './deckList.jsx';
import './deckPage.css';

function DeckPage() {
    return (
        <main className="deck-page">
            <header className="page-header">
                <h1>Study Decks</h1>
            </header>
            <QuizDecks />
        </main>
    );
}

export default DeckPage;