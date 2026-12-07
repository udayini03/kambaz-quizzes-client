"use client";

import { useState } from "react";
import { FaPlus } from "react-icons/fa";
import QuestionEditor from "./QuestionEditor";
import QuestionPreview from "./QuestionPreview";
import type { Question } from "../../types";

const newQuestion = (): Question => ({
  _id: crypto.randomUUID(),
  type: "MULTIPLE_CHOICE",
  title: "New Question",
  points: 1,
  question: "",
  choices: [
    { _id: crypto.randomUUID(), text: "", correct: true },
    { _id: crypto.randomUUID(), text: "", correct: false },
  ],
  correctBoolean: true,
  possibleAnswers: [""],
});

export default function QuestionsTab({
  questions,
  setQuestions,
}: {
  questions: Question[];
  setQuestions: (questions: Question[]) => void;
}) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const total = questions.reduce((sum, question) => sum + question.points, 0);

  const updateQuestion = (updated: Question) => {
    setQuestions(questions.map((q) => (q._id === updated._id ? updated : q)));
    setEditingId(null);
  };

  const deleteQuestion = (questionId: string) =>
    setQuestions(questions.filter((q) => q._id !== questionId));

  return (
    <div id="wd-quiz-questions-editor">
      <p className="mb-3 text-sm">
        Total points: <strong id="wd-quiz-questions-points">{total}</strong>
      </p>

      {questions.length === 0 && (
        <p className="mb-3 rounded border border-dashed border-neutral-300 p-6 text-center text-neutral-600">
          This quiz has no questions yet. Click New Question to add one.
        </p>
      )}

      <ul className="m-0 list-none p-0">
        {questions.map((question, index) => (
          <li key={question._id} className="mb-4">
            {editingId === question._id ? (
              <QuestionEditor
                question={question}
                onCancel={() => setEditingId(null)}
                onSave={updateQuestion}
              />
            ) : (
              <QuestionPreview
                number={index + 1}
                question={question}
                onEdit={() => setEditingId(question._id)}
                onDelete={() => deleteQuestion(question._id)}
              />
            )}
          </li>
        ))}
      </ul>

      <div className="flex justify-center">
        <button
          type="button"
          id="wd-new-question"
          onClick={() => setQuestions([...questions, newQuestion()])}
          className="inline-flex items-center gap-1 rounded border border-neutral-300 bg-neutral-100 px-3 py-1.5 text-sm"
        >
          <FaPlus /> New Question
        </button>
      </div>
    </div>
  );
}
