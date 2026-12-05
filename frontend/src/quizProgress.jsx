

export default function QuizProgress({position, total}) {
    return (
        <p className="quiz-progress">
            {position}/{total}
        </p>
    )
}