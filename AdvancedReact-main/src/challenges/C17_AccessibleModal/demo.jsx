import { useRef, useState } from "react";
import Panel from "../../ui/Panel.jsx";
import Modal from "../../ui/Modal.jsx";

export default function AccessibleModalDemo() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef(null);

  return (
    <Panel
      title="17. Accessible Modal"
      requirements={[
        "Focus trap + restore",
        "Close on ESC",
        "Overlay click closes"
      ]}
      onReset={() => setOpen(false)}
    >
      <button ref={triggerRef} onClick={() => setOpen(true)}>
        Open modal
      </button>
      <Modal
        open={open}
        onClose={() => {
          setOpen(false);
          triggerRef.current?.focus();
        }}
      >
        <h3>Accessible modal</h3>
        <p>Tab should stay within this dialog.</p>
        <div className="demo-row">
          <button onClick={() => setOpen(false)}>Close</button>
          <button>Secondary action</button>
        </div>
      </Modal>
    </Panel>
  );
}
