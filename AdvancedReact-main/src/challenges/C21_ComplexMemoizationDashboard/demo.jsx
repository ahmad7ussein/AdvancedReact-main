import { memo, useCallback, useMemo, useRef, useState } from "react";
import Panel from "../../ui/Panel.jsx";

const Widget = memo(function Widget({ title, value, onClick }) {
  const renderCount = useRef(0);
  renderCount.current += 1;

  const computed = useMemo(() => {
    let total = 0;
    for (let i = 0; i < 30000; i += 1) {
      total += i * value;
    }
    return total;
  }, [value]);

  return (
    <div className="card">
      <strong>{title}</strong>
      <div>Value: {value}</div>
      <div>Expensive calc: {computed}</div>
      <div>Renders: {renderCount.current}</div>
      <button onClick={onClick}>Update</button>
    </div>
  );
});

export default function MemoizationDemo() {
  const [alpha, setAlpha] = useState(1);
  const [beta, setBeta] = useState(2);
  const [gamma, setGamma] = useState(3);
  const [tick, setTick] = useState(0);

  const updateAlpha = useCallback(() => setAlpha(a => a + 1), []);
  const updateBeta = useCallback(() => setBeta(b => b + 1), []);
  const updateGamma = useCallback(() => setGamma(g => g + 1), []);

  return (
    <Panel
      title="21. Complex Memoization"
      requirements={[
        "Memoized widgets",
        "useMemo/useCallback to reduce rerenders",
        "Render counters visible"
      ]}
      onReset={() => {
        setAlpha(1);
        setBeta(2);
        setGamma(3);
        setTick(0);
      }}
    >
      <div className="demo-row">
        <button onClick={() => setTick(t => t + 1)}>Global tick {tick}</button>
        <span>Only tick label should update.</span>
      </div>
      <div className="demo-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
        <Widget title="Alpha" value={alpha} onClick={updateAlpha} />
        <Widget title="Beta" value={beta} onClick={updateBeta} />
        <Widget title="Gamma" value={gamma} onClick={updateGamma} />
      </div>
    </Panel>
  );
}
