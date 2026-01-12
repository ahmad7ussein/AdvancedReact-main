import { useState } from "react";
import Panel from "../../ui/Panel.jsx";
import { commentsSeed } from "../../data/sampleData.js";

function fakeApi(text, forceFail) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (forceFail || Math.random() < 0.3) {
        reject(new Error("Failed"));
      } else {
        resolve({ id: `real-${Date.now()}`, text });
      }
    }, 700);
  });
}

export default function OptimisticDemo() {
  const [comments, setComments] = useState(commentsSeed);
  const [text, setText] = useState("");
  const [forceFail, setForceFail] = useState(false);

  const addComment = async () => {
    if (!text.trim()) return;
    const tempId = `temp-${Date.now()}`;
    setComments(prev => [...prev, { id: tempId, text }]);
    setText("");

    try {
      const real = await fakeApi(text, forceFail);
      setComments(prev => prev.map(c => (c.id === tempId ? real : c)));
    } catch {
      setComments(prev => prev.filter(c => c.id !== tempId));
    }
  };

  return (
    <Panel
      title="9. Optimistic Updates"
      requirements={[
        "Add comment immediately with tempId",
        "Replace with real id on success",
        "Rollback on failure"
      ]}
      onReset={() => {
        setComments(commentsSeed);
        setText("");
      }}
    >
      <div className="demo-row">
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Write a comment"
        />
        <button onClick={addComment}>Add</button>
        <label>
          <input
            type="checkbox"
            checked={forceFail}
            onChange={e => setForceFail(e.target.checked)}
          />
          Force failure
        </label>
      </div>
      <ul>
        {comments.map(comment => (
          <li key={comment.id}>{comment.text}</li>
        ))}
      </ul>
    </Panel>
  );
}
