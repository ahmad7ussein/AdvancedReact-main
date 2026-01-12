import { useEffect, useRef, useState } from "react";
import Panel from "../../ui/Panel.jsx";

export default function PreventStaleClosureDemo() {
  const [count, setCount] = useState(0);
  const countRef = useRef(count);

  countRef.current = count;

  useEffect(() => {
    const id = setInterval(() => {
      setCount(countRef.current + 1);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <Panel
      title="7. Prevent Stale Closure"
      requirements={[
        "Interval not recreated",
        "Uses ref to read latest state"
      ]}
      onReset={() => setCount(0)}
    >
      <div className="card">Count: {count}</div>
    </Panel>
  );
}
