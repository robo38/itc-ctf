import { useEffect, useState } from "react";

export function useBootSequence(steps: string[], stepDuration = 900) {
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (index >= steps.length - 1) {
      const end = window.setTimeout(() => setDone(true), stepDuration);
      return () => window.clearTimeout(end);
    }
    const next = window.setTimeout(() => setIndex((value) => value + 1), stepDuration);
    return () => window.clearTimeout(next);
  }, [index, steps.length, stepDuration]);

  return {
    index,
    message: steps[index],
    done,
    progress: (index + 1) / steps.length,
  };
}
