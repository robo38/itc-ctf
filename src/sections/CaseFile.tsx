import { CroppedImage } from "../components/CroppedImage";
import { Reveal } from "../components/Reveal";
import { SectionTitle } from "../components/SectionTitle";
import { caseFile } from "../data/content";
import { useSelection } from "../hooks/useSelection";

function Radar({ className }: { className: string }) {
  return (
    <div className={`pointer-events-none absolute h-[495px] w-[499px] ${className}`}>
      <img loading="lazy" decoding="async" src="/images/case-file/case-radar-ring-1.svg" alt="" className="absolute inset-0 h-full w-full" />
      <img loading="lazy" decoding="async"
        src="/images/case-file/case-radar-ring-2.svg"
        alt=""
        className="absolute top-1/2 left-1/2 h-[344px] w-[346px] -translate-x-1/2 -translate-y-1/2"
      />
      <img loading="lazy" decoding="async"
        src="/images/case-file/case-radar-ring-3.svg"
        alt=""
        className="absolute top-1/2 left-1/2 h-[186px] w-[187px] -translate-x-1/2 -translate-y-1/2"
      />
      <img loading="lazy" decoding="async"
        src="/images/case-file/case-radar-sweep.svg"
        alt=""
        className="absolute top-1/2 left-1/2 h-[498px] w-[495px] origin-center -translate-x-1/2 -translate-y-1/2 animate-sweep"
      />
    </div>
  );
}

export function CaseFile() {
  const files = useSelection(caseFile.entries.length);
  const entry = caseFile.entries[files.index];
  const isFirst = files.index === 0;
  const isLast = files.index === caseFile.entries.length - 1;

  return (
    <section id="case-file" className="scroll-mt-20 relative lg:scroll-mt-28 overflow-hidden bg-void px-5 py-20 sm:px-8 lg:py-28 3xl:py-36">
      <img loading="lazy" decoding="async"
        src="/images/case-file/world-map.webp"
        alt=""
        className="pointer-events-none absolute top-1/2 left-1/2 h-[86%] max-h-none w-auto max-w-[96%] -translate-x-1/2 -translate-y-1/2 object-contain mix-blend-screen"
        style={{ filter: "contrast(1.9) brightness(2.8) saturate(1.7)" }}
      />

      <div className="relative mx-auto flex max-w-[1213px] flex-col gap-12 3xl:max-w-[1480px] 3xl:gap-16 4xl:max-w-[1760px]">
        <SectionTitle text={caseFile.title} tone="signal" />

        <Reveal>
          <div className="relative overflow-hidden rounded-[4px] border-2 border-signal bg-void/50 backdrop-blur-[2px]">
            <Radar className="-top-[130px] -left-[159px] opacity-40" />
            <Radar className="-top-[130px] -right-[159px] opacity-40" />

            <div className="relative flex flex-wrap border-b border-signal">
              {caseFile.entries.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => files.select(index)}
                  className={`flex-1 border border-signal px-2 py-2.5 font-terminal text-[11px] whitespace-nowrap text-signal uppercase transition sm:text-[14px] lg:text-[20px] 3xl:py-3.5 3xl:text-[25px] 4xl:py-4 4xl:text-[30px] ${
                    index === files.index ? "bg-signal/25" : "hover:bg-signal/10"
                  }`}
                >
                  {item.id}
                </button>
              ))}
            </div>

            <div className="relative grid gap-8 p-6 sm:p-10 lg:grid-cols-[1fr_504px] lg:gap-10 3xl:grid-cols-[1fr_620px] 3xl:gap-12 3xl:p-14 4xl:grid-cols-[1fr_740px] 4xl:gap-16 4xl:p-16">
              <div key={entry.id} className="flex flex-col justify-between gap-8">
                <div className="flex flex-col gap-6 lg:gap-10 3xl:gap-12">
                  <span className="inline-flex w-fit items-center rounded-[4px] border border-dashed border-signal bg-signal/8 px-4 py-3 font-terminal text-[22px] text-signal uppercase lg:text-[36px] 3xl:px-5 3xl:py-4 3xl:text-[44px] 4xl:text-[52px]">
                    • {entry.year}
                  </span>
                  <p className="font-terminal text-[20px] text-signal uppercase lg:text-[32px] 3xl:text-[40px] 4xl:text-[46px]">
                    {entry.headline}
                  </p>
                </div>
                <p className="font-terminal text-[16px] text-bone capitalize lg:text-[28px] 3xl:text-[34px] 4xl:text-[40px]">
                  {entry.body}
                </p>
              </div>

              <div className="relative h-[280px] overflow-hidden border-2 border-signal sm:h-[420px] lg:h-[558px] 3xl:h-[686px] 4xl:h-[818px]">
                <CroppedImage src={entry.image} />
              </div>
            </div>
          </div>
        </Reveal>

        <div className={`flex gap-4 ${isFirst ? "justify-center" : "justify-between"}`}>
          {!isFirst && (
            <button
              type="button"
              onClick={files.previous}
              className="w-full max-w-[294px] rounded-[4px] border border-signal bg-signal/12 p-2.5 font-terminal text-[18px] text-signal uppercase shadow-[0_4px_4px_rgba(56,176,0,0.12)] transition hover:bg-signal/25 lg:text-[24px] 3xl:max-w-[368px] 3xl:p-3.5 3xl:text-[30px] 4xl:max-w-[440px] 4xl:p-4 4xl:text-[36px]"
            >
              {caseFile.returnLabel}
            </button>
          )}

          {isLast ? (
            <a
              href="#recruitment"
              className="flex w-full max-w-[294px] items-center justify-center rounded-[4px] bg-linear-[99deg,#e61707_18%,#620101_98%] p-2.5 font-terminal text-[18px] text-bone uppercase transition hover:brightness-125 lg:text-[24px] 3xl:max-w-[368px] 3xl:p-3.5 3xl:text-[30px] 4xl:max-w-[440px] 4xl:p-4 4xl:text-[36px]"
            >
              {caseFile.finalLabel}
            </a>
          ) : (
            <button
              type="button"
              onClick={files.next}
              className="w-full max-w-[294px] rounded-[4px] border border-signal bg-signal/12 p-2.5 font-terminal text-[18px] text-signal uppercase shadow-[0_4px_4px_rgba(56,176,0,0.12)] transition hover:bg-signal/25 lg:text-[24px] 3xl:max-w-[368px] 3xl:p-3.5 3xl:text-[30px] 4xl:max-w-[440px] 4xl:p-4 4xl:text-[36px]"
            >
              {caseFile.continueLabel}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
