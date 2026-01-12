import { useEffect, useState } from "react";
import Panel from "../../ui/Panel.jsx";

const cache = new Map();

function getResource(key, fetcher) {
  if (!cache.has(key)) {
    const entry = { status: "loading", data: null, error: null, promise: null };
    entry.promise = fetcher()
      .then(data => {
        entry.status = "ready";
        entry.data = data;
      })
      .catch(error => {
        entry.status = "error";
        entry.error = error;
      });
    cache.set(key, entry);
  }
  return cache.get(key);
}

export default function SuspenseLikeDemo() {
  const [userId, setUserId] = useState(1);
  const [tick, setTick] = useState(0);

  const resource = getResource(`user-${userId}`, () =>
    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`).then(res => {
      if (!res.ok) throw new Error("Network error");
      return res.json();
    })
  );

  useEffect(() => {
    if (resource.status === "loading") {
      resource.promise.finally(() => setTick(t => t + 1));
    }
  }, [resource, tick]);

  let content = null;
  if (resource.status === "loading") content = <p>Loading...</p>;
  if (resource.status === "error") content = <p>Error loading user.</p>;
  if (resource.status === "ready") content = <pre>{JSON.stringify(resource.data, null, 2)}</pre>;

  return (
    <Panel
      title="8. Suspense-like Loader"
      requirements={[
        "Resource cache with loading/ready/error",
        "Cache by key",
        "Reuse inflight promise"
      ]}
      onReset={() => {
        cache.clear();
        setTick(t => t + 1);
      }}
    >
      <div className="demo-row">
        <button onClick={() => setUserId(id => Math.max(1, id - 1))}>Prev</button>
        <span>User ID: {userId}</span>
        <button onClick={() => setUserId(id => Math.min(10, id + 1))}>Next</button>
      </div>
      <div className="card" style={{ maxHeight: 240, overflow: "auto" }}>
        {content}
      </div>
    </Panel>
  );
}
