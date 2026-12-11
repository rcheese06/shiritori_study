import {buildOptions} from './utils/quizOptions';
import './quizPage.css'

export default function QuestionCard({word, options, onSelect, settings}) {

    function TypeOption() { //type your own answer
        const handleAnswerSubmit = (event) => {
            event.preventDefault();
            const userAnswer = event.target.elements.answerInput.value;
            if (userAnswer === answer) {
                AnswerCard(true); //answercard opens a new page
            } else {
                AnswerCard(false); 
            }
        }
        return (
            <form onSubmit={handleAnswerSubmit}>
                <input type="text" name="answerInput" />
                <button type="submit">Submit</button>
            </form>
        );
    }

    function MCQOptions() { //pick your answer
        return (
            <div className="question-options">
                {options.map((opt) => (
                    <button className="question-options-button" key={opt} onClick={() => onSelect(opt)}>{opt}</button>
                ))}
            </div>
        );
    }

    return (
        <div className="question-card">
            <h3>{word}</h3>
            <div className="question-options-wrapper">
                <MCQOptions/>
            </div>
        </div>
    )
}