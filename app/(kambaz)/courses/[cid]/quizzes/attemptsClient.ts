import axios from "axios";
import type { QuizAttempt } from "./types";

const axiosWithCredentials = axios.create({ withCredentials: true });
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const QUIZZES_API = `${HTTP_SERVER}/api/quizzes`;

export const submitAttempt = async (
  quizId: string,
  answers: { questionId: string; answer: string }[],
): Promise<QuizAttempt> => {
  const { data } = await axiosWithCredentials.post(`${QUIZZES_API}/${quizId}/attempts`, {
    answers,
  });
  return data;
};

export const countAttempts = async (quizId: string): Promise<number> => {
  const { data } = await axiosWithCredentials.get(`${QUIZZES_API}/${quizId}/attempts/count`);
  return data.count;
};
