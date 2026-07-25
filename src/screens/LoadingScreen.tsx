import { GlitchText } from "../components/GlitchText";

type LoadingScreenProps = {
  message: string;
  progress: number;
  leaving: boolean;
};

export function LoadingScreen({ message, progress, leaving }: LoadingScreenProps) {
  return (
    <div
      className={`fixed inset-0 z-50 overflow-hidden bg-ink transition-opacity duration-500 ${
        leaving ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <img decoding="async"
        src="/images/loading/loading-grid.svg"
        alt=""
        className="pointer-events-none absolute top-[-20.2%] left-[-4.16%] h-[126%] w-[108.32%] max-w-none"
      />

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-8 px-6">
        <div
          key={message}
          className="animate-flicker rounded-[4px] border-2 border-red-600 bg-[rgba(230,23,7,0.05)] px-6 py-3 shadow-[0_4px_37px_#8f0000] backdrop-blur-[22px] sm:px-10 sm:py-5"
        >
          <p className="font-terminal text-[18px] whitespace-nowrap text-red-600 sm:text-[28px] lg:text-[48px]">
            <GlitchText text={message} />
          </p>
        </div>

        <div className="h-[3px] w-full max-w-[420px] overflow-hidden bg-red-600/20">
          <div
            className="h-full bg-red-600 shadow-[0_0_12px_#e61707] transition-[width] duration-500 ease-out"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
