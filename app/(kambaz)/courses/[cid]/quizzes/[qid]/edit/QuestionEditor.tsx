"use client";

import { useState } from "react";
import RichText from "./RichText";
import MultipleChoiceEditor from "./MultipleChoiceEditor";
import TrueFalseEditor from "./TrueFalseEditor";
import FillInBlankEditor from "./FillInBlankEditor";
import { QUESTION_TYPES, type Question, type QuestionType } from "../../types";

const input = "rounded border border-neutral-300 px-3 py-1.5 text-sm";

const INSTRUCTIONS: Record<QuestionType, string> = {
  MULTIPLE_CHOICE: "Enter your question and multiple answers, then select the one correct answer.",
  TRUE_FALSE: "Enter your question text, then select if True or False is the correct answer.",
  FILL_IN_BLANK:
    "Enter your question text, then define all possible correct answers for the blank.",
};

export default function QuestionEditor({
  question,
  onCancel,
  onSave,
}: {
  question: Question;
  onCancel: () => void;
  onSave: (question: Question) => void;
}) {
  // edit a copy, so Cancel leaves the original question unchanged
  const [draft, setDraft] = useState<Question>(question);
  const id = `wd-question-${question._id}`;

  return (
    <div className="wd-question-editor rounded border border-neutral-400 shadow-sm">
      <div className="flex flex-wrap items-center gap-2 border-b border-neutral-300 bg-neutral-100 p-3 text-sm">
        <label htmlFor={`${id}-title`}>Title</label>
        <input
          id={`${id}-title`}
          value={draft.title}
          onChange={(e) => setDraft({ ...draft, title: e.target.value })}
          className={`${input} w-48`}
        />
        <label htmlFor={`${id}-type`}>Type</label>
        <select
          id={`${id}-type`}
          value={draft.type}
          onChange={(e) => setDraft({ ...draft, type: e.target.value as QuestionType })}
          className={input}
        >
          {Object.entries(QUESTION_TYPES).map(([value, text]) => (
            <option key={value} value={value}>
              {text}
            </option>
          ))}
        </select>
        <label htmlFor={`${id}-points`} className="ms-auto">
          pts:
        </label>
        <input
          type="number"
          min={0}
          id={`${id}-points`}
          value={draft.points}
          onChange={(e) => setDraft({ ...draft, points: Number(e.target.value) })}
          className={`${input} w-20`}
        />
      </div>

      <div className="p-3">
        <p className="mb-2 text-sm text-neutral-600">{INSTRUCTIONS[draft.type]}</p>

        <span className="mb-1 block text-sm font-semibold">Question:</span>
        <RichText
          id={`${id}-text`}
          value={draft.question}
          onChange={(text) => setDraft({ ...draft, question: text })}
        />

        <span className="mt-4 mb-2 block text-sm font-semibold">Answers:</span>
        {draft.type === "MULTIPLE_CHOICE" && (
          <MultipleChoiceEditor
            name={id}
            choices={draft.choices}
            setChoices={(choices) => setDraft({ ...draft, choices })}
          />
        )}
        {draft.type === "TRUE_FALSE" && (
          <TrueFalseEditor
            name={id}
            value={draft.correctBoolean}
            setValue={(correctBoolean) => setDraft({ ...draft, correctBoolean })}
          />
        )}
        {draft.type === "FILL_IN_BLANK" && (
          <FillInBlankEditor
            answers={draft.possibleAnswers}
            setAnswers={(possibleAnswers) => setDraft({ ...draft, possibleAnswers })}
          />
        )}

        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="wd-cancel-question rounded border border-neutral-300 bg-neutral-100 px-3 py-1.5 text-sm"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onSave(draft)}
            className="wd-update-question rounded bg-red-600 px-3 py-1.5 text-sm text-white"
          >
            Update Question
          </button>
        </div>
      </div>
    </div>
  );
}
