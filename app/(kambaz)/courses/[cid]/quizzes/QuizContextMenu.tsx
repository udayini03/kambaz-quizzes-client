"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaEllipsisV } from "react-icons/fa";
import type { Quiz, QuizSortKey } from "./types";

const item =
  "block w-full px-4 py-2 text-left text-sm text-neutral-800 hover:bg-neutral-100";

export default function QuizContextMenu({
  cid,
  quiz,
  onTogglePublish,
  onDelete,
  onSort,
}: {
  cid: string;
  quiz: Quiz;
  onTogglePublish: () => void;
  onDelete: () => void;
  onSort: (key: QuizSortKey) => void;
}) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const choose = (action: () => void) => () => {
    setOpen(false);
    action();
  };

  return (
    <div className="relative">
      <button
        type="button"
        className="wd-quiz-menu rounded p-2 hover:bg-neutral-100"
        onClick={() => setOpen(!open)}
        aria-label={`Options for ${quiz.title}`}
        aria-expanded={open}
      >
        <FaEllipsisV />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div
            role="menu"
            className="absolute right-0 z-20 mt-1 w-56 overflow-hidden rounded border border-neutral-200 bg-white shadow-lg"
          >
            <button
              type="button"
              className={item}
              onClick={choose(() => router.push(`/courses/${cid}/quizzes/${quiz._id}`))}
            >
              Edit
            </button>
            <button type="button" className={`${item} text-red-600`} onClick={choose(onDelete)}>
              Delete
            </button>
            <button type="button" className={item} onClick={choose(onTogglePublish)}>
              {quiz.published ? "Unpublish" : "Publish"}
            </button>
            <div className="border-t border-neutral-200 px-4 pt-2 pb-1 text-xs font-semibold text-neutral-500 uppercase">
              Sort
            </div>
            <button type="button" className={item} onClick={choose(() => onSort("title"))}>
              Sort by name
            </button>
            <button type="button" className={item} onClick={choose(() => onSort("dueDate"))}>
              Sort by due date
            </button>
            <button type="button" className={item} onClick={choose(() => onSort("availableDate"))}>
              Sort by available date
            </button>
          </div>
        </>
      )}
    </div>
  );
}
