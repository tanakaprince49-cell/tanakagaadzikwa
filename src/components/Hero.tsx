import React, { useState, useRef, useEffect } from 'react';
import { ChevronsDown, X, ArrowRight, ArrowUpRight } from 'lucide-react';

interface HeroProps {
  onScrollDown: () => void;
  onNavigate: (sectionId: string) => void;
  onOpenSearchSimulator?: () => void;
  onNavigateToBlogs?: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onScrollDown,
  onNavigate,
  onOpenSearchSimulator,
  onNavigateToBlogs,
}) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const portraitUrl = 'https://i.ibb.co/pvvN63sV/20260526-181511.webp';

  // Secret Double-Tap Detector for Tanaka Gaadzikwa
  const tapTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tapCountRef = useRef<number>(0);

  const handleSecretTrigger = () => {
    if (onOpenSearchSimulator) {
      onOpenSearchSimulator();
    }
  };

  const handleTap = () => {
    tapCountRef.current += 1;
    if (tapCountRef.current === 1) {
      if (tapTimeoutRef.current) clearTimeout(tapTimeoutRef.current);
      tapTimeoutRef.current = setTimeout(() => {
        tapCountRef.current = 0;
      }, 400);
    } else if (tapCountRef.current >= 2) {
      if (tapTimeoutRef.current) clearTimeout(tapTimeoutRef.current);
      tapCountRef.current = 0;
      handleSecretTrigger();
    }
  };

  // Close menu on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };
    if (isMenuOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const handleSelectSection = (sectionId: string) => {
    setIsMenuOpen(false);
    if (sectionId === 'blogs') {
      if (onNavigateToBlogs) onNavigateToBlogs();
      else onNavigate('writing');
    } else {
      onNavigate(sectionId);
    }
  };

  const menuItems = [
    { id: 'about', label: 'About', number: '01', desc: 'Entrepreneur, profile, and background' },
    { id: 'journey', label: 'The Journey', number: '02', desc: 'Building from curiosity in Harare, Zimbabwe' },
    { id: 'companies', label: 'Ventures & LINKUP', number: '03', desc: 'AI-powered networking for founders and builders' },
    { id: 'ai-tech', label: 'AI & Technology', number: '04', desc: 'Agents, matchmaking, and emerging markets' },
    { id: 'philosophy', label: 'Philosophy & Recognition', number: '05', desc: 'Startup Cupid, The Minister of AI & principles' },
    { id: 'blogs', label: 'Blogs & Stories', number: '06', desc: 'Articles, insights, and community publishing' },
    { id: 'contact', label: 'Connect & Inquiries', number: '07', desc: 'Direct message and official digital channels' },
  ];

  const pageLinks = [
    { href: '/about', label: 'Biography' },
    { href: '/linkup', label: 'LINKUP' },
    { href: '/linky-ai', label: 'Linky AI' },
    { href: '/projects', label: 'Projects' },
    { href: '/now', label: 'Now' },
    { href: '/blogs', label: 'Blogs' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <section
      id="hero"
      className="relative mx-auto mt-4 sm:mt-6 w-[calc(100%-2rem)] sm:w-[calc(100%-3rem)] lg:w-[calc(100%-5rem)] max-w-6xl liquid-glass-card rounded-3xl py-5 px-5 sm:py-7 sm:px-8 lg:px-10"
    >
      {/* Top Header: Brand Name on left + 3-Stripe Menu on right */}
      <div className="relative z-10 w-full flex items-center justify-between gap-4 pb-5 border-b border-white/15">
        {/* Top Brand Name - Secret Double-Tap Target */}
        <div
          onClick={handleTap}
          onDoubleClick={handleSecretTrigger}
          className="font-serif text-xs sm:text-sm tracking-[0.3em] text-white hover:text-blue-200 uppercase select-none cursor-pointer transition-colors py-1 shrink-0 font-medium"
          title="Tanaka Gaadzikwa"
        >
          Tanaka Gaadzikwa
        </div>

        {/* 3-Striped Hamburger Menu Button - Frosted Liquid Glass */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(true)}
          className="p-2.5 sm:px-3.5 sm:py-2 rounded-xl liquid-glass-hero-chip text-white transition-all cursor-pointer flex items-center gap-2.5 group shrink-0 active:scale-95"
          aria-label="Open Navigation Menu"
          title="Open Sections Menu"
        >
          {/* 3 Stripes */}
          <div className="w-5 h-3.5 flex flex-col justify-between items-center py-0.5">
            <span className="w-5 h-0.5 bg-white rounded-full transition-colors group-hover:bg-blue-200" />
            <span className="w-5 h-0.5 bg-white rounded-full transition-colors group-hover:bg-blue-200" />
            <span className="w-5 h-0.5 bg-white rounded-full transition-colors group-hover:bg-blue-200" />
          </div>
          <span className="font-serif text-[10px] sm:text-xs tracking-[0.2em] uppercase text-white font-medium hidden sm:inline">
            Menu
          </span>
        </button>
      </div>

      {/* Main Hero Grid: Unobstructed Title + Actions on Left, Full-Face Vertical Portrait on Right */}
      <div className="relative z-10 pt-6 sm:pt-7 grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 items-center">
        {/* Left: Headline & Controls */}
        <div className="md:col-span-7 flex flex-col items-center md:items-start text-center md:text-left gap-4 sm:gap-5">
          <h1
            onClick={handleTap}
            onDoubleClick={handleSecretTrigger}
            className="text-3xl sm:text-5xl lg:text-6xl tracking-[0.08em] font-bold uppercase text-white drop-shadow-[0_6px_24px_rgba(5,3,54,0.45)] leading-[1.08] select-none cursor-pointer"
            style={{ fontFamily: "'Cinzel', Georgia, serif", textWrap: 'balance' }}
            title="Tanaka Gaadzikwa — Zimbabwean Entrepreneur and Businessman, Founder & CEO of LINKUP"
          >
            Tanaka Gaadzikwa
            <span className="sr-only">
              {' '}— Zimbabwean Entrepreneur and Businessman, Founder &amp; CEO of LINKUP
            </span>
          </h1>

          <p className="text-sm sm:text-base text-indigo-100/90 max-w-xl leading-relaxed">
            Zimbabwean Entrepreneur and Businessman · Founder &amp; CEO of LINKUP · Harare, Zimbabwe
          </p>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-1">
            <button
              type="button"
              onClick={onScrollDown}
              className="liquid-glass-button inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm cursor-pointer"
            >
              <span>Read Profile</span>
              <ChevronsDown className="w-4 h-4" />
            </button>
            <a
              href="https://linkupbuild.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-glass-chip inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white"
            >
              <span>LINKUP</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Right: Portrait Image Frame — Vertical Aspect, No Text Overlay, Face Centered */}
        <div className="md:col-span-5 flex justify-center md:justify-end">
          <div className="relative w-[220px] sm:w-[250px] lg:w-[270px] h-[290px] sm:h-[330px] lg:h-[350px] rounded-2xl overflow-hidden border border-blue-200/25 bg-[#050336] shadow-[0_20px_50px_-14px_rgba(2,1,24,0.85)]">
            <img
              src={portraitUrl}
              alt="Tanaka Gaadzikwa"
              referrerPolicy="no-referrer"
              onLoad={() => setImageLoaded(true)}
              className={`w-full h-full object-cover object-[center_45%] brightness-[1.03] contrast-[1.03] transition-opacity duration-700 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </div>
        </div>
      </div>

      {/* Dark-Blue Frosted Liquid Glass Navigation Overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#03011f]/86 backdrop-blur-2xl flex flex-col p-5 sm:p-10 overflow-y-auto"
          onClick={() => setIsMenuOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation Menu"
        >
          <div
            className="w-full max-w-4xl mx-auto my-auto liquid-glass-card rounded-3xl p-6 sm:p-10 flex flex-col gap-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between pb-5 border-b border-white/15">
              <span className="text-base text-white font-semibold">
                Tanaka Gaadzikwa
              </span>
              <button
                type="button"
                onClick={() => setIsMenuOpen(false)}
                className="p-2.5 rounded-xl liquid-glass-chip text-white cursor-pointer"
                aria-label="Close Menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Section Links */}
            <div className="space-y-4">
              <p className="text-xs text-blue-200 font-medium">
                Explore Sections
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectSection(item.id)}
                    className="w-full text-left p-4 sm:p-5 rounded-2xl liquid-glass cursor-pointer group flex items-start justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2.5">
                        <span className="text-xs text-blue-200 font-semibold tabular-nums">
                          {item.number}
                        </span>
                        <span className="text-lg text-white group-hover:text-blue-200 transition-colors font-semibold">
                          {item.label}
                        </span>
                      </div>
                      <p className="text-xs text-indigo-100/75 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>

                    <ArrowRight className="w-4 h-4 text-indigo-200/70 group-hover:text-white group-hover:translate-x-1 transition-all shrink-0 mt-1" />
                  </button>
                ))}
              </div>
            </div>

            {/* Dedicated Pages Row */}
            <div className="pt-5 border-t border-white/15 flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-sm">
                <span className="text-xs text-indigo-200/70 mr-1">
                  Pages
                </span>
                {pageLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="inline-flex items-center gap-1 text-indigo-100 hover:text-white font-medium transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-blue-300" />
                  </a>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-indigo-200/70">
                <span>Harare, Zimbabwe · Entrepreneur and Businessman</span>
                <span>tanakagaadzikwa.com</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
