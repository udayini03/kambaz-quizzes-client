import Link from "next/link";

export default function Labs() {
  return (
    <div id="wd-labs">
      <h1>Labs</h1>
      <h2 id="wd-student-name">Venkata Sai Udayini Vedantham</h2>
      <a
        href="https://github.com/udayini03/Assignments"
        id="wd-github"
        target="_blank"
        rel="noreferrer"
      >
        GitHub repository
      </a>
      <br />
      <a
        href="https://github.com/udayini03/webdev-server"
        id="wd-server-github"
        target="_blank"
        rel="noreferrer"
      >
        Node server GitHub repository
      </a>
      <br />
      <a
        href={process.env.NEXT_PUBLIC_HTTP_SERVER}
        id="wd-server-root"
        target="_blank"
        rel="noreferrer"
      >
        Deployed Node server
      </a>
      <ul>
        <li>
          <Link href="/labs/lab1" id="wd-lab1-link">Lab 1: HTML Examples</Link>
        </li>
        <li>
          <Link href="/labs/lab2" id="wd-lab2-link">Lab 2: CSS Basics</Link>
        </li>
        <li>
          <Link href="/labs/lab3" id="wd-lab3-link">Lab 3: JavaScript Fundamentals</Link>
        </li>
        <li>
          <Link href="/labs/lab4" id="wd-lab4-link">Lab 4: Client State</Link>
        </li>
        <li>
          <Link href="/labs/lab5" id="wd-lab5-link">Lab 5: RESTful Web APIs</Link>
        </li>
        <li>
          <Link href="/labs/lab6" id="wd-lab6-link">Lab 6: MongoDB</Link>
        </li>
        <li>
          <Link href="/" id="wd-kambaz-link">Kambaz</Link>
        </li>
      </ul>
    </div>
  );
}