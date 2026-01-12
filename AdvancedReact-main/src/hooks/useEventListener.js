import { useEffect, useRef } from "react";

export default function useEventListener(target, event, handler) {
  const savedHandler = useRef(handler);

  useEffect(() => {
    savedHandler.current = handler;
  }, [handler]);

  useEffect(() => {
    const targetElement = target?.current ?? target ?? window;
    if (!targetElement || !targetElement.addEventListener) return;

    const listener = e => savedHandler.current(e);
    targetElement.addEventListener(event, listener);

    return () => {
      targetElement.removeEventListener(event, listener);
    };
  }, [target, event, target?.current]);
}
