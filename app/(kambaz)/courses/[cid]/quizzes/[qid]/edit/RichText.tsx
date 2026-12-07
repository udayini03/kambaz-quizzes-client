"use client";

import dynamic from "next/dynamic";
import "react-quill-new/dist/quill.snow.css";

// the editor uses the browser's document, so it is loaded only in the browser
const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });

export default function RichText({
  id,
  value,
  onChange,
}: {
  id: string;
  value: string;
  onChange: (html: string) => void;
}) {
  return (
    <div id={id} className="bg-white">
      <ReactQuill theme="snow" value={value} onChange={onChange} />
    </div>
  );
}
