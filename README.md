# Kambaz Quizzes

**CS 5610 Web Development · Fall 2026 · Final Project (Option 1: Kambaz Quizzes)**

Kambaz Quizzes adds a complete Quizzes section to the Kambaz learning management system. Faculty build quizzes with multiple-choice, true/false and fill-in-the-blank questions, preview them, and publish them to their course. Students take published quizzes, get each answer marked right or wrong, and see their score. Every attempt is saved per student.

| | Link |
| --- | --- |
| **Live site** | https://kambaz-quizzes-client-phi.vercel.app |
| **Live API** | https://kambaz-quizzes-server-79a1.onrender.com |
| **Client repo** (this repo) | https://github.com/udayini03/kambaz-quizzes-client |
| **Server repo** | https://github.com/udayini03/kambaz-quizzes-server |
| **Design and user guide** | [DESIGN.md](DESIGN.md) |

> The API runs on Render's free tier, which sleeps when idle. The first request after a quiet period can take up to a minute. Please use Chrome.

## Team

| Name | Section | Responsible for |
| --- | --- | --- |
| Venkata Sai Udayini Vedantham | CS5610 SEC 09 | Quiz API, Quiz List, Quiz Details, roles and dashboard |
| Ratnesh Adesh Kherudkar | CS5610 SEC 09 | Quiz Details Editor and Questions Editor |
| Jahnavi Umesh | CS5610 SEC 09 | Quiz preview, taking quizzes, saved attempts, documentation |

## Features

### Faculty
- **Sign up as Faculty** and create courses from the Dashboard
- **Quiz List**: create quizzes with **+ Quiz**, publish or unpublish with 🚫 / ✅, and use the ⋮ menu to edit, delete, publish, or sort by name, due date or available date
- Each quiz shows its availability (*Available*, *Closed* or *Not available until …*), due date, points and number of questions
- **Quiz Details**: a summary of every quiz setting, with **Preview** and **Edit** buttons
- **Details Editor**: title, rich-text instructions, quiz type, assignment group, shuffle answers, time limit, multiple attempts, show correct answers, access code, one question at a time, webcam required, lock questions after answering, and due / available / until dates
- **Questions Editor**: add, edit and delete questions of three types:
  - **Multiple choice**: any number of answers, one marked correct
  - **True / False**
  - **Fill in the blank**: several accepted answers, matched regardless of capital letters and spaces
- **Preview**: answer the quiz as a student would and see the score and wrong answers; nothing is saved

### Students
- **Sign up as Student**, browse **All Courses** and enroll
- See only **published** quizzes, with their last score
- Take a quiz (with an access code if one is set) and get every answer marked **✓ correct** or **✗ incorrect**
- **Retake** up to the number of attempts the quiz allows; only the latest attempt is shown, and submitted attempts can't be changed

## How to try it

1. Open the [live site](https://kambaz-quizzes-client-phi.vercel.app) and click **Sign up**. Choose **Faculty**.
2. On the **Dashboard**, add a course, open it and go to **Quizzes**.
3. Click **+ Quiz**, fill in the **Details** tab, add questions on the **Questions** tab, then click **Save & Publish**.
4. Open the quiz and click **Preview** to try it.
5. In a different browser or a private window, sign up as a **Student**, click **All Courses**, **Enroll** in the course, and take the quiz.

## Built with

| Layer | Technologies |
| --- | --- |
| Client | Next.js (App Router), React, TypeScript, Tailwind CSS, Zustand, axios, react-quill-new |
| Server | Node.js, Express, express-session, Mongoose |
| Database | MongoDB Atlas |
| Hosting | Vercel (client), Render (server) |

## How it fits together

```
Browser ──▶ Next.js client (Vercel) ──axios + session cookie──▶ Express API (Render) ──Mongoose──▶ MongoDB Atlas
```

- The **server decides permissions** from the signed-in user's session: students only receive published quizzes, and only faculty can create, edit or delete them.
- **Scoring happens on the server**, so a score can't be changed in the browser. The server also enforces the attempt limit.
- Questions are stored **inside** their quiz document; each submission is its own document in `quizAttempts`.

## Where the quiz code lives

All quiz screens are in `app/(kambaz)/courses/[cid]/quizzes/`:

| Path | Screen |
| --- | --- |
| `page.tsx`, `QuizListItem.tsx`, `QuizContextMenu.tsx` | Quiz List |
| `[qid]/page.tsx` | Quiz Details (faculty) and Start (student) |
| `[qid]/edit/` | Details Editor and Questions Editor |
| `[qid]/preview/page.tsx` | Faculty preview |
| `[qid]/take/page.tsx` | Student takes the quiz and sees the last attempt |
| `QuizRunner.tsx`, `QuizResults.tsx`, `grading.ts` | Answering a quiz, showing results, scoring rules |
| `client.ts`, `attemptsClient.ts` | Calls to the quiz API |
| `types.ts`, `utils.ts` | Shared types and helpers |
