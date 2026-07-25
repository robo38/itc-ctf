import { DesignCanvas } from "../components/DesignCanvas";
import { GlitchText } from "../components/GlitchText";
import { LiveMap } from "../components/LiveMap";
import { Reveal } from "../components/Reveal";
import { LOCATION_CANVAS, location } from "../data/content";
import { useMediaQuery } from "../hooks/useMediaQuery";

const top = (y: number) => y - LOCATION_CANVAS.top;

function DesktopLocation() {
  return (
    <DesignCanvas width={LOCATION_CANVAS.width} height={LOCATION_CANVAS.height}>
      <img loading="lazy" decoding="async"
        src={location.paper}
        alt=""
        className="absolute max-w-none"
        style={{ left: 0, top: -24, width: 1495, height: 1162 }}
      />

      <img loading="lazy" decoding="async"
        src={location.marker}
        alt=""
        className="absolute max-w-none"
        style={{ left: -74, top: top(7846), width: 492.39, height: 492.39 }}
      />

      <LiveMap
        className="absolute rounded-[17px] shadow-[0_4px_20px_rgba(0,0,0,0.25)]"
        style={{ left: 115, top: top(8069), width: 500, height: 500 }}
      />

      <div
        className="absolute flex items-center justify-center"
        style={{ left: 519.98, top: top(7779.5), width: 574.53, height: 339.5 }}
      >
        <img loading="lazy" decoding="async"
          src={location.link}
          alt=""
          className="max-w-none"
          style={{ width: 562.32, height: 193.83, transform: "rotate(161.81deg)" }}
        />
      </div>

      <img loading="lazy" decoding="async"
        src={location.marker}
        alt=""
        className="absolute max-w-none"
        style={{ left: 308, top: top(8262), width: 492.39, height: 492.39 }}
      />

      <div
        className="absolute flex items-center justify-center"
        style={{ left: 848, top: top(7615), width: 555.92, height: 607.13 }}
      >
        <img loading="lazy" decoding="async"
          src={location.photos[0]}
          alt=""
          className="max-w-none object-cover shadow-[0_4px_24px_rgba(0,0,0,0.4)]"
          style={{ width: 396, height: 492, transform: "rotate(-22.84deg)" }}
        />
      </div>

      <img loading="lazy" decoding="async"
        src={location.photos[1]}
        alt=""
        className="absolute object-cover shadow-[0_4px_24px_rgba(0,0,0,0.4)]"
        style={{ left: 1003, top: top(7728), width: 353, height: 438 }}
      />

      <img loading="lazy" decoding="async"
        src={location.pin}
        alt=""
        className="absolute"
        style={{ left: 83, top: top(7659), width: 82, height: 113 }}
      />

      <h2
        className="absolute -translate-y-1/2 font-dossier text-[64px] whitespace-nowrap text-blood-deep capitalize"
        style={{ left: 599, top: top(7680) }}
      >
        <GlitchText text={location.title} />
      </h2>

      <div
        className="absolute flex flex-col gap-[49px]"
        style={{ left: 130, top: top(7790), width: 753 }}
      >
        <span className="w-fit border-2 border-dashed border-blood-deep p-2.5 font-dossier text-[32px] text-blood-deep capitalize">
          • {location.badge}
        </span>
        <p className="font-dossier text-[32px] leading-[1.125] text-blood-deep capitalize" style={{ width: 551 }}>
          {location.address}
        </p>
      </div>

      <p
        className="absolute -translate-y-1/2 font-dossier text-[32px] leading-[1.125] text-blood-deep capitalize"
        style={{ left: 669, top: top(8384), width: 726 }}
      >
        {location.body}
      </p>
    </DesignCanvas>
  );
}

function MobileLocation() {
  return (
    <div className="relative overflow-hidden">
      <img loading="lazy" decoding="async" src={location.paper} alt="" className="absolute inset-0 h-full w-full object-cover" />

      <div className="relative flex flex-col gap-8 px-5 py-14">
        <div className="flex items-center justify-center gap-3">
          <img loading="lazy" decoding="async" src={location.pin} alt="" className="h-11 w-auto shrink-0" />
          <h2 className="font-dossier text-[34px] text-blood-deep capitalize">
            <GlitchText text={location.title} />
          </h2>
        </div>

        <Reveal className="flex flex-col gap-5">
          <span className="w-fit border-2 border-dashed border-blood-deep px-3 py-2 font-dossier text-[15px] text-blood-deep capitalize">
            • {location.badge}
          </span>
          <p className="font-dossier text-[18px] text-blood-deep capitalize">{location.address}</p>
        </Reveal>

        <Reveal delay={100} className="relative flex justify-center py-6">
          <img loading="lazy" decoding="async"
            src={location.photos[0]}
            alt=""
            className="w-[58%] -rotate-[22.84deg] object-cover shadow-[0_4px_24px_rgba(0,0,0,0.4)]"
          />
          <img loading="lazy" decoding="async"
            src={location.photos[1]}
            alt=""
            className="absolute top-[12%] right-[4%] w-[52%] object-cover shadow-[0_4px_24px_rgba(0,0,0,0.4)]"
          />
        </Reveal>

        <Reveal delay={150} className="relative">
          <img loading="lazy" decoding="async"
            src={location.marker}
            alt=""
            className="pointer-events-none absolute -top-[18%] -left-[22%] w-[62%] max-w-none"
          />
          <LiveMap className="relative aspect-square w-full rounded-[14px]" zoom={15} />
        </Reveal>

        <Reveal delay={200}>
          <p className="font-dossier text-[16px] leading-[1.35] text-blood-deep capitalize">
            {location.body}
          </p>
        </Reveal>
      </div>
    </div>
  );
}

export function Location() {
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  return (
    <section id="location" className="scroll-mt-20 relative lg:scroll-mt-28 overflow-hidden bg-void">
      {isDesktop ? <DesktopLocation /> : <MobileLocation />}
    </section>
  );
}
