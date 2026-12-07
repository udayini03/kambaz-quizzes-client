# Kambaz Quizzes (client)

CS 5610 Web Development, Fall 2026, final project (Option 1: Kambaz Quizzes).
This adds a Quizzes section to the Kambaz learning management system. Faculty create, edit, preview and publish quizzes. Students take them and see their scores.

- **Live site:** TODO (Vercel URL)
- **Server repo:** https://github.com/udayini03/kambaz-quizzes-server
- **Server API:** TODO (Render URL)
- **Design and user guide:** [DESIGN.md](DESIGN.md)

## Team

| Name | Section | Part |
| --- | --- | --- |
| Venkata Sai Udayini Vedantham | CS5610 SEC 09 | A: quiz API, Quiz List, Quiz Details, roles and courses |
| Ratnesh Adesh Kherudkar | CS5610 SEC 09 | B: Quiz Details Editor and Questions Editor |
| Jahnavi Umesh | CS5610 SEC 09 | C: Preview, taking quizzes, attempts, deployment, docs |

## Stack

Next.js (App Router), React, TypeScript, Tailwind CSS, Zustand, axios, react-quill-new (rich-text editor).
The server is Node.js, Express and MongoDB (Mongoose).

## Run locally

1. Start the server (see its README), by default on http://localhost:4000.
2. Create `.env.local`:
   ```
   NEXT_PUBLIC_HTTP_SERVER=http://localhost:4000
   ```
3. Install and run:
   ```bash
   npm install
   npm run dev
   ```

## Where the quiz code lives

All quiz code is under `app/(kambaz)/courses/[cid]/quizzes/`:

| Path | Screen |
| --- | --- |
| `page.tsx` | Quiz List |
| `[qid]/page.tsx` | Quiz Details (faculty) and Start (student) |
| `[qid]/edit/` | Details Editor and Questions Editor |
| `[qid]/preview/page.tsx` | Faculty preview |
| `[qid]/take/page.tsx` | Student takes the quiz and sees the last attempt |
