// src/features/markdown/markdownSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  text: `# 📝 Markdown Previewer (H1)

## Subheading (H2)

Welcome! This is the **default markdown** shown when the app loads.
It demonstrates all required elements:

- A list item (bullet 1)
- Another list item (bullet 2)
- And one more item (bullet 3)

Here's an inline code example: \`const greeting = "Hello Markdown";\`

A link to something useful: [Visit OpenAI](https://openai.com)

> Blockquote: “Markdown makes text formatting simple and readable.”

\`\`\`js
// Code block (fenced)
function add(a, b) {
  return a + b;
}
console.log(add(2, 3)); // 5
\`\`\`

Image example (Markdown logo):

![Markdown Logo](https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Markdown-mark.svg/256px-Markdown-mark.svg.png)
`,
};

const markdownSlice = createSlice({
  name: "markdown",
  initialState,
  reducers: {
    updateText: (state, action) => {
      state.text = action.payload.replace(/\r?\n/g, "  \n");;
    },
  },
});

export const { updateText } = markdownSlice.actions;
export default markdownSlice.reducer;
