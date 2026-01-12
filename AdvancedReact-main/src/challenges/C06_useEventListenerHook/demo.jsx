import { useRef, useState } from "react";
import Panel from "../../ui/Panel.jsx";
import useEventListener from "../../hooks/useEventListener.js";

export default function UseEventListenerDemo() {
  const [lastKey, setLastKey] = useState("None");
  const buttonRef = useRef(null);
  const [clicks, setClicks] = useState(0);

  useEventListener(window, "keydown", event => {
    setLastKey(event.key);
  });

  useEventListener(buttonRef, "click", () => {
    setClicks(c => c + 1);
  });

  return (
    <Panel
      title="6. useEventListener Hook"
      requirements={[
        "Works with window and element refs",
        "Cleans up listeners",
        "Avoids stale closures"
      ]}
      onReset={() => {
        setLastKey("None");
        setClicks(0);
      }}
    >
      <div className="demo-row">
        <button ref={buttonRef}>Click me</button>
        <span>Button clicks: {clicks}</span>
      </div>
      <div className="card">Last key pressed: {lastKey}</div>
    </Panel>
  );
}
