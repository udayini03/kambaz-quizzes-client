import { FaPlus, FaTrash } from "react-icons/fa";
import type { Choice } from "../../types";

export default function MultipleChoiceEditor({
  name,
  choices,
  setChoices,
}: {
  name: string;
  choices: Choice[];
  setChoices: (choices: Choice[]) => void;
}) {
  const updateText = (choiceId: string, text: string) =>
    setChoices(choices.map((c) => (c._id === choiceId ? { ...c, text } : c)));

  const markCorrect = (choiceId: string) =>
    setChoices(choices.map((c) => ({ ...c, correct: c._id === choiceId })));

  const removeChoice = (choiceId: string) =>
    setChoices(choices.filter((c) => c._id !== choiceId));

  const addChoice = () =>
    setChoices([...choices, { _id: crypto.randomUUID(), text: "", correct: false }]);

  return (
    <div className="wd-multiple-choice-editor">
      {choices.map((choice, index) => (
        <div
          key={choice._id}
          className={`mb-2 flex items-center gap-2 rounded border p-2 ${
            choice.correct ? "border-green-600 bg-green-50" : "border-neutral-200"
          }`}
        >
          <input
            type="radio"
            name={`${name}-correct`}
            id={`${name}-correct-${index}`}
            checked={choice.correct}
            onChange={() => markCorrect(choice._id)}
          />
          <label
            htmlFor={`${name}-correct-${index}`}
            className={`w-32 shrink-0 text-sm ${choice.correct ? "font-semibold text-green-700" : ""}`}
          >
            {choice.correct ? "Correct Answer" : "Possible Answer"}
          </label>
          <textarea
            id={`${name}-answer-${index}`}
            rows={2}
            value={choice.text}
            placeholder={`Answer ${index + 1}`}
            onChange={(e) => updateText(choice._id, e.target.value)}
            className="min-w-0 flex-1 rounded border border-neutral-300 px-2 py-1 text-sm"
          />
          <button
            type="button"
            onClick={() => removeChoice(choice._id)}
            disabled={choices.length <= 2}
            aria-label={`Remove answer ${index + 1}`}
            className="text-red-600 disabled:opacity-30"
          >
            <FaTrash />
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={addChoice}
        className="inline-flex items-center gap-1 text-sm text-red-600"
      >
        <FaPlus /> Add Another Answer
      </button>
    </div>
  );
}
