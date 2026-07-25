import { useState } from "react";

export function useSelection(length: number, initial = 0) {
  const [index, setIndex] = useState(initial);

  return {
    index,
    select: (value: number) => setIndex(Math.min(Math.max(value, 0), length - 1)),
    next: () => setIndex((value) => Math.min(value + 1, length - 1)),
    previous: () => setIndex((value) => Math.max(value - 1, 0)),
  };
}
