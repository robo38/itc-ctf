import type { ReactNode } from "react";
import { useElementWidth } from "../hooks/useElementWidth";

type DesignCanvasProps = {
  width: number;
  height: number;
  children: ReactNode;
  className?: string;
};

export function DesignCanvas({ width, height, children, className = "" }: DesignCanvasProps) {
  const { ref, width: available } = useElementWidth<HTMLDivElement>();
  const scale = available ? available / width : 0;

  return (
    <div ref={ref} className={`relative w-full overflow-hidden ${className}`} style={{ height: height * scale }}>
      <div
        className="absolute top-0 left-0 origin-top-left"
        style={{ width, height, transform: `scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  );
}
