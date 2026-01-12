import Panel from "../../ui/Panel.jsx";
import { ToastProvider, useToast } from "../../ui/ToastProvider.jsx";

function ToastButtons() {
  const { add } = useToast();

  return (
    <div className="demo-row">
      <button onClick={() => add("Saved successfully", { tone: "success" })}>
        Success toast
      </button>
      <button onClick={() => add("Something went wrong", { tone: "error" })}>
        Error toast
      </button>
      <button onClick={() => add("Heads up", { tone: "info" })}>Info toast</button>
    </div>
  );
}

export default function ToastDemo() {
  return (
    <Panel
      title="10. Toast System"
      requirements={[
        "Context + useToast()",
        "Multiple toasts, auto-dismiss",
        "Portal mounted"
      ]}
    >
      <ToastProvider>
        <ToastButtons />
      </ToastProvider>
    </Panel>
  );
}
