type ButtonProps = {
  label: string;
  href: string;
  className?: string;
};

export function PrimaryButton({ label, href, className = "" }: ButtonProps) {
  return (
    <a
      href={href}
      className={`group flex w-full max-w-[clamp(294px,12.25em,478px)] items-center justify-center gap-[max(10px,0.42em)] rounded-[4px] bg-linear-[99deg,#e61707_18%,#620101_98%] p-[max(10px,0.42em)] font-code text-[clamp(14px,1.61cqw,39px)] font-medium tracking-wide text-bone uppercase drop-shadow-[0_4px_6px_rgba(230,23,7,0.24)] transition hover:brightness-125 ${className}`}
    >
      {label}
      <img loading="lazy" decoding="async"
        src="/images/ui/icon-arrow.svg"
        alt=""
        className="h-[max(24px,1em)] w-auto shrink-0 rotate-180 transition-transform group-hover:translate-x-1"
      />
    </a>
  );
}

export function GhostButton({ label, href, className = "" }: ButtonProps) {
  return (
    <a
      href={href}
      className={`flex w-full max-w-[clamp(294px,12.25em,478px)] items-center justify-center rounded-[4px] border border-signal bg-signal/12 p-[max(10px,0.42em)] font-code text-[clamp(14px,1.61cqw,39px)] text-signal uppercase shadow-[0_4px_17px_rgba(56,176,0,0.24)] backdrop-blur-[5px] transition hover:bg-signal/25 ${className}`}
    >
      {label}
    </a>
  );
}
