import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  currentPath: string;
  onOpenSearchSimulator?: () => void;
}

const NAV_LINKS = [
  { href: '/about', label: 'About' },
  { href: '/linkup', label: 'LINKUP' },
  { href: '/linky-ai', label: 'Linky AI' },
  { href: '/projects', label: 'Projects' },
  { href: '/blogs', label: 'Blogs' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentPath, onOpenSearchSimulator }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const tapTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tapCountRef = useRef(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleBrandTap = () => {
    tapCountRef.current += 1;
    if (tapCountRef.current === 1) {
      if (tapTimeoutRef.current) clearTimeout(tapTimeoutRef.current);
      tapTimeoutRef.current = setTimeout(() => {
        tapCountRef.current = 0;
      }, 380);
    } else if (tapCountRef.current >= 2) {
      if (tapTimeoutRef.current) clearTimeout(tapTimeoutRef.current);
      tapCountRef.current = 0;
      if (onOpenSearchSimulator) onOpenSearchSimulator();
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full px-4 sm:px-6 lg:px-10 pt-3 sm:pt-4 pointer-events-none">
      <div
        className={`mx-auto max-w-6xl rounded-2xl pointer-events-auto transition-all duration-200 ${
          scrolled ? 'liquid-glass-nav' : 'liquid-glass-subtle'
        }`}
      >
        <div className="flex items-center justify-between gap-8 px-4 sm:px-6 h-14 sm:h-16">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="/"
            onClick={handleBrandTap}
            onDoubleClick={onOpenSearchSimulator}
            className="font-display text-sm sm:text-base font-semibold tracking-tight text-white hover:text-sky-200 transition-colors whitespace-nowrap shrink-0"
          >
            Tanaka Gaadzikwa
          </a>

          {/* Zone 2: 5 Concise Single-Line Navigation Links */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((item) => {
              const isActive =
                currentPath === item.href ||
                (item.href !== '/' && currentPath.startsWith(`${item.href}/`));
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors py-1 border-b ${
                    isActive
                      ? 'text-sky-200 border-sky-300/80'
                      : 'text-slate-300 border-transparent hover:text-white hover:border-sky-300/40'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Drawer Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="/contact"
              className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl liquid-glass-button text-xs font-semibold whitespace-nowrap shrink-0"
            >
              <span>Connect</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl bg-sky-200/[0.08] hover:bg-sky-200/[0.16] border border-sky-200/20 text-slate-100 transition-colors cursor-pointer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Glass Drawer */}
      {mobileOpen && (
        <div className="md:hidden mx-auto max-w-6xl mt-2 rounded-2xl liquid-glass-nav p-3 pointer-events-auto">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            <a
              href="/"
              className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                currentPath === '/' ? 'bg-sky-300/15 text-sky-200' : 'text-slate-200 hover:bg-sky-200/10'
              }`}
            >
              Home
            </a>
            {NAV_LINKS.map((item) => {
              const isActive =
                currentPath === item.href ||
                (item.href !== '/' && currentPath.startsWith(`${item.href}/`));
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    isActive ? 'bg-sky-300/15 text-sky-200' : 'text-slate-200 hover:bg-sky-200/10'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="/now"
              className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                currentPath === '/now' ? 'bg-sky-300/15 text-sky-200' : 'text-slate-200 hover:bg-sky-200/10'
              }`}
            >
              Now
            </a>
            <div className="pt-2 mt-1 border-t border-sky-200/15">
              <a
                href="/contact"
                className="w-full py-3 px-4 rounded-xl liquid-glass-button text-sm flex items-center justify-center gap-2"
              >
                <span>Connect with Tanaka</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
