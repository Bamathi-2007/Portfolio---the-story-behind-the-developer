import { useEffect, useState } from "react";

/** Tracks a viewport breakpoint without attaching scroll handlers. */
export function useIsCompact(maxWidth = 860): boolean {
  const [compact, setCompact] = useState(
    () => typeof window !== "undefined" && window.matchMedia(`(max-width: ${maxWidth}px)`).matches,
  );

  useEffect(() => {
    const query = window.matchMedia(`(max-width: ${maxWidth}px)`);
    const onChange = (event: MediaQueryListEvent) => setCompact(event.matches);
    query.addEventListener("change", onChange);
    setCompact(query.matches);
    return () => query.removeEventListener("change", onChange);
  }, [maxWidth]);

  return compact;
}
