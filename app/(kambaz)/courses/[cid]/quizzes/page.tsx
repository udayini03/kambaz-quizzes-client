"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { FaPlus } from "react-icons/fa";
import { useAccountContext } from "../../../account/AccountContext";
import { useQuizzesStore } from "../../../store/quizzesStore";
import QuizListItem from "./QuizListItem";
import DeleteQuizDialog from "./DeleteQuizDialog";
import * as client from "./client";
import type { Quiz, QuizAttempt, QuizSortKey } from "./types";

const sortQuizzes = (quizzes: Quiz[], sortBy: QuizSortKey | null) => {
  if (!sortBy) return quizzes;
  return [...quizzes].sort((a, b) => {
    if (sortBy === "title") return a.title.localeCompare(b.title);
    const timeA = a[sortBy] ? new Date(a[sortBy]).getTime() : Infinity;
    const timeB = b[sortBy] ? new Date(b[sortBy]).getTime() : Infinity;
    return timeA === timeB ? 0 : timeA < timeB ? -1 : 1;
  });
};

export default function Quizzes() {
  const { cid } = useParams();
  const courseId = String(cid);
  const router = useRouter();
  const { currentUser } = useAccountContext();
  const canEdit = currentUser?.role !== "STUDENT";
  const quizzes = useQuizzesStore((state) => state.quizzes);
  const setQuizzes = useQuizzesStore((state) => state.setQuizzes);
  const addQuiz = useQuizzesStore((state) => state.addQuiz);
  const updateQuiz = useQuizzesStore((state) => state.updateQuiz);
  const deleteQuiz = useQuizzesStore((state) => state.deleteQuiz);
  const [sortBy, setSortBy] = useState<QuizSortKey | null>(null);
  const [lastAttempts, setLastAttempts] = useState<Record<string, QuizAttempt | null>>({});
  const [pendingDelete, setPendingDelete] = useState<Quiz | null>(null);

  useEffect(() => {
    const load = async () => {
      const found = await client.findQuizzesForCourse(courseId);
      setQuizzes(found);
      if (!canEdit) {
        const attempts: Record<string, QuizAttempt | null> = {};
        for (const quiz of found) {
          attempts[quiz._id] = await client.findLatestAttempt(quiz._id);
        }
        setLastAttempts(attempts);
      }
    };
    load().catch(() => setQuizzes([]));
  }, [courseId, canEdit, setQuizzes]);

  const onAddQuiz = async () => {
    const quiz = await client.createQuizForCourse(courseId, { title: "New Quiz" });
    addQuiz(quiz);
    router.push(`/courses/${courseId}/quizzes/${quiz._id}/edit`);
  };

  const onTogglePublish = async (quiz: Quiz) => {
    const updated = { ...quiz, published: !quiz.published };
    await client.updateQuiz(updated);
    updateQuiz(updated);
  };

  const onDeleteQuiz = async (quizId: string) => {
    await client.deleteQuiz(quizId);
    deleteQuiz(quizId);
  };

  return (
    <div id="wd-quizzes">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold">Quizzes</h2>
        {canEdit && (
          <button
            id="wd-add-quiz"
            type="button"
            onClick={onAddQuiz}
            className="inline-flex items-center gap-1 rounded bg-red-600 px-3 py-1.5 text-sm text-white"
          >
            <FaPlus /> Quiz
          </button>
        )}
      </div>

      {quizzes.length === 0 ? (
        <p
          id="wd-quizzes-empty"
          className="rounded border border-dashed border-neutral-300 p-6 text-center text-neutral-600"
        >
          {canEdit
            ? "No quizzes yet. Click the + Quiz button to add your first quiz."
            : "There are no quizzes available in this course yet."}
        </p>
      ) : (
        <>
          <h3 className="mb-3 rounded bg-neutral-200 p-3 font-semibold">Assignment Quizzes</h3>
          <ul id="wd-quiz-list" className="m-0 list-none p-0">
            {sortQuizzes(quizzes, sortBy).map((quiz) => (
              <QuizListItem
                key={quiz._id}
                cid={courseId}
                quiz={quiz}
                canEdit={canEdit}
                lastAttempt={lastAttempts[quiz._id]}
                onTogglePublish={() => onTogglePublish(quiz)}
                onDelete={() => setPendingDelete(quiz)}
                onSort={setSortBy}
              />
            ))}
          </ul>
        </>
      )}

      {pendingDelete && (
        <DeleteQuizDialog
          title={pendingDelete.title}
          onYes={async () => {
            await onDeleteQuiz(pendingDelete._id);
            setPendingDelete(null);
          }}
          onNo={() => setPendingDelete(null)}
        />
      )}
    </div>
  );
}
