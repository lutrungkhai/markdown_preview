import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { updateText } from "../features/markdown/markdownSlice";

export default function Editor() {
  const text = useSelector((state) => state.markdown.text);
  const dispatch = useDispatch();

  return (
    <textarea
      id="editor"
      value={text}
      onChange={(e) => dispatch(updateText(e.target.value))}
      style={{ width: "100%", height: "100%", padding: "10px", fontFamily: "monospace" }}
    />
  );
}
