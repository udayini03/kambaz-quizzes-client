# Kambaz Quizzes: design and user guide

## Goals

Add a Quizzes section to Kambaz in which:

- faculty create quizzes with multiple-choice, true/false and fill-in-the-blank questions, preview them, and publish them;
- students see published quizzes in courses they are enrolled in, take them within the allowed number of attempts, and see their score with each answer marked right or wrong;
- every student's answers and scores are stored separately and kept across sessions.

## Architecture

```
Browser (Next.js on Vercel)  --axios, session cookie-->  Express API (Render)  --Mongoose-->  MongoDB Atlas
```

- **Client:** Next.js App Router pages under `app/(kambaz)/courses/[cid]/quizzes/`. Quiz API calls go through `client.ts` (quizzes) and `attemptsClient.ts` (attempts). The quiz list is kept in a Zustand store (`store/quizzesStore.ts`).
- **Server:** two modules in `Kambaz/`, each split into schema, model, dao and routes, the same pattern as the existing Courses and Assignments modules.
  - `Quizzes`: quiz CRUD. Students only receive published quizzes. Only non-students can create, update or delete.
  - `QuizAttempts`: submit an attempt, get the latest attempt, count attempts. The server scores every attempt and enforces the attempt limit, so the browser cannot change a score.
- **Roles:** the signed-in user comes from the Express session. The role (Faculty or Student) is chosen at sign-up.

## Data model

| Collection | Key fields |
| --- | --- |
| `quizzes` | course, title, description (HTML), published, quizType, assignmentGroup, shuffleAnswers, timeLimit, multipleAttempts, howManyAttempts, showCorrectAnswers, accessCode, oneQuestionAtATime, webcamRequired, lockQuestionsAfterAnswering, dueDate, availableDate, untilDate, questions[] |
| `questions` (embedded in a quiz) | type (MULTIPLE_CHOICE, TRUE_FALSE, FILL_IN_BLANK), title, points, question (HTML), choices[] {text, correct}, correctBoolean, possibleAnswers[] |
| `quizAttempts` | quiz, user, course, attemptNumber, answers[] {questionId, answer, correct}, score, submittedAt |

A quiz's points are always the sum of its question points, computed when needed rather than stored.

## Design decisions

- **Questions are embedded in the quiz.** A quiz and its questions are always read and saved together, so one document keeps saves atomic and needs no joins.
- **One document per attempt.** Keeping every attempt makes "last attempt" and "attempts used" simple queries, and a submitted attempt is never edited.
- **Grading on the server.** Preview grades in the browser because nothing is saved; real attempts are graded on the server with the same rules.
- **Fill in the blank** accepts any listed answer, ignoring capital letters and extra spaces.
- **Editor drafts.** Question edits stay in the page until Save, so Cancel throws them away.

## User guide

### Faculty

1. Sign up and choose **Faculty**, or sign in. Create or open a course from the Dashboard.
2. Open **Quizzes** in the course menu and click **+ Quiz**. The editor opens.
3. **Details** tab: set the title, instructions, type, options and dates.
4. **Questions** tab: click **New Question**, then the pencil icon to edit it. Pick the type, enter the question and answers, and click **Update Question**.
5. Click **Save** (stays unpublished) or **Save & Publish**.
6. On the quiz's page, **Preview** lets you answer it as a student would and see your score. Nothing is saved.
7. In the list, click 🚫 to publish or ✅ to unpublish. The ⋮ menu has Edit, Delete, Publish and Sort.

### Students

1. Sign up and choose **Student**. On the Dashboard click **All Courses** and **Enroll** in a course.
2. Open **Quizzes** in the course. Only published quizzes are listed, with your last score.
3. Open a quiz and click **Start the Quiz**. Enter the access code if there is one.
4. Answer the questions and click **Submit Quiz**. Each answer shows ✓ or ✗ with your score.
5. If the quiz allows multiple attempts, **Retake Quiz** shows how many attempts are left. Only your last attempt is shown.
