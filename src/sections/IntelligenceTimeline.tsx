import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { DesignCanvas } from "../components/DesignCanvas";
import { GlitchText } from "../components/GlitchText";
import { RadarSweep } from "../components/RadarSweep";
import { Reveal } from "../components/Reveal";
import {
  RADAR_BEAM_DEGREES,
  RADAR_CENTER,
  RADAR_IMAGE,
  RADAR_NODE_SIZE,
  RADAR_PERIOD_MS,
  TIMELINE_HEIGHT,
  TIMELINE_ORIGIN,
  TIMELINE_WIDTH,
  timelineDays,
  timelineTitle,
} from "../data/timeline";
import type { TimelineDay, TimelineEntry } from "../data/timeline";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { useRadarSweep } from "../hooks/useRadarSweep";
import { useSelection } from "../hooks/useSelection";

function markerAngle(entry: TimelineEntry) {
  const x = TIMELINE_ORIGIN + entry.nodeX + entry.iconDx + RADAR_NODE_SIZE.width / 2;
  const y = entry.nodeY + RADAR_NODE_SIZE.height / 2;
  const degrees = (Math.atan2(x - RADAR_CENTER.x, RADAR_CENTER.y - y) * 180) / Math.PI;
  return (degrees + 360) % 360;
}

function RadarBoard({ day }: { day: TimelineDay }) {
  const angles = useMemo(() => day.entries.map(markerAngle), [day]);
  const { sweepRef, counterRef, lit } = useRadarSweep(angles, RADAR_BEAM_DEGREES, RADAR_PERIOD_MS);

  return (
    <DesignCanvas width={TIMELINE_WIDTH} height={TIMELINE_HEIGHT}>
      <img loading="lazy" decoding="async"
        src="/images/timeline/timeline-radar.svg"
        alt=""
        className="absolute max-w-none"
        style={{
          left: TIMELINE_ORIGIN,
          top: 0,
          width: RADAR_IMAGE.width,
          height: RADAR_IMAGE.height,
        }}
      />

      <RadarSweep sweepRef={sweepRef} counterRef={counterRef} beam={RADAR_BEAM_DEGREES} />

      <div
        className="pointer-events-none absolute rounded-full"
        style={{
          left: RADAR_CENTER.x - RADAR_IMAGE.width / 2,
          top: RADAR_CENTER.y - RADAR_IMAGE.height / 2,
          width: RADAR_IMAGE.width,
          height: RADAR_IMAGE.height,
          backgroundImage:
            "repeating-linear-gradient(180deg, rgba(81,255,0,0.05) 0px, rgba(81,255,0,0.05) 1px, transparent 1px, transparent 4px)",
          animation: "radar-noise 2.7s steps(3, end) infinite",
        }}
      />

      <img loading="lazy" decoding="async"
        src="/images/timeline/timeline-edge.svg"
        alt=""
        className="absolute max-w-none"
        style={{ left: 0, top: 9.76, width: 1413, height: 100 }}
      />
      <img loading="lazy" decoding="async"
        src="/images/timeline/timeline-edge.svg"
        alt=""
        className="absolute max-w-none -scale-y-100"
        style={{ left: 1, top: 1304.76, width: 1413, height: 100 }}
      />

      {day.entries.map((entry, index) => {
        const active = lit[index] ?? false;
        const green = entry.tone === "green";

        return (
          <div key={`${day.id}-${entry.time}`}>
            <div
              className="absolute"
              style={{
                left: TIMELINE_ORIGIN + entry.nodeX + entry.iconDx,
                top: entry.nodeY,
                width: RADAR_NODE_SIZE.width,
                height: RADAR_NODE_SIZE.height,
              }}
            >
              <img loading="lazy" decoding="async"
                src="/images/timeline/timeline-node-red.svg"
                alt=""
                className="absolute inset-0 h-full w-full transition-opacity ease-out"
                style={{
                  opacity: green || active ? 0 : 1,
                  transitionDuration: active ? "90ms" : "560ms",
                }}
              />
              <img loading="lazy" decoding="async"
                src="/images/timeline/timeline-node-green.svg"
                alt=""
                className="absolute inset-0 h-full w-full transition-all ease-out"
                style={{
                  opacity: green || active ? 1 : 0,
                  filter: active
                    ? "drop-shadow(0 0 14px rgba(81,255,0,0.95)) drop-shadow(0 0 34px rgba(81,255,0,0.5))"
                    : "drop-shadow(0 0 0 rgba(81,255,0,0))",
                  transitionDuration: active ? "90ms" : "560ms",
                }}
              />
              {active && (
                <span
                  className="absolute inset-0 rounded-full border border-signal-bright"
                  style={{ animation: "radar-ping 900ms ease-out forwards" }}
                />
              )}
            </div>

            <p
              className="absolute font-terminal text-[32px] whitespace-nowrap transition-all ease-out"
              style={{
                left: TIMELINE_ORIGIN + entry.nodeX,
                top: entry.nodeY + entry.timeDy,
                color: green || active ? "var(--color-signal-bright)" : "var(--color-blood)",
                textShadow: active ? "0 0 16px rgba(81,255,0,0.65)" : "none",
                transitionDuration: active ? "90ms" : "560ms",
              }}
            >
              {entry.time}
            </p>

            <div
              className="absolute flex items-center rounded-[4px] border-2 border-dashed px-4 py-2.5 backdrop-blur-[40px] transition-all ease-out"
              style={{
                left: TIMELINE_ORIGIN + entry.boxX,
                top: entry.boxY,
                borderColor:
                  green || active ? "var(--color-signal-bright)" : "var(--color-blood)",
                color: green || active ? "var(--color-signal-bright)" : "var(--color-blood)",
                backgroundColor:
                  green || active ? "rgba(81,255,0,0.07)" : "rgba(230,23,7,0.05)",
                boxShadow: active ? "0 0 26px rgba(81,255,0,0.28)" : "none",
                transitionDuration: active ? "90ms" : "560ms",
              }}
            >
              <span className="font-terminal text-[32px] whitespace-nowrap">• {entry.text}</span>
            </div>
          </div>
        );
      })}
    </DesignCanvas>
  );
}

