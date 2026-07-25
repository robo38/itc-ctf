import { useEffect, useState } from "react";

export function useScrollSpy(ids: string[]) {
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => node !== null);

    const visibility = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibility.set(entry.target.id, entry.isIntersecting ? entry.intersectionRect.height : 0);
        });

        let best = "";
        let bestHeight = 0;
        visibility.forEach((height, id) => {
          if (height > bestHeight) {
            best = id;
            bestHeight = height;
          }
        });
        if (best) setActive(best);
      },
      // The root is a thin band across the middle of the viewport. Sections are
      // far taller than that band, so intersectionRatio — a fraction of the
      // *target* — never reaches a 0.1 threshold and tall sections would never
      // register. Fire on any intersection and rank by band coverage instead.
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [ids]);

  return active;
}
