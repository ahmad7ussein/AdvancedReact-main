import { useRef } from "react";
import Panel from "../../ui/Panel.jsx";
import useInView from "../../hooks/useInView.js";

export default function UseInViewDemo() {
  const targetRef = useRef(null);
  const isInView = useInView(targetRef, { threshold: 0.4 });

  return (
    <Panel
      title="18. useInView Hook"
      requirements={["IntersectionObserver", "Cleanup on unmount"]}
    >
      <div className="card" style={{ height: 180, overflow: "auto" }}>
        <div style={{ height: 240 }}>
          <p>Scroll down to the marker</p>
        </div>
        <div
          ref={targetRef}
          style={{
            height: 60,
            background: isInView ? "#f7c948" : "#d9e2ec",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          {isInView ? "In view" : "Out of view"}
        </div>
        <div style={{ height: 200 }} />
      </div>
    </Panel>
  );
}
