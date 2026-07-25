import { GlitchText } from "../components/GlitchText";
import { Reveal } from "../components/Reveal";
import { briefing } from "../data/content";
import { useSelection } from "../hooks/useSelection";

export function MissionBriefing() {
  const steps = useSelection(briefing.entries.length);
  const entry = briefing.entries[steps.index];

  return (
    <section id="mission-brief" className="scroll-mt-20 relative lg:scroll-mt-28 overflow-hidden bg-void px-5 py-20 sm:px-8 lg:py-28 3xl:py-36">
      <div className="@container relative mx-auto flex w-full max-w-[1213px] flex-col items-center 3xl:max-w-[1480px] 4xl:max-w-[1720px]">
        <h2 className="relative z-10 text-center font-terminal text-[32px] text-blood-bright uppercase underline decoration-[3px] underline-offset-[10px] sm:text-[44px] lg:text-[5.28cqw]">
          <GlitchText text={briefing.title} />
        </h2>

        <div className="relative mt-2 h-0 w-full">
          <img loading="lazy" decoding="async"
            src={briefing.spotlight}
            alt=""
            className="pointer-events-none absolute top-0 left-1/2 w-[100.3%] max-w-none -translate-x-1/2"
          />
        </div>

        <Reveal className="relative mt-10 w-full lg:mt-[15%]">
          <div className="flex flex-col">
            <div className="relative z-10 mt-[1.6%] -mb-[3.1%] flex w-full">
              {briefing.entries.map((item, index) => (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => steps.select(index)}
                  className="group relative aspect-[135/59] min-w-0 flex-1"
                >
                  <img loading="lazy" decoding="async"
                    src={index === steps.index ? "/images/briefing/tab-active.webp" : "/images/briefing/tab-idle.webp"}
                    alt=""
                    className={`absolute inset-0 h-full w-full object-fill transition ${
                      index === steps.index ? "" : "opacity-85 group-hover:opacity-100"
                    }`}
                  />
                  <span
                    className={`relative font-dossier text-[clamp(12px,2.97cqw,52px)] uppercase ${
                      index === steps.index ? "text-blood-deep" : "text-blood-dark"
                    }`}
                  >
                    {item.step}
                  </span>
                </button>
              ))}
            </div>

            <div className="relative lg:aspect-[1213/712]">
              <img loading="lazy" decoding="async"
                src="/images/briefing/briefing-paper.webp"
                alt=""
                className="absolute inset-0 h-full w-full object-fill"
              />

              <div
                key={entry.step}
                className="relative flex flex-col gap-8 px-[8%] py-[10%] lg:absolute lg:inset-0 lg:block lg:p-0"
              >
                <div className="flex flex-col gap-5 lg:absolute lg:top-[26.4%] lg:left-[7.8%] lg:w-[51.2%] lg:gap-[2.97cqw]">
                  <h3 className="font-dossier text-[24px] text-blood-deep uppercase lg:text-[3.96cqw]">
                    {entry.heading}
                  </h3>
                  <div className="flex flex-col gap-1 font-dossier text-[15px] leading-[1.25] text-blood-deep capitalize lg:gap-[0.33cqw] lg:text-[2.31cqw]">
                    {entry.body.split("\n").map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>

                <div className="flex justify-center lg:absolute lg:top-[15.25%] lg:left-[65.3%] lg:block lg:w-[34.4%]">
                  <div className="w-full max-w-[260px] rotate-[8.27deg] rounded-[16px] bg-linear-[100deg,#d9d9d9,#a6a6a6_50%,#8d8d8d_75%,#737373] p-4 shadow-[0_10px_30px_rgba(0,0,0,0.4)] lg:max-w-none lg:p-[6%]">
                    <img loading="lazy" decoding="async" src={entry.photo} alt="" className="w-full rounded-[4px]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
