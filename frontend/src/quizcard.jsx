import QuestionCard from './quizQuestionCard';
import AnswerCard from './quizAnswerCard';
import './quizPage.css'

export default function QuizCard({word, phase, selected, isCorrect, onSelect}) {
    return (
        <div className="quiz-card">
            {phase === "question" ? (
                <QuestionCard word={word.term} options={word.options} onSelect={onSelect} />
            ) : (
                <AnswerCard term={word} selected={selected} isCorrect={isCorrect} />
            )}
        </div>
    );
}