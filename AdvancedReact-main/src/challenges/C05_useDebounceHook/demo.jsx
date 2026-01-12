import { useState } from "react";
import Panel from "../../ui/Panel.jsx";
import useDebounce from "../../hooks/useDebounce.js";

export default function UseDebounceDemo() {
  const [value, setValue] = useState("");
  const debounced = useDebounce(value, 500);

  return (
    <Panel
      title="5. useDebounce Hook"
      requirements={["Generic debounce hook", "Works for any value type"]}
      onReset={() => setValue("")}
    >
      <label className="demo-grid">
        Type here
        <input value={value} onChange={e => setValue(e.target.value)} />
      </label>
      <div className="card">Debounced: {debounced || "(empty)"}</div>
    </Panel>
  );
}
