import { Component, useState } from "react";
import Panel from "../../ui/Panel.jsx";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {}

  reset = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="card">
          <p>Something broke.</p>
          <button onClick={this.reset}>Reset</button>
        </div>
      );
    }
    return this.props.children;
  }
}

function Boom({ shouldThrow }) {
  if (shouldThrow) throw new Error("Boom");
  return <p>Everything is fine.</p>;
}

export default function ErrorBoundaryDemo() {
  const [shouldThrow, setShouldThrow] = useState(false);

  return (
    <Panel
      title="14. Error Boundary"
      requirements={[
        "Class ErrorBoundary",
        "getDerivedStateFromError",
        "Fallback UI + Reset button"
      ]}
      onReset={() => setShouldThrow(false)}
    >
      <button onClick={() => setShouldThrow(true)}>Trigger error</button>
      <ErrorBoundary>
        <Boom shouldThrow={shouldThrow} />
      </ErrorBoundary>
    </Panel>
  );
}
