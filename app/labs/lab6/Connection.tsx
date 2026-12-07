"use client";

import { useState } from "react";
import * as client from "./client";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

export default function Connection() {
  const [status, setStatus] = useState<object | null>(null);
  const readStatus = async () => {
    setStatus(await client.fetchStatus());
  };
  return (
    <div id="wd-lab6-connection">
      <h3>MongoDB connection</h3>
      <p>
        Students set <code>DATABASE_CONNECTION_STRING</code> on Express. This
        demo checks the server&apos;s database connection status.
      </p>
      <button
        type="button"
        id="wd-lab6-read-status"
        onClick={readStatus}
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
      >
        Read connection status
      </button>{" "}
      <a id="wd-lab6-status-link" href={`${HTTP_SERVER}/lab6/status`} className="text-blue-700 underline">
        /lab6/status
      </a>
      {!status && <p>Click to read the connection status.</p>}
      {status && <pre id="wd-lab6-status">{JSON.stringify(status, null, 2)}</pre>}
      <hr className="my-3" />
    </div>
  );
}
