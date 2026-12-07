import { FaPencilAlt, FaTrash } from "react-icons/fa";
import { QUESTION_TYPES, type Question } from "../../types";

export default function QuestionPreview({
  number,
  question,
  onEdit,
  onDelete,
}: {
  number: number;
  question: Question;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <div className="wd-question-preview rounded border border-neutral-300">
      <div className="flex items-center justify-between gap-2 border-b border-neutral-300 bg-neutral-100 px-3 py-2">
        <span className="font-semibold">
          Question {number}: {question.title}
          <span className="ms-2 text-sm font-normal text-neutral-600">
            ({QUESTION_TYPES[question.type]})
          </span>
        </span>
        <span className="flex items-center gap-3 text-sm">
          <span>{question.points} pts</span>
          <button type="button" onClick={onEdit} aria-label="Edit question" className="wd-edit-question">
            <FaPencilAlt />
          </button>
          <button
            type="button"
            onClick={onDelete}
            aria-label="Delete question"
            className="wd-delete-question text-red-600"
          >
            <FaTrash />
          </button>
        </span>
      </div>
      <div className="p-3 text-sm">
        <div className="mb-2" dangerouslySetInnerHTML={{ __html: question.question }} />
        {question.type === "MULTIPLE_CHOICE" &&
          question.choices.map((choice) => (
            <p key={choice._id} className={choice.correct ? "font-semibold text-green-700" : ""}>
              {choice.correct ? "✓" : "○"} {choice.text}
            </p>
          ))}
        {question.type === "TRUE_FALSE" && (
          <p>
            Correct answer: <strong>{question.correctBoolean ? "True" : "False"}</strong>
          </p>
        )}
        {question.type === "FILL_IN_BLANK" && (
          <p>
            Accepted answers: <strong>{question.possibleAnswers.join(", ")}</strong>
          </p>
        )}
      </div>
    </div>
  );
}
