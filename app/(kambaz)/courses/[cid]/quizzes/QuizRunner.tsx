"use client";

import { useState } from "react";
import type { Question, Quiz } from "./types";
import { quizPoints } from "./utils";

function QuestionCard({
  number,
  question,
  answer,
  setAnswer,
}: {
  number: number;
  question: Question;
  answer: string;
  setAnswer: (answer: string) => void;
}) {
  const name = `wd-take-${question._id}`;
  const radio = (value: string, text: string) => (
    <label
      key={value}
      htmlFor={`${name}-${value}`}
      className={`mb-2 flex cursor-pointer items-center gap-2 rounded border p-2 text-sm ${
        answer === value ? "border-red-600 bg-red-50" : "border-neutral-200"
      }`}
    >
      <input
        type="radio"
        id={`${name}-${value}`}
        name={name}
        checked={answer === value}
        onChange={() => setAnswer(value)}
      />
      {text}
    </label>
  );

  return (
    <div className="wd-take-question mb-4 rounded border border-neutral-300">
      <div className="flex justify-between border-b border-neutral-300 bg-neutral-100 px-3 py-2 font-semibold">
        <span>Question {number}</span>
        <span>{question.points} pts</span>
      </div>
      <div className="p-3">
        <div className="mb-3" dangerouslySetInnerHTML={{ __html: question.question }} />
        {question.type === "MULTIPLE_CHOICE" &&
          question.choices.map((choice) => radio(choice._id, choice.text))}
        {question.type === "TRUE_FALSE" && (
          <>
            {radio("true", "True")}
            {radio("false", "False")}
          </>
        )}
        {question.type === "FILL_IN_BLANK" && (
          <input
            id={`${name}-blank`}
            value={answer}
            placeholder="Type your answer"
            onChange={(e) => setAnswer(e.target.value)}
            className="w-full max-w-sm rounded border border-neutral-300 px-3 py-1.5 text-sm"
          />
        )}
      </div>
    </div>
  );
}

export default function QuizRunner({
  quiz,
  onSubmit,
}: {
  quiz: Quiz;
  onSubmit: (answers: Record<string, string>) => void;
}) {
  // answers by question id, e.g. { "q1": "choice-id", "q2": "true", "q3": "Paris" }
  const [answers, setAnswers] = useState<Record<string, string>>({});

  return (
    <div id="wd-quiz-runner">
      <p className="mb-3 text-sm text-neutral-600">
        {quiz.questions.length} questions | {quizPoints(quiz)} points | Time limit:{" "}
        {quiz.timeLimit} minutes
      </p>
      {quiz.questions.map((question, index) => (
        <QuestionCard
          key={question._id}
          number={index + 1}
          question={question}
          answer={answers[question._id] ?? ""}
          setAnswer={(answer) => setAnswers({ ...answers, [question._id]: answer })}
        />
      ))}
      <div className="flex justify-end border-t border-neutral-300 pt-3">
        <button
          type="button"
          id="wd-submit-quiz"
          onClick={() => onSubmit(answers)}
          className="rounded bg-red-600 px-4 py-2 text-sm text-white"
        >
          Submit Quiz
        </button>
      </div>
    </div>
  );
}
