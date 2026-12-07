"use client";

import RichText from "./RichText";
import {
  ASSIGNMENT_GROUPS,
  QUIZ_TYPES,
  SHOW_CORRECT_ANSWERS,
  type Quiz,
} from "../../types";
import { fromInputDate, toInputDate } from "../../utils";

const input = "w-full rounded border border-neutral-300 px-3 py-1.5 text-sm";
const label = "mb-1 block text-sm font-medium";
const rowLabel = "text-sm font-medium md:pt-1.5 md:text-right";

type CheckboxField =
  | "shuffleAnswers"
  | "multipleAttempts"
  | "oneQuestionAtATime"
  | "webcamRequired"
  | "lockQuestionsAfterAnswering";

export default function DetailsTab({
  quiz,
  setQuiz,
}: {
  quiz: Quiz;
  setQuiz: (quiz: Quiz) => void;
}) {
  const checkbox = (id: string, field: CheckboxField, text: string) => (
    <div className="mb-2 flex items-center gap-2 text-sm">
      <input
        type="checkbox"
        id={id}
        checked={quiz[field]}
        onChange={(e) => setQuiz({ ...quiz, [field]: e.target.checked })}
      />
      <label htmlFor={id}>{text}</label>
    </div>
  );

  return (
    <div id="wd-quiz-details-editor">
      <div className="mb-4">
        <label htmlFor="wd-quiz-title" className={label}>
          Quiz Title
        </label>
        <input
          id="wd-quiz-title"
          value={quiz.title}
          placeholder="Quiz title"
          onChange={(e) => setQuiz({ ...quiz, title: e.target.value })}
          className={input}
        />
      </div>

      <div className="mb-4">
        <span className={label}>Quiz Instructions</span>
        <RichText
          id="wd-quiz-description"
          value={quiz.description}
          onChange={(description) => setQuiz({ ...quiz, description })}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-[200px_1fr] md:items-start">
        <label htmlFor="wd-quiz-type" className={rowLabel}>
          Quiz Type
        </label>
        <select
          id="wd-quiz-type"
          value={quiz.quizType}
          onChange={(e) => setQuiz({ ...quiz, quizType: e.target.value })}
          className={input}
        >
          {Object.entries(QUIZ_TYPES).map(([value, text]) => (
            <option key={value} value={value}>
              {text}
            </option>
          ))}
        </select>

        <label htmlFor="wd-quiz-group" className={rowLabel}>
          Assignment Group
        </label>
        <select
          id="wd-quiz-group"
          value={quiz.assignmentGroup}
          onChange={(e) => setQuiz({ ...quiz, assignmentGroup: e.target.value })}
          className={input}
        >
          {Object.entries(ASSIGNMENT_GROUPS).map(([value, text]) => (
            <option key={value} value={value}>
              {text}
            </option>
          ))}
        </select>

        <span className={rowLabel}>Options</span>
        <div className="rounded border border-neutral-300 p-3">
          {checkbox("wd-quiz-shuffle", "shuffleAnswers", "Shuffle Answers")}

          <div className="mb-2 flex items-center gap-2 text-sm">
            <label htmlFor="wd-quiz-time-limit">Time Limit</label>
            <input
              type="number"
              min={0}
              id="wd-quiz-time-limit"
              value={quiz.timeLimit}
              onChange={(e) => setQuiz({ ...quiz, timeLimit: Number(e.target.value) })}
              className="w-24 rounded border border-neutral-300 px-2 py-1"
            />
            <span>Minutes</span>
          </div>

          {checkbox("wd-quiz-multiple-attempts", "multipleAttempts", "Allow Multiple Attempts")}
          {quiz.multipleAttempts && (
            <div className="mb-2 ml-6 flex items-center gap-2 text-sm">
              <label htmlFor="wd-quiz-attempts">How Many Attempts</label>
              <input
                type="number"
                min={1}
                id="wd-quiz-attempts"
                value={quiz.howManyAttempts}
                onChange={(e) => setQuiz({ ...quiz, howManyAttempts: Number(e.target.value) })}
                className="w-24 rounded border border-neutral-300 px-2 py-1"
              />
            </div>
          )}

          <div className="mb-2 flex items-center gap-2 text-sm">
            <label htmlFor="wd-quiz-show-correct">Show Correct Answers</label>
            <select
              id="wd-quiz-show-correct"
              value={quiz.showCorrectAnswers}
              onChange={(e) => setQuiz({ ...quiz, showCorrectAnswers: e.target.value })}
              className="rounded border border-neutral-300 px-2 py-1"
            >
              {Object.entries(SHOW_CORRECT_ANSWERS).map(([value, text]) => (
                <option key={value} value={value}>
                  {text}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-2 flex items-center gap-2 text-sm">
            <label htmlFor="wd-quiz-access-code">Access Code</label>
            <input
              id="wd-quiz-access-code"
              value={quiz.accessCode}
              placeholder="Leave blank for none"
              onChange={(e) => setQuiz({ ...quiz, accessCode: e.target.value })}
              className="rounded border border-neutral-300 px-2 py-1"
            />
          </div>

          {checkbox("wd-quiz-one-at-a-time", "oneQuestionAtATime", "One Question at a Time")}
          {checkbox("wd-quiz-webcam", "webcamRequired", "Webcam Required")}
          {checkbox(
            "wd-quiz-lock-questions",
            "lockQuestionsAfterAnswering",
            "Lock Questions After Answering",
          )}
        </div>

        <span className={rowLabel}>Assign</span>
        <div className="rounded border border-neutral-300 p-3">
          <label htmlFor="wd-quiz-due" className={label}>
            Due
          </label>
          <input
            type="datetime-local"
            id="wd-quiz-due"
            value={toInputDate(quiz.dueDate)}
            onChange={(e) => setQuiz({ ...quiz, dueDate: fromInputDate(e.target.value) })}
            className={`${input} mb-3`}
          />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="wd-quiz-available-from" className={label}>
                Available from
              </label>
              <input
                type="datetime-local"
                id="wd-quiz-available-from"
                value={toInputDate(quiz.availableDate)}
                onChange={(e) =>
                  setQuiz({ ...quiz, availableDate: fromInputDate(e.target.value) })
                }
                className={input}
              />
            </div>
            <div>
              <label htmlFor="wd-quiz-until" className={label}>
                Until
              </label>
              <input
                type="datetime-local"
                id="wd-quiz-until"
                value={toInputDate(quiz.untilDate)}
                onChange={(e) => setQuiz({ ...quiz, untilDate: fromInputDate(e.target.value) })}
                className={input}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
