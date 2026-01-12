import { memo, useMemo, useRef, useState } from "react";
import Panel from "../../ui/Panel.jsx";

const ITEMS = Array.from({ length: 2000 }, (_, i) => `Row ${i + 1}`);

function LaggyList({ tick }) {
  const renderCount = useRef(0);
  renderCount.current += 1;
  const start = performance.now();

  const rows = ITEMS.map(item => {
    let total = 0;
    for (let i = 0; i < 200; i += 1) total += i;
    return (
      <div key={item} className="perf-row">
        {item} total:{total}
      </div>
    );
  });

  const duration = Math.round(performance.now() - start);

  return (
    <div>
      <p>Renders: {renderCount.current} | Render time: ~{duration}ms</p>
      <div className="perf-list">{rows}</div>
    </div>
  );
}

const OptimizedRow = memo(function OptimizedRow({ item }) {
  return <div className="perf-row">{item}</div>;
});

function OptimizedList({ tick }) {
  const renderCount = useRef(0);
  renderCount.current += 1;
  const [scrollTop, setScrollTop] = useState(0);
  const itemHeight = 24;
  const containerHeight = 200;
  const overscan = 6;
  const total = ITEMS.length;
  const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan);
  const endIndex = Math.min(
    total - 1,
    Math.floor((scrollTop + containerHeight) / itemHeight) + overscan
  );
  const visible = useMemo(
    () =>
      ITEMS.slice(startIndex, endIndex + 1).map(item => (
        <OptimizedRow key={item} item={item} />
      )),
    [startIndex, endIndex]
  );

  return (
    <div>
      <p>Renders: {renderCount.current} | Items memoized</p>
      <div
        className="perf-list"
        style={{ height: containerHeight, overflow: "auto" }}
        onScroll={event => setScrollTop(event.currentTarget.scrollTop)}
      >
        <div
          style={{
            paddingTop: startIndex * itemHeight,
            paddingBottom: (total - endIndex - 1) * itemHeight
          }}
        >
          {visible}
        </div>
      </div>
    </div>
  );
}

export default function PerfProfilingDemo() {
  const [tick, setTick] = useState(0);
  const [mode, setMode] = useState("before");

  return (
    <Panel
      title="25. Performance Profiling"
      requirements={[
        "Laggy before + optimized after",
        "Render counters or timing evidence",
        "Use memoization/virtualization"
      ]}
      onReset={() => {
        setTick(0);
        setMode("before");
      }}
    >
      <div className="demo-row">
        <button onClick={() => setMode("before")}>Before</button>
        <button onClick={() => setMode("after")}>After</button>
        <button onClick={() => setTick(t => t + 1)}>Re-render ({tick})</button>
      </div>
      {mode === "before" ? <LaggyList tick={tick} /> : <OptimizedList tick={tick} />}
    </Panel>
  );
}
