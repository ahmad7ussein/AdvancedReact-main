import { useState } from "react";
import Panel from "../../ui/Panel.jsx";

export default function StateMachineDemo() {
  const [status, setStatus] = useState("idle");

  const login = async () => {
    setStatus("loading");
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      if (Math.random() > 0.7) throw new Error("fail");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  let content;
  switch (status) {
    case "loading":
      content = <p>Loading...</p>;
      break;
    case "success":
      content = <p>Welcome back!</p>;
      break;
    case "error":
      content = (
        <div className="demo-row">
          <span>Login failed.</span>
          <button onClick={login}>Try again</button>
        </div>
      );
      break;
    default:
      content = <button onClick={login}>Login</button>;
  }

  return (
    <Panel
      title="4. State Machine UI"
      requirements={[
        "Single status string",
        "Switch(status) rendering",
        "Idle/loading/success/error"
      ]}
      onReset={() => setStatus("idle")}
    >
      <div className="card">{content}</div>
    </Panel>
  );
}
