import { useCallback, useEffect, useRef, useState } from "react";
import Panel from "../../ui/Panel.jsx";

export default function UndoRedoDemo() {
  const [past, setPast] = useState([]);
  const [present, setPresent] = useState("");
  const [future, setFuture] = useState([]);
  const textareaRef = useRef(null);

  const update = next => {
    setPast(prev => [...prev, present]);
    setPresent(next);
    setFuture([]);
  };

  const undo = useCallback(() => {
    setPast(prev => {
      if (!prev.length) return prev;
      const previous = prev[prev.length - 1];
      setFuture(f => [present, ...f]);
      setPresent(previous);
      return prev.slice(0, -1);
    });
  }, [present]);

  const redo = useCallback(() => {
    setFuture(prev => {
      if (!prev.length) return prev;
      const next = prev[0];
      setPast(p => [...p, present]);
      setPresent(next);
      return prev.slice(1);
    });
  }, [present]);

  useEffect(() => {
    const handler = event => {
      if (!textareaRef.current) return;
      if (event.ctrlKey || event.metaKey) {
        if (event.key.toLowerCase() === "z") {
          event.preventDefault();
          undo();
        }
        if (event.key.toLowerCase() === "y") {
          event.preventDefault();
          redo();
        }
      }
    };
    const el = textareaRef.current;
    el.addEventListener("keydown", handler);
    return () => el.removeEventListener("keydown", handler);
  }, [undo, redo]);

  return (
    <Panel
      title="11. Undo / Redo"
      requirements={[
        "Past/present/future arrays",
        "Ctrl+Z / Ctrl+Y",
        "Immutable updates"
      ]}
      onReset={() => {
        setPast([]);
        setPresent("");
        setFuture([]);
      }}
    >
      <textarea
        ref={textareaRef}
        rows={6}
        value={present}
        onChange={e => update(e.target.value)}
        placeholder="Type something..."
      />
      <div className="demo-row">
        <button onClick={undo}>Undo</button>
        <button onClick={redo}>Redo</button>
      </div>
    </Panel>
  );
}
