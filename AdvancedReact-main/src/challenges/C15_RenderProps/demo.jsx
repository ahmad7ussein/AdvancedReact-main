import { useState } from "react";
import Panel from "../../ui/Panel.jsx";

function MouseTracker({ children }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  return (
    <div
      className="card"
      style={{ height: 160 }}
      onMouseMove={event =>
        setPos({ x: event.clientX, y: event.clientY })
      }
    >
      {children(pos)}
    </div>
  );
}

export default function RenderPropsDemo() {
  return (
    <Panel
      title="15. Render Props"
      requirements={["MouseTracker provides x,y", "Use in two UIs"]}
    >
      <MouseTracker>
        {pos => (
          <p>
            Cursor at: {pos.x}, {pos.y}
          </p>
        )}
      </MouseTracker>
      <MouseTracker>
        {pos => (
          <div>
            <div style={{ fontWeight: 600 }}>Live badge</div>
            <div>
              x: {pos.x} | y: {pos.y}
            </div>
          </div>
        )}
      </MouseTracker>
    </Panel>
  );
}
