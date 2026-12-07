"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { FaPencilAlt } from "react-icons/fa";
import { useAccountContext } from "../../../../account/AccountContext";
import * as client from "../client";
import { ASSIGNMENT_GROUPS, QUIZ_TYPES, SHOW_CORRECT_ANSWERS, type Quiz } from "../types";
import { attemptsAllowed, formatDate, quizPoints } from "../utils";

const yesNo = (value: boolean) => (value ? "Yes" : "No");

export default function QuizDetails() {
  const { cid, qid } = useParams();
  const courseId = String(cid);
  const quizId = String(qid);
  const { currentUser } = useAccountContext();
  const canEdit = currentUser?.role !== "STUDENT";
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "missing">("loading");

  useEffect(() => {
    client
      .findQuizById(quizId)
      .then((found) => {
        setQuiz(found);
        setStatus("ready");
      })
      .catch(() => setStatus("missing"));
  }, [quizId]);

  if (status === "loading") return null;
  if (status === "missing" || !quiz) {
    return (
      <p id="wd-quiz-not-found">
        This quiz is not available.{" "}
        <Link href={`/courses/${courseId}/quizzes`} className="text-red-600">
          Back to Quizzes
        </Link>
      </p>
    );
  }

  const base = `/courses/${courseId}/quizzes/${quizId}`;
  const points = quizPoints(quiz);

  if (!canEdit) {
    return (
      <div id="wd-quiz-details" className="max-w-3xl">
        <h2 className="mb-3 text-2xl font-semibold">{quiz.title}</h2>
        <hr className="mb-3" />
        <div className="mb-4 flex flex-wrap gap-x-8 gap-y-2 text-sm">
          <span><strong>Due</strong> {formatDate(quiz.dueDate)}</span>
          <span><strong>Points</strong> {points}</span>
          <span><strong>Questions</strong> {quiz.questions.length}</span>
          <span><strong>Time Limit</strong> {quiz.timeLimit} Minutes</span>
          <span><strong>Allowed Attempts</strong> {attemptsAllowed(quiz)}</span>
        </div>
        <hr className="mb-3" />
        {quiz.description && (
          <div
            className="wd-quiz-description mb-4"
            dangerouslySetInnerHTML={{ __html: quiz.description }}
          />
        )}
        <Link
          href={`${base}/take`}
          id="wd-start-quiz"
          className="inline-block rounded bg-red-600 px-4 py-2 text-white no-underline"
        >
          Start the Quiz
        </Link>
      </div>
    );
  }

  const rows: [string, string][] = [
    ["Quiz Type", QUIZ_TYPES[quiz.quizType]],
    ["Points", String(points)],
    ["Assignment Group", ASSIGNMENT_GROUPS[quiz.assignmentGroup]],
    ["Shuffle Answers", yesNo(quiz.shuffleAnswers)],
    ["Time Limit", `${quiz.timeLimit} Minutes`],
    ["Multiple Attempts", yesNo(quiz.multipleAttempts)],
    ["How Many Attempts", String(attemptsAllowed(quiz))],
    ["Show Correct Answers", SHOW_CORRECT_ANSWERS[quiz.showCorrectAnswers]],
    ["Access Code", quiz.accessCode || "None"],
    ["One Question at a Time", yesNo(quiz.oneQuestionAtATime)],
    ["Webcam Required", yesNo(quiz.webcamRequired)],
    ["Lock Questions After Answering", yesNo(quiz.lockQuestionsAfterAnswering)],
  ];

  return (
    <div id="wd-quiz-details" className="max-w-3xl">
      <div className="mb-3 flex justify-center gap-2">
        <Link
          href={`${base}/preview`}
          id="wd-preview-quiz"
          className="rounded border border-neutral-300 bg-neutral-100 px-3 py-1.5 text-sm text-neutral-900 no-underline"
        >
          Preview
        </Link>
        <Link
          href={`${base}/edit`}
          id="wd-edit-quiz"
          className="inline-flex items-center gap-1 rounded border border-neutral-300 bg-neutral-100 px-3 py-1.5 text-sm text-neutral-900 no-underline"
        >
          <FaPencilAlt /> Edit
        </Link>
      </div>
      <hr className="mb-3" />
      <h2 className="mb-1 text-2xl font-semibold">{quiz.title}</h2>
      <p className="mb-4 text-sm text-neutral-600">
        {quiz.published ? "✅ Published" : "🚫 Not published"}
      </p>
      <dl className="mb-6 grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-x-4 gap-y-2 text-sm">
        {rows.map(([label, value]) => (
          <div key={label} className="contents">
            <dt className="text-right font-semibold">{label}</dt>
            <dd className="m-0">{value}</dd>
          </div>
        ))}
      </dl>
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="border-b border-neutral-300 text-left">
            <th className="p-2">Due</th>
            <th className="p-2">For</th>
            <th className="p-2">Available from</th>
            <th className="p-2">Until</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-neutral-200">
            <td className="p-2">{formatDate(quiz.dueDate)}</td>
            <td className="p-2">Everyone</td>
            <td className="p-2">{formatDate(quiz.availableDate)}</td>
            <td className="p-2">{formatDate(quiz.untilDate)}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
