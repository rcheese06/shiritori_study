import QuizDecks from './deckList.jsx';
import './deckPage.css';

function deckPage() {
    return (
        <main className="quiz-page">
            <header className="page-header">
                <h1>Study Decks</h1>
            </header>
            <QuizDecks />
        </main>
    );
}

export default deckPage;