import { useState } from "react";

export function useToggle(initial = false) {
  const [open, setOpen] = useState(initial);

  return {
    open,
    toggle: () => setOpen((value) => !value),
    close: () => setOpen(false),
  };
}
