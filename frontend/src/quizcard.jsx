import useQuizSession from './hooks/useQuizSession'
import QuestionCard from './quizQuestionCard';
import AnswerCard from './quizAnswerCard';
import './quizPage.css'

export default function QuizCard({words}) {
    const quiz = useQuizSession(words);
    //do state switching here
    
    return (
        <div className="quiz-card">
            {phase === "question" ? (
                <QuestionCard term={word.term} options={word.options} onSelect={onSelect} />
            ) : (
                <AnswerCard word={word} selected={selected} isCorrect={isCorrect} />
            )}
        </div>
    );
}