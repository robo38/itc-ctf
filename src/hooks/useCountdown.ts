import { useEffect, useState } from "react";

export type CountdownParts = {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
};

const pad = (value: number) => String(Math.max(value, 0)).padStart(2, "0");

function split(target: number): CountdownParts {
  const diff = Math.max(target - Date.now(), 0);
  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: pad(Math.floor(totalSeconds / 86400)),
    hours: pad(Math.floor((totalSeconds % 86400) / 3600)),
    minutes: pad(Math.floor((totalSeconds % 3600) / 60)),
    seconds: pad(totalSeconds % 60),
  };
}

export function useCountdown(targetIso: string) {
  const target = new Date(targetIso).getTime();
  const [parts, setParts] = useState(() => split(target));

  useEffect(() => {
    const timer = window.setInterval(() => setParts(split(target)), 1000);
    return () => window.clearInterval(timer);
  }, [target]);

  return parts;
}
