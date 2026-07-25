import { GlitchText } from "./GlitchText";

type SectionTitleProps = {
  text: string;
  tone?: "signal" | "blood" | "deep";
  underline?: boolean;
  align?: "center" | "left";
  className?: string;
};

const tones = {
  signal: "text-signal font-terminal uppercase",
  blood: "text-blood font-terminal uppercase",
  deep: "text-blood-deep font-dossier",
};

export function SectionTitle({
  text,
  tone = "signal",
  underline = false,
  align = "center",
  className = "",
}: SectionTitleProps) {
  return (
    <h2
      className={`text-[32px] leading-tight sm:text-[44px] lg:text-[64px] 3xl:text-[80px] 4xl:text-[94px] ${tones[tone]} ${
        align === "center" ? "text-center" : "text-left"
      } ${underline ? "underline decoration-[3px] underline-offset-8" : ""} ${className}`}
    >
      <GlitchText text={text} />
    </h2>
  );
}
