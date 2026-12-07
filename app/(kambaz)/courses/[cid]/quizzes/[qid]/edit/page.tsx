"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useAccountContext } from "../../../../../account/AccountContext";
import { useQuizzesStore } from "../../../../../store/quizzesStore";
import * as client from "../../client";
import type { Quiz } from "../../types";
import { quizPoints } from "../../utils";
import DetailsTab from "./DetailsTab";
import QuestionsTab from "./QuestionsTab";

function QuizEditor() {
  const { cid, qid } = useParams();
  const quizId = String(qid);
  const listUrl = `/courses/${cid}/quizzes`;
  const router = useRouter();
  const searchParams = useSearchParams();
  const { currentUser } = useAccountContext();
  const canEdit = currentUser?.role !== "STUDENT";
  const updateQuizInStore = useQuizzesStore((state) => state.updateQuiz);
  const [tab, setTab] = useState(searchParams.get("tab") ?? "details");
  const [quiz, setQuiz] = useState<Quiz | null>(null);

  useEffect(() => {
    client.findQuizById(quizId).then(setQuiz);
  }, [quizId]);

  if (!canEdit) {
    return <p id="wd-quiz-editor-forbidden">Only faculty can edit quizzes.</p>;
  }
  if (!quiz) return null;

  const save = async (publish: boolean) => {
    const saved = { ...quiz, published: publish || quiz.published };
    await client.updateQuiz(saved);
    updateQuizInStore(saved);
    router.push(publish ? listUrl : `${listUrl}/${quizId}`);
  };

  const tabClass = (name: string) =>
    tab === name
      ? "-mb-px rounded-t border border-neutral-300 border-b-white bg-white px-4 py-2 text-sm font-semibold"
      : "px-4 py-2 text-sm text-red-600";

  return (
    <div id="wd-quiz-editor" className="max-w-4xl">
      <div className="mb-3 flex justify-end gap-4 text-sm">
        <span>
          Points <strong>{quizPoints(quiz)}</strong>
        </span>
        <span>{quiz.published ? "✅ Published" : "🚫 Not Published"}</span>
      </div>

      <div className="mb-4 flex gap-1 border-b border-neutral-300">
        <button
          type="button"
          id="wd-quiz-details-tab"
          className={tabClass("details")}
          onClick={() => setTab("details")}
        >
          Details
        </button>
        <button
          type="button"
          id="wd-quiz-questions-tab"
          className={tabClass("questions")}
          onClick={() => setTab("questions")}
        >
          Questions
        </button>
      </div>

      {tab === "questions" ? (
        <QuestionsTab
          questions={quiz.questions}
          setQuestions={(questions) => setQuiz({ ...quiz, questions })}
        />
      ) : (
        <DetailsTab quiz={quiz} setQuiz={setQuiz} />
      )}

      <hr className="my-4" />
      <div className="flex justify-end gap-2">
        <button
          type="button"
          id="wd-quiz-cancel"
          onClick={() => router.push(listUrl)}
          className="rounded border border-neutral-300 bg-neutral-100 px-3 py-1.5 text-sm"
        >
          Cancel
        </button>
        <button
          type="button"
          id="wd-quiz-save-publish"
          onClick={() => save(true)}
          className="rounded border border-neutral-300 bg-neutral-100 px-3 py-1.5 text-sm"
        >
          Save &amp; Publish
        </button>
        <button
          type="button"
          id="wd-quiz-save"
          onClick={() => save(false)}
          className="rounded bg-red-600 px-3 py-1.5 text-sm text-white"
        >
          Save
        </button>
      </div>
    </div>
  );
}

// useSearchParams must be inside a Suspense boundary (book §3.7.3)
export default function QuizEditorPage() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <QuizEditor />
    </Suspense>
  );
}
