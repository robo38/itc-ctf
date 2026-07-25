import { SectionTitle } from "../components/SectionTitle";
import { allies } from "../data/content";

const tones = {
  signal: "border-signal text-signal",
  red: "border-red-600 text-red-600",
  gold: "border-[#ffc300] text-[#ffc300]",
  sand: "border-[#d7b28c] text-[#d7b28c]",
  silver: "border-[#BFC5CC] text-[#BFC5CC]",
};

function AllyCard({ name, tone, logo }: (typeof allies.organizations)[number]) {
  return (
    <li className="flex w-[220px] shrink-0 flex-col items-center gap-6 sm:w-[288px]">
      <span
        className={`border-[3px] px-5 py-2 font-dossier text-[14px] whitespace-nowrap uppercase sm:text-[20px] ${
          tones[tone as keyof typeof tones]
        }`}
      >
        {name}
      </span>
      <div className="relative h-[266px] w-full sm:h-[349px]">
        <img decoding="async" src={allies.card} alt="" className="absolute inset-0 h-full w-full object-fill" />
        <img decoding="async"
          src={logo}
          alt={name}
          className="absolute top-1/2 left-1/2 max-h-[45%] max-w-[62%] -translate-x-1/2 -translate-y-1/2 object-contain"
        />
      </div>
    </li>
  );
}

export function Allies() {
  const track = [...allies.organizations, ...allies.organizations];

  return (
    <section id="allies" className="scroll-mt-20 relative lg:scroll-mt-28 overflow-hidden bg-black py-20 lg:py-28">
      <div className="mb-14 px-5 sm:px-8">
        <SectionTitle text={allies.title} tone="deep" />
      </div>

      <div className="group relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-linear-[90deg,#000,transparent] sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-linear-[270deg,#000,transparent] sm:w-32" />

        <ul className="flex w-max animate-marquee items-end gap-8 group-hover:[animation-play-state:paused] sm:gap-12">
          {track.map((organization, index) => (
            <AllyCard key={`${organization.name}-${index}`} {...organization} />
          ))}
        </ul>
      </div>
    </section>
  );
}
