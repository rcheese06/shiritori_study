import { useNavigate } from 'react-router-dom';
import QuizCard from './quizcard.jsx';
import { useQuizSession } from './hooks/useQuizSession'
import QuizResults from './quizResultsPage.jsx'
import QuizProgress from './quizProgress.jsx';
import './quizPage.css';

export default function Quiz({ terms, settings }) {
    const quiz = useQuizSession(terms, settings);
    console.log(quiz);
    const navigate = useNavigate();

    function onBack() {
        navigate(`/study`);
    }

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
            <button className="icon-button" onClick={onBack}><i className="bi bi-arrow-left"></i></button>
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
            {quiz.phase === "answer" && <button className="primary-button" onClick={quiz.next}>Next</button>}

        </main>
    );
}