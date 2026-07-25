import { useEffect, useRef, useState } from "react";
import { useMediaQuery } from "./useMediaQuery";

export function useRadarSweep(angles: number[], beam: number, period: number) {
  const sweepRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState<boolean[]>(() => angles.map(() => false));
  const still = useMediaQuery("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    if (still) {
      setLit(angles.map(() => false));
      return;
    }

    const start = performance.now();
    const current = angles.map(() => false);
    let frame = 0;

    const tick = (now: number) => {
      const rotation = (((now - start) / period) * 360) % 360;
      if (sweepRef.current) sweepRef.current.style.transform = `rotate(${rotation}deg)`;
      if (counterRef.current) counterRef.current.style.transform = `rotate(${-rotation}deg)`;

      let changed = false;
      const next = angles.map((angle, index) => {
        const value = (angle - rotation + 360) % 360 <= beam;
        if (value !== current[index]) changed = true;
        return value;
      });

      if (changed) {
        next.forEach((value, index) => {
          current[index] = value;
        });
        setLit(next);
      }

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [angles, beam, period, still]);

  return { sweepRef, counterRef, lit };
}
