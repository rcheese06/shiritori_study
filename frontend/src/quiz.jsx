import QuizCard from './quizCard.jsx';
import { useQuizSession } from './hooks/useQuizSession'
import QuizResults from './quizResultsPage.jsx'
import QuizProgress from './quizProgress.jsx';
import './quizPage.css';

export default function Quiz({ terms, settings }) {
    const quiz = useQuizSession(terms, settings);
    console.log(quiz);

    if (quiz.total == 0) return <p>Add some words to this deck first.</p>;
    if (quiz.status === "finished") {
        return <QuizResults
                    score={quiz.score}
                    total={quiz.total}
                    missedCards={quiz.missedCards}
                    onRestart={quiz.restart}
                />; 
    }
    
    return (
        <main className="quiz-page">
            <QuizProgress 
                position={quiz.position}
                total={quiz.total}
            /> 

            <QuizCard 
                word={quiz.currentCard}
                phase={quiz.phase}
                selected={quiz.selected}
                isCorrect={quiz.isCorrect}
                onSelect={quiz.submit}
                settings={settings}
            />
            {quiz.phase === "answer" && <button onClick={quiz.next}>Next</button>}

        </main>
    );
}