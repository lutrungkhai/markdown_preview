import React from "react";
import { useSelector } from "react-redux";
import { marked } from "marked";
import DOMPurify from "dompurify";

export default function Preview() {
  const text = useSelector((state) => state.markdown.text);

  const html = DOMPurify.sanitize(marked.parse(text));

  return (
    <div
      id="preview"
      style={{ padding: "10px", backgroundColor: "#1a1818ff", overflowY: "auto" }}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
