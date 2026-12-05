import QuizCard from './quizCard.jsx';
import { useQuizSession } from './hooks/useQuizSession'
import QuizResults from './quizResultsPage.jsx'
import ProgressBar from './quizProgressBar.jsx';
import './quizPage.css';

export default function Quiz({ terms }) {
    const quiz = useQuizSession(terms);
    console.log(quiz);

    if (quiz.isEmpty) return <p>Add some words to this deck first.</p>;
    if (quiz.status === "finished") return <QuizResults {...quiz} />; //TO-DO

    return (
        <main className="quiz-page">
            <ProgressBar /> {/* TO-DO */}

            <QuizCard 
                word={quiz.currentCard}
                phase={quiz.phase}
                selected={quiz.selected}
                isCorrect={quiz.isCorrect}
                onSelect={quiz.submit}
            />
            {quiz.phase === "answer" && <button onClick={quiz.next}>Next</button>}

        </main>
    );
}