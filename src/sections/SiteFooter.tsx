import { brand, footer } from "../data/content";

export function SiteFooter() {
  return (
    <footer className="relative bg-void px-5 pb-16 sm:px-8">
      <div className="relative mx-auto max-w-[1334px] overflow-hidden rounded-[4px] border-2 border-signal bg-[#0a0d10] lg:border-[3px]">
        <img
          src="/images/footer/perspective-grid.svg"
          alt=""
          className="pointer-events-none absolute top-[36.2%] left-[109.7%] h-[146.7%] w-[111.6%] max-w-none -translate-x-1/2 -translate-y-1/2 rotate-[39.71deg]"
        />
        <img
          src="/images/footer/footer-glow.svg"
          alt=""
          className="pointer-events-none absolute -top-[35%] -left-[14%] w-[97%] max-w-none opacity-60"
        />

        <div className="relative flex flex-col gap-16 p-6 sm:p-10 lg:h-[513px] lg:justify-between lg:p-[72px]">
          <div className="flex max-w-[758px] flex-col gap-3">
            <div className="flex items-start justify-between gap-6">
              <img src={brand.logo} alt="Flags CTF" className="h-9 w-auto lg:h-[59px]" />
              <img
                src={brand.markLarge}
                alt="ITC Club"
                className="h-12 w-auto mix-blend-lighten lg:h-[76px]"
              />
            </div>
            <p className="font-terminal text-[15px] leading-relaxed text-signal lg:text-[24px]">
              {footer.about}
            </p>
          </div>

          <div className="flex flex-col gap-10 sm:flex-row sm:gap-24">
            <div className="flex flex-col gap-5">
              <p className="font-terminal text-[16px] text-signal uppercase lg:text-[24px]">
                {footer.followLabel}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                {footer.socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    aria-label={social.name}
                    className="transition hover:scale-110"
                  >
                    <img
                      src={social.icon}
                      alt=""
                      className="h-9 w-9 object-contain lg:h-[42px] lg:w-[42px]"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
