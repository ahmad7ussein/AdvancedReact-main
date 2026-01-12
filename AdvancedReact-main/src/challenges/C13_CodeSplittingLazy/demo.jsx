import { Suspense, lazy, useState } from "react";
import Panel from "../../ui/Panel.jsx";

const Dashboard = lazy(() => import("./pages/Dashboard.jsx"));
const Settings = lazy(() => import("./pages/Settings.jsx"));

export default function CodeSplittingDemo() {
  const [page, setPage] = useState("dashboard");

  return (
    <Panel
      title="13. Code Splitting with lazy"
      requirements={[
        "React.lazy for pages",
        "Suspense fallback",
        "Two pages: Dashboard/Settings"
      ]}
    >
      <div className="demo-row">
        <button onClick={() => setPage("dashboard")}>Dashboard</button>
        <button onClick={() => setPage("settings")}>Settings</button>
      </div>
      <Suspense fallback={<p>Loading page...</p>}>
        {page === "dashboard" ? <Dashboard /> : <Settings />}
      </Suspense>
    </Panel>
  );
}
