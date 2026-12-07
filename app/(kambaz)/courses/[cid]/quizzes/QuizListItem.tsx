import Link from "next/link";
import { FaRocket } from "react-icons/fa";
import QuizContextMenu from "./QuizContextMenu";
import type { Quiz, QuizAttempt, QuizSortKey } from "./types";
import { availability, formatDate, quizPoints } from "./utils";

export default function QuizListItem({
  cid,
  quiz,
  canEdit,
  lastAttempt,
  onTogglePublish,
  onDelete,
  onSort,
}: {
  cid: string;
  quiz: Quiz;
  canEdit: boolean;
  lastAttempt?: QuizAttempt | null;
  onTogglePublish: () => void;
  onDelete: () => void;
  onSort: (key: QuizSortKey) => void;
}) {
  const points = quizPoints(quiz);
  return (
    <li
      className={`wd-quiz-list-item mb-3 flex items-start gap-3 border border-l-[3px] border-neutral-300 p-3 ${
        quiz.published ? "border-l-green-600" : "border-l-neutral-400"
      }`}
    >
      <FaRocket className={`mt-1 shrink-0 text-xl ${quiz.published ? "text-green-700" : "text-neutral-400"}`} />
      <div className="min-w-0 flex-1">
        <Link
          href={`/courses/${cid}/quizzes/${quiz._id}`}
          className="wd-quiz-link font-semibold text-neutral-900 no-underline hover:underline"
        >
          {quiz.title}
        </Link>
        <div className="mt-1 text-sm text-neutral-600">
          <span className="font-semibold text-neutral-800">{availability(quiz)}</span>
          {" | "}Due {formatDate(quiz.dueDate)}
          {" | "}{points} pts
          {" | "}{quiz.questions.length} Questions
          {!canEdit && lastAttempt && (
            <>
              {" | "}
              <span className="wd-quiz-score font-semibold text-neutral-800">
                Score: {lastAttempt.score}/{points}
              </span>
            </>
          )}
        </div>
      </div>
      {canEdit && (
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            className="wd-quiz-publish text-lg"
            onClick={onTogglePublish}
            title={quiz.published ? "Published. Click to unpublish." : "Not published. Click to publish."}
            aria-label={quiz.published ? `Unpublish ${quiz.title}` : `Publish ${quiz.title}`}
          >
            {quiz.published ? "✅" : "🚫"}
          </button>
          <QuizContextMenu
            cid={cid}
            quiz={quiz}
            onTogglePublish={onTogglePublish}
            onDelete={onDelete}
            onSort={onSort}
          />
        </div>
      )}
    </li>
  );
}
