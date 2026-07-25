import { Reveal } from "../components/Reveal";
import { SectionTitle } from "../components/SectionTitle";
import { countdown } from "../data/content";
import { useCountdown } from "../hooks/useCountdown";

export function Countdown() {
  const parts = useCountdown(countdown.target);

  return (
    <section className="relative overflow-hidden bg-void px-5 py-20 sm:px-8 lg:py-28 3xl:py-36">
      <img loading="lazy" decoding="async"
        src="/images/countdown/countdown-glow.svg"
        alt=""
        className="pointer-events-none absolute top-1/2 left-1/2 w-[900px] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-60 3xl:w-[1150px] 4xl:w-[1360px]"
      />

      <div className="relative mx-auto flex max-w-[1000px] flex-col items-center gap-12 3xl:max-w-[1240px] 3xl:gap-16 4xl:max-w-[1440px]">
        <SectionTitle text={countdown.title} tone="signal" />

        <Reveal className="w-full">
          <div className="flex w-full flex-col items-center gap-8 rounded-[24px] bg-signal/12 p-6 shadow-[0_4px_113px_rgba(56,176,0,0.18)] backdrop-blur-[2px] sm:p-10 3xl:gap-10 3xl:rounded-[32px] 3xl:p-14">
            <p className="animate-flicker text-center font-digits text-[34px] whitespace-nowrap text-signal sm:text-[48px] lg:text-[64px] 3xl:text-[80px] 4xl:text-[94px]">
              {parts.days} : {parts.hours} : {parts.minutes} : {parts.seconds}
            </p>
            <div className="grid w-full grid-cols-4 gap-2 font-terminal text-[13px] text-signal sm:text-[20px] lg:text-[36px] 3xl:text-[44px] 4xl:text-[52px]">
              {countdown.units.map((unit) => (
                <span key={unit.key} className="text-center capitalize">
                  {unit.label}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
