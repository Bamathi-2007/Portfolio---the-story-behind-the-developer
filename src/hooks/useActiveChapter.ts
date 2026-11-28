import { useEffect, useState } from "react";

/**
 * Watches a narrow horizontal band across the viewport centre and keeps the
 * chapter occupying it in state, so App only re-renders when the chapter changes.
 */
export function useActiveChapter(ids: readonly string[]): number {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const next = ids.indexOf(entry.target.id);
          if (next >= 0) setIndex(next);
        });
      },
      { rootMargin: "-42% 0px -42% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [ids]);

  return index;
}
