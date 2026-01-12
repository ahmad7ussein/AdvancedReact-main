export default function Sidebar({ items, activeId, onSelect }) {
  return (
    <aside className="sidebar">
      <h1>Advanced React</h1>
      {items.map(item => (
        <button
          key={item.id}
          className={item.id === activeId ? "active" : ""}
          onClick={() => onSelect(item.id)}
        >
          {item.id}. {item.title}
        </button>
      ))}
    </aside>
  );
}
