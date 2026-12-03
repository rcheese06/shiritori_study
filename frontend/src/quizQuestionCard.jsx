import {buildOptions} from './utils/quizOptions';
import './quizPage.css'

export default function QuestionCard({word, options, onSelect}) {

    function TypeOption(answer) { //type your own answer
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

    function MCQOptions(answer) { //pick your answer
        const options = buildOptions(answer);
        return (
            <div className="mcq-options">
                {options.map((option, index) => (
                <button key={index} onClick={() => handleAnswerClick(option)}>
                    {option}
                </button>
                ))}
            </div>
        );
    }

    return (
        <div className="question-card">
            <h3>{word}</h3>
            <div>
                {options}
            </div>
        </div>
    )
}