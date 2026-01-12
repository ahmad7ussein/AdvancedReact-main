export default function Panel({ title, requirements, onReset, children }) {
  return (
    <section className="panel">
      <header className="demo-row" style={{ justifyContent: "space-between" }}>
        <h2>{title}</h2>
        {onReset ? (
          <button className="secondary" onClick={onReset}>
            Reset
          </button>
        ) : null}
      </header>
      {requirements ? (
        <div className="requirements">
          <strong>Checklist</strong>
          <ul>
            {requirements.map(req => (
              <li key={req}>{req}</li>
            ))}
          </ul>
        </div>
      ) : null}
      <div className="demo-grid">{children}</div>
    </section>
  );
}
