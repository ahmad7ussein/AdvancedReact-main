import { createContext, useContext, useMemo, useState } from "react";
import Panel from "../../ui/Panel.jsx";
import { featurePlans } from "../../data/sampleData.js";

const FeatureContext = createContext(null);

function FeatureProvider({ plan, children }) {
  const value = useMemo(() => ({ plan, flags: featurePlans[plan] || [] }), [plan]);
  return (
    <FeatureContext.Provider value={value}>{children}</FeatureContext.Provider>
  );
}

function useFeature(name) {
  const ctx = useContext(FeatureContext);
  return ctx?.flags.includes(name);
}

function FeatureList() {
  const canChat = useFeature("chat");
  const canAnalytics = useFeature("analytics");
  const canAudit = useFeature("audit");
  return (
    <ul>
      <li>Chat: {canChat ? "enabled" : "disabled"}</li>
      <li>Analytics: {canAnalytics ? "enabled" : "disabled"}</li>
      <li>Audit: {canAudit ? "enabled" : "disabled"}</li>
    </ul>
  );
}

export default function FeatureFlagsDemo() {
  const [plan, setPlan] = useState("free");

  return (
    <Panel
      title="24. Feature Flags"
      requirements={["Flags depend on plan", "useFeature via Context"]}
      onReset={() => setPlan("free")}
    >
      <div className="demo-row">
        <label>
          Plan
          <select value={plan} onChange={e => setPlan(e.target.value)}>
            {Object.keys(featurePlans).map(name => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <FeatureProvider plan={plan}>
        <FeatureList />
      </FeatureProvider>
    </Panel>
  );
}
