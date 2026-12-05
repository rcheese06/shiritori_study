import TermDetails from './components/TermDetails'
import './quizPage.css'

export default function QuizResults({score, total, missedCards, onRestart}) {
    return (
        <div className="quiz-results">
            <h3>Quiz complete</h3>
            <p className="quiz-score">{score}/{total}</p>
            <p>correct</p>
        
            {missedCards.length > 0 && (
                <div>
                    <h3>Missed on the first try</h3>
                    <ul className="quiz-missed-words">
                        {missedCards.map((word) => (
                        <li key={word.id}>
                            <TermDetails word={word.word} type={word.type}/>
                        </li>
                        ))}
                    </ul>
                </div>
            )}
            {missedCards.length === 0 && <p>Perfect score!</p>}

            <button onClick={onRestart}>Try again</button>
        </div>
    )
}