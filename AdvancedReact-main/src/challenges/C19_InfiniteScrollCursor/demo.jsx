import { useEffect, useRef, useState } from "react";
import Panel from "../../ui/Panel.jsx";
import { cursorItems } from "../../data/sampleData.js";

const PAGE_SIZE = 20;

function fetchPage(cursor) {
  return new Promise(resolve => {
    setTimeout(() => {
      const start = cursor ?? 0;
      const slice = cursorItems.slice(start, start + PAGE_SIZE);
      const nextCursor = start + PAGE_SIZE;
      resolve({
        items: slice,
        nextCursor: nextCursor >= cursorItems.length ? null : nextCursor
      });
    }, 500);
  });
}

export default function InfiniteScrollDemo() {
  const [items, setItems] = useState([]);
  const [cursor, setCursor] = useState(0);
  const [isFetching, setIsFetching] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const containerRef = useRef(null);
  const cursorRef = useRef(cursor);
  const fetchingRef = useRef(isFetching);
  const hasMoreRef = useRef(hasMore);

  useEffect(() => {
    cursorRef.current = cursor;
    fetchingRef.current = isFetching;
    hasMoreRef.current = hasMore;
  }, [cursor, isFetching, hasMore]);

  const loadMore = async () => {
    if (fetchingRef.current || !hasMoreRef.current) return;
    setIsFetching(true);
    const res = await fetchPage(cursorRef.current);
    setItems(prev => [...prev, ...res.items]);
    setCursor(res.nextCursor ?? cursorRef.current);
    setHasMore(res.nextCursor !== null);
    setIsFetching(false);
  };

  useEffect(() => {
    loadMore();
  }, []);

  const onScroll = () => {
    const el = containerRef.current;
    if (!el) return;
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 80) {
      loadMore();
    }
  };

  return (
    <Panel
      title="19. Infinite Scroll"
      requirements={[
        "Cursor pagination",
        "isFetching + hasMore guard",
        "Load when near bottom"
      ]}
      onReset={() => {
        setItems([]);
        setCursor(0);
        setHasMore(true);
        setIsFetching(false);
        setTimeout(loadMore, 0);
      }}
    >
      <div
        className="card"
        ref={containerRef}
        style={{ height: 240, overflow: "auto" }}
        onScroll={onScroll}
      >
        <ul>
          {items.map(item => (
            <li key={item.id}>{item.title}</li>
          ))}
        </ul>
        {isFetching ? <p>Loading...</p> : null}
        {!hasMore ? <p>No more results.</p> : null}
      </div>
    </Panel>
  );
}
