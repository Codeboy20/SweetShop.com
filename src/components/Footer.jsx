import { navItems, shopInfo } from '../data';

export default function Footer({ onNavigate }) {
  return (
    <footer className="relative mt-20 overflow-hidden bg-[var(--color-maroon)] px-4 pb-10 pt-16 text-[var(--color-cream)]">
      <div className="absolute inset-x-0 top-0 h-16 translate-y-[-1px]">
        <svg viewBox="0 0 1440 160" className="h-full w-full fill-[var(--color-cream)]" preserveAspectRatio="none">
          <path d="M0,96L60,90.7C120,85,240,75,360,80C480,85,600,107,720,112C840,117,960,107,1080,90.7C1200,75,1320,53,1380,42.7L1440,32V0H1380C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0H0Z" />
        </svg>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <p className="text-3xl font-bold">{shopInfo.name}</p>
          <p className="mt-3 max-w-md text-sm leading-7 text-[rgba(255,244,214,0.82)]">
            Vadodara ki fresh mithaas, festival packs aur dukaan wali warmth, ab online bhi bilkul apne style mein.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--color-saffron)]">Quick Links</p>
          <div className="mt-4 flex flex-col gap-3">
            {navItems.map((item) => (
              <button
                key={item.href}
                type="button"
                onClick={() => onNavigate(item.href)}
                className="text-left text-sm text-[rgba(255,244,214,0.88)] transition hover:text-white"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--color-saffron)]">Shop Details</p>
          <div className="mt-4 space-y-3 text-sm leading-7 text-[rgba(255,244,214,0.88)]">
            <p>{shopInfo.address}</p>
            <p>{shopInfo.phone}</p>
            <p>{shopInfo.timings}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
