import { useEffect, useMemo, useRef, useState } from "react";

const cache = new Map();

function getEntry(key) {
  if (!cache.has(key)) {
    cache.set(key, {
      status: "idle",
      data: null,
      error: null,
      updatedAt: 0,
      promise: null,
      subscribers: new Set()
    });
  }
  return cache.get(key);
}

function notify(entry) {
  entry.subscribers.forEach(cb => cb());
}

function shouldRefetch(entry, staleTime) {
  if (entry.status === "idle") return true;
  if (!staleTime) return false;
  return Date.now() - entry.updatedAt > staleTime;
}

export default function useQuery(key, fetcher, options = {}) {
  const { staleTime = 0 } = options;
  const [, force] = useState(0);
  const [nonce, setNonce] = useState(0);
  const stableKey = useMemo(() => key, [key]);
  const entryRef = useRef(getEntry(stableKey));

  useEffect(() => {
    const entry = getEntry(stableKey);
    entryRef.current = entry;
    const onUpdate = () => force(x => x + 1);
    entry.subscribers.add(onUpdate);
    return () => entry.subscribers.delete(onUpdate);
  }, [stableKey]);

  useEffect(() => {
    const entry = entryRef.current;
    if (!shouldRefetch(entry, staleTime) || entry.promise) return;
    entry.status = "loading";
    entry.error = null;
    entry.promise = Promise.resolve()
      .then(fetcher)
      .then(data => {
        entry.status = "success";
        entry.data = data;
        entry.updatedAt = Date.now();
      })
      .catch(error => {
        entry.status = "error";
        entry.error = error;
      })
      .finally(() => {
        entry.promise = null;
        notify(entry);
      });
    notify(entry);
  }, [fetcher, staleTime, nonce]);

  const refetch = () => {
    const entry = entryRef.current;
    entry.updatedAt = 0;
    notify(entry);
    setNonce(n => n + 1);
  };

  return {
    status: entryRef.current.status,
    data: entryRef.current.data,
    error: entryRef.current.error,
    refetch
  };
}
