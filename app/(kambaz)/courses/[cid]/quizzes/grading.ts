import type { AttemptAnswer, Question, Quiz } from "./types";

// same rules as the server's QuizAttempts/routes.ts; used by Preview, which saves nothing
export const isAnswerCorrect = (question: Question, answer: string) => {
  if (question.type === "MULTIPLE_CHOICE") {
    return question.choices.some((choice) => choice._id === answer && choice.correct);
  }
  if (question.type === "TRUE_FALSE") {
    return String(question.correctBoolean) === answer;
  }
  const typed = answer.trim().toLowerCase();
  return question.possibleAnswers.some(
    (possible) => possible.trim() !== "" && possible.trim().toLowerCase() === typed,
  );
};

export const gradeQuiz = (quiz: Quiz, given: Record<string, string>) => {
  let score = 0;
  const answers: AttemptAnswer[] = quiz.questions.map((question) => {
    const answer = given[question._id] ?? "";
    const correct = isAnswerCorrect(question, answer);
    if (correct) {
      score += question.points;
    }
    return { questionId: question._id, answer, correct };
  });
  return { answers, score };
};

export const answerText = (question: Question, answer: string) => {
  if (!answer) return "(no answer)";
  if (question.type === "MULTIPLE_CHOICE") {
    return question.choices.find((choice) => choice._id === answer)?.text ?? "(no answer)";
  }
  if (question.type === "TRUE_FALSE") return answer === "true" ? "True" : "False";
  return answer;
};

export const correctAnswerText = (question: Question) => {
  if (question.type === "MULTIPLE_CHOICE") {
    return question.choices.find((choice) => choice.correct)?.text ?? "";
  }
  if (question.type === "TRUE_FALSE") return question.correctBoolean ? "True" : "False";
  return question.possibleAnswers.join(" or ");
};
