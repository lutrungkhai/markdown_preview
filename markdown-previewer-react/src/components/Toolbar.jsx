import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { updateText } from "../features/markdown/markdownSlice";


export default function Toolbar() {
  const text = useSelector((state) => state.markdown.text);
  const dispatch = useDispatch();

  const insertAround = (before, after = "") => {
    const textarea = document.getElementById("editor");
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selected = text.substring(start, end);
    const newText = before + selected + after;
    const updatedText = text.slice(0, start) + newText + text.slice(end);
    dispatch(updateText(updatedText));
    setTimeout(() => {
      textarea.focus();
      textarea.selectionStart = textarea.selectionEnd = start + newText.length;
    });
  };

  return (
    <div style={{ padding: "5px", background: "#ddd" }}>
      <button onClick={() => insertAround("**", "**")}>Bold</button>
      <button onClick={() => insertAround("*", "*")}>Italic</button>
      <button onClick={() => insertAround("# ", "")}>H1</button>
      <button onClick={() => insertAround("## ", "")}>H2</button>
    </div>
  );
}
