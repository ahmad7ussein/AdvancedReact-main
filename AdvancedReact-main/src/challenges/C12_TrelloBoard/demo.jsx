import { useState } from "react";
import Panel from "../../ui/Panel.jsx";
import { trelloBoard } from "../../data/sampleData.js";

function moveCard(board, from, to) {
  const next = structuredClone(board);
  const [card] = next.columns[from.colId].cards.splice(from.index, 1);
  next.columns[to.colId].cards.splice(to.index, 0, card);
  return next;
}

export default function TrelloDemo() {
  const [board, setBoard] = useState(trelloBoard);

  const onDrop = (toColId, toIndex) => event => {
    event.preventDefault();
    const raw = event.dataTransfer.getData("text/plain");
    if (!raw) return;
    const from = JSON.parse(raw);
    const next = moveCard(board, from, { colId: toColId, index: toIndex });
    setBoard(next);
  };

  return (
    <Panel
      title="12. Trello Mini Board"
      requirements={[
        "Drag cards between columns",
        "Immutable updates",
        "Move helper for source/destination"
      ]}
      onReset={() => setBoard(trelloBoard)}
    >
      <div className="trello">
        {board.columnOrder.map(colId => {
          const column = board.columns[colId];
          return (
            <div
              key={colId}
              className="trello-column"
              onDragOver={event => event.preventDefault()}
              onDrop={onDrop(colId, column.cards.length)}
            >
              <h3>{column.title}</h3>
              {column.cards.map((card, index) => (
                <div
                  key={card.id}
                  className="trello-card"
                  draggable
                  onDragStart={event => {
                    event.dataTransfer.setData(
                      "text/plain",
                      JSON.stringify({ colId, index })
                    );
                  }}
                  onDragOver={event => event.preventDefault()}
                  onDrop={onDrop(colId, index)}
                >
                  {card.title}
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </Panel>
  );
}
