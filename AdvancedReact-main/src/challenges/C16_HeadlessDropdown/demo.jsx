import { useEffect, useRef, useState } from "react";
import Panel from "../../ui/Panel.jsx";
import { dropdownItems } from "../../data/sampleData.js";

function useDropdown(items) {
  const [open, setOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const [selected, setSelected] = useState(null);

  const selectItem = index => {
    const value = items[index];
    setSelected(value);
    setOpen(false);
  };

  const onKeyDown = event => {
    if (!open && (event.key === "ArrowDown" || event.key === "Enter")) {
      setOpen(true);
      return;
    }
    if (!open) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setHighlightedIndex(i => (i + 1) % items.length);
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setHighlightedIndex(i => (i - 1 + items.length) % items.length);
    }
    if (event.key === "Enter") {
      event.preventDefault();
      selectItem(highlightedIndex);
    }
    if (event.key === "Escape") {
      setOpen(false);
    }
  };

  return {
    open,
    setOpen,
    highlightedIndex,
    selected,
    selectItem,
    onKeyDown,
    setHighlightedIndex
  };
}

export default function HeadlessDropdownDemo() {
  const dropdown = useDropdown(dropdownItems);
  const menuRef = useRef(null);

  useEffect(() => {
    if (dropdown.open) menuRef.current?.focus();
  }, [dropdown.open]);

  return (
    <Panel
      title="16. Headless Dropdown"
      requirements={[
        "State + handlers only",
        "Keyboard navigation",
        "Roving index"
      ]}
      onReset={() => dropdown.setOpen(false)}
    >
      <div className="demo-grid">
        <button
          aria-haspopup="listbox"
          onClick={() => dropdown.setOpen(o => !o)}
          onKeyDown={dropdown.onKeyDown}
        >
          {dropdown.selected ? dropdown.selected : "Select a city"}
        </button>
        {dropdown.open ? (
          <ul
            ref={menuRef}
            role="listbox"
            className="dropdown"
            tabIndex={-1}
            onKeyDown={dropdown.onKeyDown}
          >
            {dropdownItems.map((item, index) => (
              <li
                key={item}
                role="option"
                aria-selected={dropdown.selected === item}
                className={
                  index === dropdown.highlightedIndex ? "active" : ""
                }
                onMouseEnter={() => dropdown.setHighlightedIndex(index)}
                onClick={() => dropdown.selectItem(index)}
              >
                {item}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </Panel>
  );
}
