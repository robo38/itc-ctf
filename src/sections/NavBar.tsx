import { brand, navLinks, sectionIds } from "../data/content";
import { useScrollSpy } from "../hooks/useScrollSpy";
import { useToggle } from "../hooks/useToggle";

export function NavBar() {
  const active = useScrollSpy(sectionIds);
  const menu = useToggle();

  return (
    <header className="fixed top-0 z-40 w-full border-b border-bone/10 bg-[rgba(226,212,183,0.03)] backdrop-blur-[37.25px]">
      <div className="flex items-center justify-between gap-4 px-5 py-2 3xl:px-10 3xl:py-1">
        <a href="#top" className="shrink-0">
          <img decoding="async"
            src={brand.logo}
            alt="Flags CTF"
            className="h-[30px] w-auto xl:h-[41px] 3xl:h-[52px] 4xl:h-[62px]"
          />
        </a>

        <nav className="hidden items-center xl:flex">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-current={active === link.id ? "true" : undefined}
              className={`flex h-[57px] items-center justify-center border border-dashed px-[18px] font-terminal text-[20px] whitespace-nowrap capitalize transition-colors duration-300 3xl:h-[68px] 3xl:px-6 3xl:text-[24px] 4xl:h-[80px] 4xl:px-8 4xl:text-[28px] ${
                active === link.id
                  ? "border-bone text-bone"
                  : "border-transparent text-bone/70 hover:text-bone"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#allies" className="hidden shrink-0 xl:block">
          <img decoding="async"
            src={brand.mark}
            alt="ITC Club"
            className="h-[46px] w-auto mix-blend-lighten 3xl:h-[56px] 4xl:h-[66px]"
          />
        </a>

        <button
          type="button"
          onClick={menu.toggle}
          aria-label="Toggle navigation"
          aria-expanded={menu.open}
          className="flex h-10 w-10 shrink-0 flex-col items-center justify-center gap-1.5 xl:hidden"
        >
          <span className="block h-[2px] w-5 bg-bone" />
          <span className="block h-[2px] w-5 bg-bone" />
          <span className="block h-[2px] w-5 bg-bone" />
        </button>
      </div>

      {menu.open && (
        <nav className="border-t border-bone/15 bg-void/95 backdrop-blur-md xl:hidden">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={menu.close}
              aria-current={active === link.id ? "true" : undefined}
              className={`block border-b border-bone/10 px-6 py-4 font-terminal text-[18px] capitalize ${
                active === link.id ? "text-bone" : "text-bone/65"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
