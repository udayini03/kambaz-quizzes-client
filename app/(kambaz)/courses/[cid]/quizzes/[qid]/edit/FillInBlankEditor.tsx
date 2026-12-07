import { FaPlus, FaTrash } from "react-icons/fa";

export default function FillInBlankEditor({
  answers,
  setAnswers,
}: {
  answers: string[];
  setAnswers: (answers: string[]) => void;
}) {
  const updateAnswer = (index: number, text: string) =>
    setAnswers(answers.map((answer, i) => (i === index ? text : answer)));

  const removeAnswer = (index: number) => setAnswers(answers.filter((_, i) => i !== index));

  return (
    <div className="wd-fill-in-blank-editor">
      <p className="mb-2 text-xs text-neutral-600">
        Answers are not case sensitive, and extra spaces are ignored.
      </p>
      {answers.map((answer, index) => (
        <div key={index} className="mb-2 flex items-center gap-2">
          <label htmlFor={`wd-blank-answer-${index}`} className="w-32 shrink-0 text-sm">
            Possible Answer
          </label>
          <input
            id={`wd-blank-answer-${index}`}
            value={answer}
            placeholder={`Answer ${index + 1}`}
            onChange={(e) => updateAnswer(index, e.target.value)}
            className="min-w-0 flex-1 rounded border border-neutral-300 px-2 py-1 text-sm"
          />
          <button
            type="button"
            onClick={() => removeAnswer(index)}
            disabled={answers.length <= 1}
            aria-label={`Remove answer ${index + 1}`}
            className="text-red-600 disabled:opacity-30"
          >
            <FaTrash />
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() => setAnswers([...answers, ""])}
        className="inline-flex items-center gap-1 text-sm text-red-600"
      >
        <FaPlus /> Add Another Answer
      </button>
    </div>
  );
}
