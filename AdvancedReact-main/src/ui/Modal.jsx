import { useEffect, useRef } from "react";
import Portal from "./Portal.jsx";

const focusableSelector =
  "button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])";

function getFocusable(node) {
  return Array.from(node.querySelectorAll(focusableSelector)).filter(
    el => !el.hasAttribute("disabled")
  );
}

export default function Modal({ open, onClose, children }) {
  const overlayRef = useRef(null);
  const contentRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    previousFocusRef.current = document.activeElement;
    const focusable = getFocusable(contentRef.current);
    if (focusable.length) {
      focusable[0].focus();
    } else {
      contentRef.current.focus();
    }

    const onKeyDown = event => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const focusables = getFocusable(contentRef.current);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      if (previousFocusRef.current) {
        previousFocusRef.current.focus();
      }
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <Portal>
      <div
        ref={overlayRef}
        className="modal-overlay"
        onMouseDown={e => {
          if (e.target === overlayRef.current) onClose();
        }}
      >
        <div
          ref={contentRef}
          className="modal-content"
          role="dialog"
          aria-modal="true"
          tabIndex={-1}
          onMouseDown={e => e.stopPropagation()}
        >
          {children}
        </div>
      </div>
    </Portal>
  );
}
