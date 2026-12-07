import Link from "next/link";

const TEAM = [
  { name: "Venkata Sai Udayini Vedantham", section: "CS5610 SEC 09" },
  { name: "Ratnesh Adesh Kherudkar", section: "CS5610 SEC 09" },
  { name: "Jahnavi Umesh", section: "CS5610 SEC 09" },
];

const REPOS = [
  { label: "Client (Next.js)", url: "https://github.com/udayini03/kambaz-quizzes-client" },
  { label: "Server (Node / Express)", url: "https://github.com/udayini03/kambaz-quizzes-server" },
];

export default function Landing() {
  return (
    <div id="wd-landing" className="max-w-3xl">
      <h1 className="mb-1 text-3xl font-semibold">Kambaz Quizzes</h1>
      <p className="mb-6 text-neutral-600">
        CS 5610 Web Development, Fall 2026 final project: a Quizzes section for the Kambaz
        learning management system. Faculty create and publish quizzes; students take them
        and see their scores.
      </p>

      <h2 className="mb-2 text-xl font-semibold">Team</h2>
      <table className="mb-6 w-full border-collapse text-sm">
        <thead>
          <tr className="border-b border-neutral-300 text-left">
            <th className="py-2">Name</th>
            <th className="py-2">Section</th>
          </tr>
        </thead>
        <tbody>
          {TEAM.map((member) => (
            <tr key={member.name} className="border-b border-neutral-200">
              <td className="py-2">{member.name}</td>
              <td className="py-2">{member.section}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 className="mb-2 text-xl font-semibold">Source code</h2>
      <ul className="mb-6 list-disc pl-6 text-sm">
        {REPOS.map((repo) => (
          <li key={repo.url}>
            {repo.label}:{" "}
            <a href={repo.url} className="text-blue-600" target="_blank" rel="noreferrer">
              {repo.url}
            </a>
          </li>
        ))}
      </ul>

      <div className="flex gap-2">
        <Link
          href="/account/signin"
          id="wd-landing-signin"
          className="rounded bg-red-600 px-4 py-2 text-white no-underline"
        >
          Sign in to Kambaz
        </Link>
        <Link
          href="/account/signup"
          className="rounded border border-neutral-300 bg-neutral-100 px-4 py-2 text-neutral-900 no-underline"
        >
          Sign up
        </Link>
      </div>
    </div>
  );
}
