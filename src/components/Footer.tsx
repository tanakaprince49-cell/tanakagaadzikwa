import React from 'react';
import {
  InstagramLogo,
  YouTubeLogo,
  XLogo,
  GooglePlayLogo,
  WhatsAppLogo,
  TelegramLogo,
  LinkedInLogo,
  GmailLogo,
  LinkupLogo,
} from './PlatformLogos';

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 w-full px-4 sm:px-6 lg:px-10 pb-8 pt-6 mt-8">
      <div className="mx-auto max-w-6xl liquid-glass-subtle rounded-3xl px-6 sm:px-8 py-8 sm:py-10 space-y-8">
        {/* Top row: Brand wordmark + Official Social Platforms */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <a
              href="/"
              className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white hover:text-sky-200 transition-colors"
            >
              Tanaka <span className="text-sky-300">Gaadzikwa</span>
            </a>
            <p className="text-xs sm:text-sm text-slate-300">
              Technology Entrepreneur · AI Builder · Founder &amp; CEO of LINKUP
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href="https://www.linkedin.com/in/tanaka-gaadzikwa-a7bb1335b/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-sky-200/[0.06] hover:bg-sky-200/[0.14] border border-sky-200/15 text-slate-200 hover:text-white transition-colors"
              title="LinkedIn"
              aria-label="LinkedIn"
            >
              <LinkedInLogo className="w-5 h-5" />
            </a>
            <a
              href="https://x.com/TGaadzikwa"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-sky-200/[0.06] hover:bg-sky-200/[0.14] border border-sky-200/15 text-slate-200 hover:text-white transition-colors"
              title="X (Twitter)"
              aria-label="X"
            >
              <XLogo className="w-5 h-5" />
            </a>
            <a
              href="https://linkupbuild.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-sky-200/[0.06] hover:bg-sky-200/[0.14] border border-sky-200/15 text-slate-200 hover:text-white transition-colors"
              title="LINKUP"
              aria-label="LINKUP"
            >
              <LinkupLogo className="w-5 h-5" />
            </a>
            <a
              href="https://play.google.com/store/apps/details?id=com.tana.linkup"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-sky-200/[0.06] hover:bg-sky-200/[0.14] border border-sky-200/15 text-slate-200 hover:text-white transition-colors"
              title="Google Play"
              aria-label="Google Play"
            >
              <GooglePlayLogo className="w-5 h-5" />
            </a>
            <a
              href="https://instagram.com/talala2694"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-sky-200/[0.06] hover:bg-sky-200/[0.14] border border-sky-200/15 text-slate-200 hover:text-white transition-colors"
              title="Instagram"
              aria-label="Instagram"
            >
              <InstagramLogo className="w-5 h-5" />
            </a>
            <a
              href="https://youtube.com/@neverletbrocook0"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-sky-200/[0.06] hover:bg-sky-200/[0.14] border border-sky-200/15 text-slate-200 hover:text-white transition-colors"
              title="YouTube"
              aria-label="YouTube"
            >
              <YouTubeLogo className="w-5 h-5" />
            </a>
            <a
              href="https://t.me/tanaka_93"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-sky-200/[0.06] hover:bg-sky-200/[0.14] border border-sky-200/15 text-slate-200 hover:text-white transition-colors"
              title="Telegram"
              aria-label="Telegram"
            >
              <TelegramLogo className="w-5 h-5" />
            </a>
            <a
              href="https://wa.me/263780011810"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-sky-200/[0.06] hover:bg-sky-200/[0.14] border border-sky-200/15 text-slate-200 hover:text-white transition-colors"
              title="WhatsApp"
              aria-label="WhatsApp"
            >
              <WhatsAppLogo className="w-5 h-5" />
            </a>
            <a
              href="mailto:tanakaprince49@gmail.com"
              className="p-2.5 rounded-xl bg-sky-200/[0.06] hover:bg-sky-200/[0.14] border border-sky-200/15 text-slate-200 hover:text-white transition-colors"
              title="Email"
              aria-label="Email"
            >
              <GmailLogo className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Middle row: Clean Navigation Links */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-sky-200/15 text-xs sm:text-sm">
          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-slate-300">
            <a href="/" className="hover:text-sky-200 transition-colors">Home</a>
            <a href="/about" className="hover:text-sky-200 transition-colors">About</a>
            <a href="/linkup" className="hover:text-sky-200 transition-colors">LINKUP</a>
            <a href="/linky-ai" className="hover:text-sky-200 transition-colors">Linky AI</a>
            <a href="/projects" className="hover:text-sky-200 transition-colors">Projects</a>
            <a href="/now" className="hover:text-sky-200 transition-colors">Now</a>
            <a href="/blogs" className="hover:text-sky-200 transition-colors">Blogs</a>
            <a href="/contact" className="hover:text-sky-200 transition-colors">Contact</a>
            <a
              href="https://github.com/tanakaprince49-cell/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-200 transition-colors"
            >
              GitHub
            </a>
          </nav>

          <span className="text-xs text-slate-400 font-mono">
            Harare, Zimbabwe
          </span>
        </div>

        {/* Bottom row: Copyright & Legal */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} Tanaka Gaadzikwa ·{' '}
            <a href="https://www.tanakagaadzikwa.com" className="text-slate-300 hover:text-sky-200 transition-colors">
              tanakagaadzikwa.com
            </a>
          </p>
          <div className="flex items-center gap-3">
            <a href="/privacy" className="hover:text-sky-200 transition-colors">Privacy Policy</a>
            <span aria-hidden="true">·</span>
            <a href="/terms" className="hover:text-sky-200 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
