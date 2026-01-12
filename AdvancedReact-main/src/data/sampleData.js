export const listItems = Array.from({ length: 10000 }, (_, i) => `Row ${i + 1}`);

export const dropdownItems = [
  "Lagos",
  "Cairo",
  "Riyadh",
  "Paris",
  "Lisbon",
  "Tokyo",
  "Toronto",
  "Dubai"
];

export const trelloBoard = {
  columns: {
    todo: {
      id: "todo",
      title: "Todo",
      cards: [
        { id: "t1", title: "Outline flow" },
        { id: "t2", title: "Create UI" },
        { id: "t3", title: "Hook up events" }
      ]
    },
    doing: {
      id: "doing",
      title: "Doing",
      cards: [
        { id: "d1", title: "Virtualized list" },
        { id: "d2", title: "Error boundary" }
      ]
    },
    done: {
      id: "done",
      title: "Done",
      cards: [{ id: "done1", title: "Router" }]
    }
  },
  columnOrder: ["todo", "doing", "done"]
};

export const cursorItems = Array.from({ length: 200 }, (_, i) => ({
  id: `item-${i + 1}`,
  title: `Feed item ${i + 1}`
}));

export const featurePlans = {
  free: ["read"],
  pro: ["read", "write", "chat"],
  enterprise: ["read", "write", "chat", "analytics", "audit"]
};

export const commentsSeed = [
  { id: "c1", text: "First comment" },
  { id: "c2", text: "Second comment" }
];
