import { useEffect, useState } from "react";

export default function useInView(ref, options) {
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    if (!ref?.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      setIsInView(entry.isIntersecting);
    }, options);

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, ref?.current, options]);

  return isInView;
}
