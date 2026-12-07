import type { AttemptAnswer, Quiz } from "./types";
import { answerText, correctAnswerText } from "./grading";
import { quizPoints } from "./utils";

export default function QuizResults({
  quiz,
  answers,
  score,
  showCorrectAnswers,
}: {
  quiz: Quiz;
  answers: AttemptAnswer[];
  score: number;
  showCorrectAnswers: boolean;
}) {
  return (
    <div id="wd-quiz-results">
      <p className="mb-4 text-lg">
        Score:{" "}
        <strong id="wd-quiz-score">
          {score} out of {quizPoints(quiz)}
        </strong>
      </p>
      {quiz.questions.map((question, index) => {
        const given = answers.find((a) => a.questionId === question._id);
        const correct = given?.correct ?? false;
        return (
          <div
            key={question._id}
            className={`wd-result-question mb-4 rounded border-2 ${
              correct ? "border-green-600" : "border-red-600"
            }`}
          >
            <div
              className={`flex justify-between px-3 py-2 font-semibold ${
                correct ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"
              }`}
            >
              <span>
                {correct ? "✓" : "✗"} Question {index + 1}: {correct ? "Correct" : "Incorrect"}
              </span>
              <span>
                {correct ? question.points : 0} / {question.points} pts
              </span>
            </div>
            <div className="p-3 text-sm">
              <div className="mb-2" dangerouslySetInnerHTML={{ __html: question.question }} />
              <p className={`m-0 ${correct ? "text-green-700" : "text-red-700"}`}>
                Your answer: <strong>{answerText(question, given?.answer ?? "")}</strong>
              </p>
              {!correct && showCorrectAnswers && (
                <p className="m-0 mt-1 text-green-700">
                  Correct answer: <strong>{correctAnswerText(question)}</strong>
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
