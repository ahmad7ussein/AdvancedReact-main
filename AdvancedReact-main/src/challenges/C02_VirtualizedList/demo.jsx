import { useMemo, useRef, useState } from "react";
import Panel from "../../ui/Panel.jsx";
import { listItems } from "../../data/sampleData.js";

const itemHeight = 32;
const containerHeight = 320;
const overscan = 6;

export default function VirtualizedListDemo() {
  const [scrollTop, setScrollTop] = useState(0);
  const containerRef = useRef(null);

  const { visibleItems, paddingTop, paddingBottom } = useMemo(() => {
    const total = listItems.length;
    const startIndex = Math.max(
      0,
      Math.floor(scrollTop / itemHeight) - overscan
    );
    const endIndex = Math.min(
      total - 1,
      Math.floor((scrollTop + containerHeight) / itemHeight) + overscan
    );
    return {
      visibleItems: listItems.slice(startIndex, endIndex + 1),
      paddingTop: startIndex * itemHeight,
      paddingBottom: (total - endIndex - 1) * itemHeight
    };
  }, [scrollTop]);

  return (
    <Panel
      title="2. Virtualized List"
      requirements={[
        "Render only visible rows",
        "Compute range from scrollTop + heights",
        "Use spacer padding to preserve scroll height"
      ]}
      onReset={() => {
        setScrollTop(0);
        if (containerRef.current) containerRef.current.scrollTop = 0;
      }}
    >
      <div
        className="card"
        style={{ height: containerHeight, overflow: "auto" }}
        ref={containerRef}
        onScroll={event => setScrollTop(event.currentTarget.scrollTop)}
      >
        <div style={{ paddingTop, paddingBottom }}>
          {visibleItems.map(item => (
            <div key={item} style={{ height: itemHeight }}>
              {item}
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}
