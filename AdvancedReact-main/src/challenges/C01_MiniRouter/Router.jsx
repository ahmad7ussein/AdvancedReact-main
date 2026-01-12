import { useEffect, useState } from "react";

export default function Router({ children }) {
  const [, forceRender] = useState(0);

  useEffect(() => {
    const onChange = () => forceRender(x => x + 1);
    window.addEventListener("popstate", onChange);
    return () => window.removeEventListener("popstate", onChange);
  }, []);

  return children;
}