function StackedTimeline({ day }: { day: TimelineDay }) {
  return (
    <ol className="relative flex flex-col gap-6 border-l-2 border-dashed border-signal/50 pl-6">
      {day.entries.map((entry, index) => (
        <Reveal key={`${day.id}-${entry.time}`} delay={index * 60}>
          <li className="relative flex flex-col gap-2">
            <span
              className={`absolute top-2 -left-[31px] h-3 w-3 rounded-full ${
                entry.tone === "green" ? "bg-signal-bright" : "bg-blood"
              }`}
            />
            <p
              className={`font-terminal text-[18px] ${
                entry.tone === "green" ? "text-signal-bright" : "text-blood"
              }`}
            >
              {entry.time}
            </p>
            <p
              className={`w-fit rounded-[4px] border border-dashed px-3 py-2 font-terminal text-[15px] ${
                entry.tone === "green"
                  ? "border-signal-bright bg-signal/5 text-signal-bright"
                  : "border-blood bg-[rgba(230,23,7,0.05)] text-blood"
              }`}
            >
              {entry.text}
            </p>
          </li>
        </Reveal>
      ))}
    </ol>
  );
}

/**
 * Horizontal day picker that keeps the selected day locked to the centre of the
 * rail, sliding the others out to either side. Days stay in chronological order
 * so the strip still reads left-to-right as a timeline.
 */
function DayRail({ index, onSelect }: { index: number; onSelect: (i: number) => void }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [shift, setShift] = useState(0);

  useLayoutEffect(() => {
    const recentre = () => {
      const viewport = viewportRef.current;
      const active = buttonRefs.current[index];
      if (!viewport || !active) return;
      // offsetLeft is measured against the track, so it ignores the transform
      // we are about to apply and never feeds back into itself.
      setShift(viewport.clientWidth / 2 - (active.offsetLeft + active.offsetWidth / 2));
    };

    recentre();
    window.addEventListener("resize", recentre);
    // Web fonts land after first paint and change the button widths.
    document.fonts?.ready.then(recentre);
    return () => window.removeEventListener("resize", recentre);
  }, [index]);

  return (
    <div
      ref={viewportRef}
      className="w-full overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
    >
      <div
        className="relative flex w-max items-center gap-4 py-2 transition-transform duration-500 ease-out sm:gap-8 lg:gap-14"
        style={{ transform: `translateX(${shift}px)` }}
      >
        {timelineDays.map((item, i) => {
          const active = i === index;
          return (
            <button
              key={item.id}
              ref={(el) => {
                buttonRefs.current[i] = el;
              }}
              type="button"
              onClick={() => onSelect(i)}
              aria-current={active}
              className={`flex shrink-0 flex-col items-center gap-1 rounded-[4px] border px-5 py-3 font-terminal whitespace-nowrap uppercase transition-all duration-500 ease-out lg:px-8 lg:py-4 ${
                active
                  ? "scale-100 border-signal bg-signal/12 text-signal opacity-100 shadow-[0_4px_28px_rgba(56,176,0,0.28)]"
                  : "scale-90 border-signal/40 bg-signal/5 text-signal/70 opacity-70 hover:opacity-100"
              }`}
            >
              <span
                className={
                  active
                    ? "text-[18px] sm:text-[28px] lg:text-[48px]"
                    : "text-[15px] sm:text-[22px] lg:text-[36px]"
                }
              >
                {item.label}
              </span>
              <span
                className={`tracking-[0.3em] ${
                  active
                    ? "text-[13px] sm:text-[18px] lg:text-[28px]"
                    : "text-[11px] sm:text-[15px] lg:text-[22px]"
                }`}
              >
                {item.marker}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function IntelligenceTimeline() {
  const days = useSelection(timelineDays.length);
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const day = timelineDays[days.index];

  return (
    <section id="timeline" className="scroll-mt-20 relative lg:scroll-mt-28 bg-void px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto flex max-w-[1414px] flex-col items-center gap-12 lg:gap-[72px]">
        <div className="border-2 border-dashed border-signal-bright p-4 lg:p-6">
          <h2 className="font-terminal text-[24px] text-signal-bright uppercase sm:text-[40px] lg:text-[64px]">
            <GlitchText text={timelineTitle} />
          </h2>
        </div>

        <DayRail index={days.index} onSelect={days.select} />

        <div className="w-full">
          {isDesktop ? <RadarBoard day={day} /> : <StackedTimeline day={day} />}
        </div>
      </div>
    </section>
  );
}
