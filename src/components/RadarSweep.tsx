import type { RefObject } from "react";
import { RADAR_CENTER, RADAR_IMAGE, RADAR_SWEEP_RADIUS, TIMELINE_ORIGIN } from "../data/timeline";

const beamCone =
  "conic-gradient(from 0deg, rgba(56,176,0,0) 0deg, rgba(56,176,0,0.015) 15deg, rgba(56,176,0,0.06) 29deg, rgba(81,255,0,0.17) 37.5deg, rgba(81,255,0,0.58) 41.2deg, rgba(198,255,170,0.92) 41.9deg, rgba(81,255,0,0) 42.4deg, rgba(56,176,0,0) 360deg)";

const beamMask =
  "conic-gradient(from 0deg, rgba(0,0,0,0) 0deg, rgba(0,0,0,0.04) 18deg, rgba(0,0,0,0.22) 32deg, rgba(0,0,0,0.62) 39deg, rgba(0,0,0,1) 41.6deg, rgba(0,0,0,0) 42.4deg, rgba(0,0,0,0) 360deg)";

const radiusFade =
  "radial-gradient(closest-side, rgba(0,0,0,0.35) 0%, rgba(0,0,0,1) 30%, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)";

const particles = [
  { delay: "0s", duration: "1.9s", tilt: 3, size: 3 },
  { delay: "0.7s", duration: "2.4s", tilt: 14, size: 2 },
  { delay: "1.3s", duration: "2.1s", tilt: 26, size: 2 },
];

type RadarSweepProps = {
  sweepRef: RefObject<HTMLDivElement | null>;
  counterRef: RefObject<HTMLDivElement | null>;
  beam: number;
};

export function RadarSweep({ sweepRef, counterRef, beam }: RadarSweepProps) {
  const size = RADAR_SWEEP_RADIUS * 2;
  const left = RADAR_CENTER.x - RADAR_SWEEP_RADIUS;
  const top = RADAR_CENTER.y - RADAR_SWEEP_RADIUS;

  return (
    <div
      className="pointer-events-none absolute"
      style={{ left, top, width: size, height: size }}
    >
      <div ref={sweepRef} className="absolute inset-0 origin-center will-change-transform">
        <div
          className="absolute inset-0 rounded-full"
          style={{ backgroundImage: beamCone, maskImage: radiusFade, WebkitMaskImage: radiusFade }}
        />

        <div
          className="absolute inset-0 overflow-hidden rounded-full"
          style={{ maskImage: beamMask, WebkitMaskImage: beamMask }}
        >
          <div ref={counterRef} className="absolute inset-0 origin-center will-change-transform">
            <img loading="lazy" decoding="async"
              src="/images/timeline/timeline-radar.svg"
              alt=""
              className="absolute max-w-none brightness-[2.1] saturate-150"
              style={{
                left: TIMELINE_ORIGIN - left,
                top: -top,
                width: RADAR_IMAGE.width,
                height: RADAR_IMAGE.height,
              }}
            />
          </div>
        </div>

        <div
          className="absolute inset-0 origin-center"
          style={{ transform: `rotate(${beam}deg)` }}
        >
          <div className="absolute top-0 left-1/2 h-1/2 w-px -translate-x-1/2 bg-linear-[180deg,rgba(198,255,170,0.55),rgba(81,255,0,0.05)]" />
          {particles.map((particle) => (
            <div
              key={particle.delay}
              className="absolute top-0 left-1/2 h-1/2 w-px origin-bottom -translate-x-1/2"
              style={{ transform: `translateX(-50%) rotate(-${particle.tilt}deg)` }}
            >
              <span
                className="absolute left-1/2 rounded-full bg-signal-bright shadow-[0_0_10px_#51ff00]"
                style={{
                  width: particle.size,
                  height: particle.size,
                  animation: `radar-pulse ${particle.duration} linear ${particle.delay} infinite`,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
