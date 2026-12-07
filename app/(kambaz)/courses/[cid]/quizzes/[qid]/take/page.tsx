"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import axios from "axios";
import { useAccountContext } from "../../../../../account/AccountContext";
import * as client from "../../client";
import * as attemptsClient from "../../attemptsClient";
import QuizRunner from "../../QuizRunner";
import QuizResults from "../../QuizResults";
import type { Quiz, QuizAttempt } from "../../types";
import { attemptsAllowed, availability, formatDate } from "../../utils";

export default function TakeQuiz() {
  const { cid, qid } = useParams();
  const quizId = String(qid);
  const listUrl = `/courses/${cid}/quizzes`;
  const { currentUser } = useAccountContext();
  const isStudent = currentUser?.role === "STUDENT";
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [lastAttempt, setLastAttempt] = useState<QuizAttempt | null>(null);
  const [attemptsUsed, setAttemptsUsed] = useState(0);
  const [taking, setTaking] = useState(false);
  const [accessCode, setAccessCode] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      setQuiz(await client.findQuizById(quizId));
      setLastAttempt(await client.findLatestAttempt(quizId));
      setAttemptsUsed(await attemptsClient.countAttempts(quizId));
    };
    load().catch(() => setError("This quiz is not available."));
  }, [quizId]);

  if (!isStudent) {
    return (
      <p>
        Faculty can try a quiz with{" "}
        <Link href={`${listUrl}/${quizId}/preview`} className="text-red-600">
          Preview
        </Link>
        .
      </p>
    );
  }
  if (!quiz) return error ? <p id="wd-quiz-not-found">{error}</p> : null;

  const allowed = attemptsAllowed(quiz);
  const attemptsLeft = allowed - attemptsUsed;
  const status = availability(quiz);

  const start = () => {
    if (quiz.accessCode && accessCode !== quiz.accessCode) {
      setError("That access code is not correct.");
      return;
    }
    setError("");
    setTaking(true);
  };

  const submit = async (answers: Record<string, string>) => {
    try {
      const attempt = await attemptsClient.submitAttempt(
        quizId,
        quiz.questions.map((q) => ({ questionId: q._id, answer: answers[q._id] ?? "" })),
      );
      setLastAttempt(attempt);
      setAttemptsUsed(attemptsUsed + 1);
    } catch (e) {
      setError(axios.isAxiosError(e) ? e.response?.data?.message : "Could not submit the quiz.");
    }
    setTaking(false);
  };

  return (
    <div id="wd-take-quiz" className="max-w-3xl">
      <h2 className="mb-1 text-2xl font-semibold">{quiz.title}</h2>
      <p className="mb-4 text-sm text-neutral-600">
        Due {formatDate(quiz.dueDate)} | Attempts used: {attemptsUsed} of {allowed}
      </p>
      {error && <p className="mb-3 rounded bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

      {taking ? (
        <QuizRunner quiz={quiz} onSubmit={submit} />
      ) : (
        <>
          {lastAttempt && (
            <div className="mb-6">
              <h3 className="mb-1 text-lg font-semibold">
                Last attempt (attempt {lastAttempt.attemptNumber})
              </h3>
              <p className="mb-3 text-sm text-neutral-600">
                Submitted {formatDate(lastAttempt.submittedAt)}. Submitted attempts cannot be
                changed.
              </p>
              <QuizResults
                quiz={quiz}
                answers={lastAttempt.answers}
                score={lastAttempt.score}
                showCorrectAnswers={quiz.showCorrectAnswers === "IMMEDIATELY"}
              />
            </div>
          )}

          {attemptsLeft <= 0 ? (
            <p id="wd-no-attempts-left" className="rounded bg-neutral-100 px-3 py-2 text-sm">
              You have used all {allowed} attempts for this quiz.
            </p>
          ) : status !== "Available" ? (
            <p className="rounded bg-neutral-100 px-3 py-2 text-sm">{status}</p>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              {quiz.accessCode && (
                <>
                  <label htmlFor="wd-access-code" className="text-sm">
                    Access code
                  </label>
                  <input
                    id="wd-access-code"
                    value={accessCode}
                    placeholder="Enter the access code"
                    onChange={(e) => setAccessCode(e.target.value)}
                    className="rounded border border-neutral-300 px-3 py-1.5 text-sm"
                  />
                </>
              )}
              <button
                type="button"
                id="wd-start-attempt"
                onClick={start}
                className="rounded bg-red-600 px-4 py-2 text-sm text-white"
              >
                {lastAttempt ? `Retake Quiz (${attemptsLeft} left)` : "Start Quiz"}
              </button>
            </div>
          )}
        </>
      )}

      <hr className="my-4" />
      <Link href={listUrl} className="text-sm text-red-600">
        Back to Quizzes
      </Link>
    </div>
  );
}
