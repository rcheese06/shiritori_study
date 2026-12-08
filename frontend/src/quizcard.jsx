import QuestionCard from './quizQuestionCard';
import AnswerCard from './quizAnswerCard';
import './quizPage.css'

export default function QuizCard({word, phase, selected, isCorrect, onSelect, settings}) {
    console.log(word);
    return (
        <div className="quiz-card">
            {phase === "question" ? (
                <QuestionCard word={word.word} options={word.options} onSelect={onSelect} settings={settings}/>
            ) : (
                <AnswerCard term={word} selected={selected} isCorrect={isCorrect} settings={settings}/>
            )}
        </div>
    );
}