import { useEffect, useState } from 'react';

/**
 * Tracks the active section in viewport using IntersectionObserver
 * without attaching scroll event listeners.
 */
export function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? 'hero');

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    const visibilityMap = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibilityMap.set(entry.target.id, entry.intersectionRatio);
        });

        let bestId = null;
        let highestRatio = 0;

        for (const [id, ratio] of visibilityMap.entries()) {
          if (ratio > highestRatio) {
            highestRatio = ratio;
            bestId = id;
          }
        }

        if (bestId && highestRatio > 0.08) {
          setActiveId(bestId);
        }
      },
      {
        rootMargin: '-22% 0px -45% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75],
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [sectionIds]);

  return activeId;
}
