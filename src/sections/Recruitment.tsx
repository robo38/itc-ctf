import { PrimaryButton } from "../components/Buttons";
import { CroppedImage } from "../components/CroppedImage";
import { Reveal } from "../components/Reveal";
import { SectionTitle } from "../components/SectionTitle";
import { recruitment } from "../data/content";

export function Recruitment() {
  return (
    <section id="recruitment" className="scroll-mt-20 relative lg:scroll-mt-28 bg-void px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto flex max-w-[1213px] flex-col gap-12 lg:gap-16">
        <SectionTitle text={recruitment.title} tone="signal" />

        <Reveal>
          <div className="flex flex-col gap-10 border-2 border-signal-bright p-6 sm:p-10 lg:border-[3px] lg:p-12">
            <div className="grid gap-10 lg:grid-cols-[1fr_399px] lg:items-center">
              <div className="flex flex-col justify-between gap-8 font-terminal text-signal-bright capitalize lg:h-[438px]">
                <div className="flex flex-col gap-6 lg:gap-8">
                  <p className="text-[22px] lg:text-[36px]">{recruitment.headline}</p>
                  <div>
                    <p className="text-[16px] lg:text-[24px]">{recruitment.subline}</p>
                    <p className="text-[16px] lg:text-[24px]">{recruitment.subline2}</p>
                  </div>
                </div>
                <p className="text-[16px] leading-[1.4] lg:text-[24px]">{recruitment.body}</p>
              </div>

              <div className="relative h-[260px] overflow-hidden border-2 border-signal-bright sm:h-[360px] lg:h-[438px] lg:border-[3px]">
                <CroppedImage src={recruitment.photo} />
              </div>
            </div>

            <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between">
              <p className="font-terminal text-[14px] text-red-500/50 capitalize lg:text-[24px]">
                {recruitment.note}
              </p>
              <PrimaryButton
                label={recruitment.cta.label}
                href={recruitment.cta.href}
                className="max-w-[395px] sm:w-[395px]"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
