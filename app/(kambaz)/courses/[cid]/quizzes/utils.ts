import type { Quiz } from "./types";

export const quizPoints = (quiz: Quiz) =>
  quiz.questions.reduce((total, question) => total + question.points, 0);

export const attemptsAllowed = (quiz: Quiz) =>
  quiz.multipleAttempts ? quiz.howManyAttempts : 1;

export const formatDate = (date?: string | null) =>
  date
    ? new Date(date).toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
      })
    : "No date";

// <input type="datetime-local"> works with local times like "2026-12-06T17:00"
export const toInputDate = (date?: string | null) => {
  if (!date) return "";
  const local = new Date(date);
  local.setMinutes(local.getMinutes() - local.getTimezoneOffset());
  return local.toISOString().slice(0, 16);
};

export const fromInputDate = (value: string) =>
  value ? new Date(value).toISOString() : null;

export const availability = (quiz: Quiz) => {
  const now = new Date();
  if (quiz.untilDate && new Date(quiz.untilDate) < now) return "Closed";
  if (quiz.availableDate && new Date(quiz.availableDate) > now) {
    return `Not available until ${formatDate(quiz.availableDate)}`;
  }
  return "Available";
};
