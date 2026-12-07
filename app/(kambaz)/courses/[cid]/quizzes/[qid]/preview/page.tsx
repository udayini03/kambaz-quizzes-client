"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { FaPencilAlt } from "react-icons/fa";
import { useAccountContext } from "../../../../../account/AccountContext";
import * as client from "../../client";
import QuizRunner from "../../QuizRunner";
import QuizResults from "../../QuizResults";
import { gradeQuiz } from "../../grading";
import type { AttemptAnswer, Quiz } from "../../types";

export default function QuizPreview() {
  const { cid, qid } = useParams();
  const quizId = String(qid);
  const { currentUser } = useAccountContext();
  const canEdit = currentUser?.role !== "STUDENT";
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [result, setResult] = useState<{ answers: AttemptAnswer[]; score: number } | null>(null);

  useEffect(() => {
    client.findQuizById(quizId).then(setQuiz);
  }, [quizId]);

  if (!canEdit) return <p>Only faculty can preview quizzes.</p>;
  if (!quiz) return null;

  return (
    <div id="wd-quiz-preview" className="max-w-3xl">
      <h2 className="mb-2 text-2xl font-semibold">{quiz.title}</h2>
      <p className="mb-4 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
        This is a preview of the quiz. Your answers are not saved.
      </p>

      {result ? (
        <>
          <QuizResults quiz={quiz} answers={result.answers} score={result.score} showCorrectAnswers />
          <button
            type="button"
            onClick={() => setResult(null)}
            className="rounded border border-neutral-300 bg-neutral-100 px-3 py-1.5 text-sm"
          >
            Preview again
          </button>
        </>
      ) : (
        <QuizRunner quiz={quiz} onSubmit={(answers) => setResult(gradeQuiz(quiz, answers))} />
      )}

      <hr className="my-4" />
      <Link
        href={`/courses/${cid}/quizzes/${quizId}/edit?tab=questions`}
        id="wd-preview-edit-quiz"
        className="inline-flex items-center gap-2 rounded border border-neutral-300 bg-neutral-100 px-3 py-2 text-sm text-neutral-900 no-underline"
      >
        <FaPencilAlt /> Keep Editing This Quiz
      </Link>
    </div>
  );
}
