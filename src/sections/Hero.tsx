import { GhostButton, PrimaryButton } from "../components/Buttons";
import { GlitchText } from "../components/GlitchText";
import { Reveal } from "../components/Reveal";
import { hero } from "../data/content";
import { useMediaQuery } from "../hooks/useMediaQuery";

function Headline() {
  return (
    <>
      <h1 className="font-dossier text-[clamp(38px,4.82cqw,116px)] leading-[1.2] text-bone uppercase">
        <GlitchText text={hero.title[0]} />
        <br />
        <GlitchText text={hero.title[1]} />
      </h1>
      <p className="font-dossier text-[clamp(20px,2.14cqw,51px)] text-bone capitalize">
        {hero.operation}
      </p>
    </>
  );
}

function Story() {
  return (
    <div className="font-dossier text-[clamp(15px,1.61cqw,39px)] leading-[1.8] text-bone capitalize">
      {hero.lines.map((line) => (
        <p key={line}>{line}</p>
      ))}
      <p>
        {hero.closing}
        <span className="text-gold">{hero.closingAccent}</span>
      </p>
    </div>
  );
}

function Meta() {
  return (
    <div className="flex flex-col gap-[clamp(10px,0.8cqw,20px)]">
      {hero.meta.map((item) => (
        <div key={item.text} className="flex items-center gap-[clamp(8px,0.67cqw,16px)]">
          <img loading="lazy" decoding="async"
            src={item.icon}
            alt=""
            className="w-[clamp(26px,2.68cqw,64px)] shrink-0 drop-shadow-[0_0_6px_rgba(0,0,0,0.9)]"
          />
          <p className="font-ui text-[clamp(14px,1.61cqw,39px)] text-bone capitalize drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
            {item.text}
          </p>
        </div>
      ))}
    </div>
  );
}

function Badge() {
  return (
    <span className="inline-flex w-fit items-center border border-dashed border-red-600 bg-[rgba(230,23,7,0.12)] px-[0.5em] py-[0.34em] font-dossier text-[clamp(14px,1.61cqw,39px)] text-blood capitalize">
      • {hero.badge}
    </span>
  );
}

function DesktopHero() {
  return (
    <div className="@container relative mx-auto aspect-[1495/1007] w-full max-w-[min(2400px,180vh)] overflow-hidden">
      <img
        fetchPriority="high"
        decoding="async"
        src="/images/hero/hero-texture.webp"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />

      <Reveal className="absolute top-[14.2%] left-[11.3%] w-[41.5%]">
        <div className="flex flex-col gap-[3.2%]">
          <Badge />
          <div className="mt-[2%] flex w-[63%] flex-col gap-[clamp(12px,1.07cqw,26px)]">
            <Headline />
          </div>
          <div className="mt-[3%]">
            <Story />
          </div>
          <div className="mt-[5%] flex items-center gap-[5.2%]">
            <PrimaryButton label={hero.primaryCta.label} href={hero.primaryCta.href} />
            <GhostButton label={hero.secondaryCta.label} href={hero.secondaryCta.href} />
          </div>
        </div>
      </Reveal>

      <Reveal delay={280} className="absolute top-[71.1%] left-[55.9%] w-[32.7%]">
        <Meta />
      </Reveal>
    </div>
  );
}

function MobileHero() {
  return (
    <div className="relative overflow-hidden">
      <img
        fetchPriority="high"
        decoding="async"
        src="/images/hero/hero-texture.webp"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-linear-[180deg,rgba(7,9,13,0.45),rgba(7,9,13,0.82)]" />

      <div className="relative flex flex-col gap-7 px-5 py-16 sm:px-8">
        <Reveal className="flex">
          <Badge />
        </Reveal>
        <Reveal delay={100} className="flex flex-col gap-3">
          <Headline />
        </Reveal>
        <Reveal delay={180}>
          <Story />
        </Reveal>
        <Reveal delay={260} className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <PrimaryButton label={hero.primaryCta.label} href={hero.primaryCta.href} />
          <GhostButton label={hero.secondaryCta.label} href={hero.secondaryCta.href} />
        </Reveal>
        <Reveal delay={340}>
          <Meta />
        </Reveal>
      </div>
    </div>
  );
}

export function Hero() {
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  return (
    <section id="top" className="scanlines relative overflow-hidden bg-void">
      {isDesktop ? <DesktopHero /> : <MobileHero />}
    </section>
  );
}
