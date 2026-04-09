import { useState } from 'react';
import { navItems, shopInfo } from '../data';

export default function Navbar({ currentPath, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavigate = (href) => {
    onNavigate(href);
    setMenuOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[rgba(141,43,43,0.08)] bg-[rgba(255,247,229,0.94)] backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <button
          type="button"
          onClick={() => handleNavigate('/')}
          className="flex items-center gap-3 text-left"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-saffron)] text-lg font-extrabold text-[var(--color-maroon)]">
            म
          </div>
          <div>
            <p className="text-lg font-semibold text-[var(--color-maroon)]">{shopInfo.name}</p>
            <p className="text-xs text-[var(--color-muted)]">Vadodara ka trusted mithaiwala</p>
          </div>
        </button>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <button
              key={item.href}
              type="button"
              onClick={() => handleNavigate(item.href)}
              className={`nav-link ${currentPath === item.href ? 'nav-link-active' : ''}`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden md:block">
          <a href={`https://wa.me/${shopInfo.whatsapp}`} className="cta-button nav-order-button">
            Order Now
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((value) => !value)}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-blush)] text-[var(--color-maroon)] md:hidden"
          aria-label="Toggle menu"
        >
          <span className="text-xl">{menuOpen ? 'x' : '+'}</span>
        </button>
      </div>

      {menuOpen ? (
        <div className="border-t border-[rgba(141,43,43,0.08)] bg-[var(--color-cream)] px-4 pb-4 pt-3 md:hidden">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <button
                key={item.href}
                type="button"
                onClick={() => handleNavigate(item.href)}
                className={`nav-link text-left ${currentPath === item.href ? 'nav-link-active' : ''}`}
              >
                {item.label}
              </button>
            ))}
            <a href={`https://wa.me/${shopInfo.whatsapp}`} className="cta-button text-center">
              Order Now
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
