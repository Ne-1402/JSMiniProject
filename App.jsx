import { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const limit = 280;
  const isWarning = text.length >= 250 && text.length <= limit;
  const isOver = text.length > limit;

  function getTextareaClass() {
    if (isOver) return "over-limit";
    if (isWarning) return "warning";
    return "";
  }

  function getCountClass() {
    if (isOver) return "count over-limit-text";
    if (isWarning) return "count warning-text";
    return "count";
  }

  function handleClear() {
    setText("");
  }

  function handlePost() {
    alert("Tweet posted: " + text);
    setText("");
  }

  return (
    <div className="container">
      <h1>Tweet Validator</h1>

      <textarea
        className={getTextareaClass()}
        placeholder="What's happening?"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <p className={getCountClass()}>
        {text.length} / {limit}
      </p>

      <div className="buttons">
        <button onClick={handleClear}>Clear</button>
        <button onClick={handlePost} disabled={isOver || text.length === 0}>
          Post
        </button>
      </div>
    </div>
  );
}

export default App;