import React, { useEffect } from 'react';
import { ExternalLink, ArrowRight, Sparkles, Users, Layers, ShieldCheck } from 'lucide-react';
import { GooglePlayLogo, LinkupLogo } from '../components/PlatformLogos';
import { setLinkupSeo } from '../utils/seo';

export const LinkupPage: React.FC = () => {
  useEffect(() => {
    setLinkupSeo();
  }, []);

  return (
    <div className="w-full py-12 lg:py-20 bg-[#0B1120] text-zinc-100">
      <div className="mx-auto max-w-4xl px-6 lg:px-8 space-y-14">

        {/* Page Header */}
        <header className="space-y-4 pb-8 border-b border-[#1E273A]">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-[#38BDF8]">
            <LinkupLogo className="w-4 h-4 text-[#38BDF8]" />
            <span>Flagship Venture · Founded by Tanaka Gaadzikwa</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight" style={{ textWrap: 'balance' }}>
            LINKUP — AI-Powered Networking &amp; Co-Founder Matchmaking Platform
          </h1>
          <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-3xl">
            Founded and built independently by Zimbabwean technology entrepreneur <strong className="text-white">Tanaka Gaadzikwa</strong>, <strong className="text-white">LINKUP</strong> connects founders, software developers, designers, and ambitious builders through intelligent AI matchmaking.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="https://linkupbuild.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#090A0F] text-xs font-semibold hover:bg-sky-300 transition-colors"
            >
              <span>Visit LINKUP (linkupbuild.com)</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://play.google.com/store/apps/details?id=com.tana.linkup"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#111724] border border-[#1E273A] hover:border-[#38BDF8] text-white text-xs font-semibold transition-colors"
            >
              <GooglePlayLogo className="w-4 h-4 text-white" />
              <span>Get LINKUP on Google Play</span>
            </a>
          </div>
        </header>

        {/* Overview & Traction */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-[#111724] border border-[#1E273A] space-y-1">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#64748B]">Community</span>
            <div className="text-xl font-bold text-white">77+ Active Founders</div>
            <p className="text-xs text-[#94A3B8]">Founders, developers, and designers connecting on LINKUP.</p>
          </div>
          <div className="p-5 rounded-2xl bg-[#111724] border border-[#1E273A] space-y-1">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#64748B]">AI Engine</span>
            <div className="text-xl font-bold text-white">Linky AI Assistant</div>
            <p className="text-xs text-[#94A3B8]">Conversational AI matchmaking and smart founder discovery.</p>
          </div>
          <div className="p-5 rounded-2xl bg-[#111724] border border-[#1E273A] space-y-1">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#64748B]">Availability</span>
            <div className="text-xl font-bold text-white">Android &amp; Web</div>
            <p className="text-xs text-[#94A3B8]">Live on Google Play and linkupbuild.com from Harare, Zimbabwe.</p>
          </div>
        </section>

        {/* Problem & Solution */}
        <section className="space-y-6 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Why Tanaka Gaadzikwa Built LINKUP
          </h2>
          <p>
            Early-stage startup founders, independent software developers, and product designers often struggle to find reliable collaborators. Traditional professional networks optimize for resumes and corporate job titles rather than what builders actually want to create together. For founders in Zimbabwe and across emerging markets, cold outreach rarely surfaces complementary technical or design partners.
          </p>
          <p>
            LINKUP introduces AI-powered networking built specifically for startup collaboration. Rather than browsing static feeds, builders share their startup goals, technical stack, and working style with <a href="/linky-ai" className="text-[#38BDF8] hover:underline font-medium">Linky AI</a>, which matches founders with compatible developers, designers, and co-founders.
          </p>
        </section>

        {/* Core Capabilities */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="p-6 rounded-2xl bg-[#0E131E] border border-[#1E273A] space-y-2">
            <div className="flex items-center gap-2 text-white font-semibold text-sm">
              <Sparkles className="w-4 h-4 text-[#38BDF8]" />
              <span>AI Co-Founder &amp; Collaborator Matching</span>
            </div>
            <p className="text-xs text-[#94A3B8] leading-relaxed">
              Intent-driven founder discovery pairing technical builders, AI developers, and designers based on complementary skills and venture goals.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0E131E] border border-[#1E273A] space-y-2">
            <div className="flex items-center gap-2 text-white font-semibold text-sm">
              <Users className="w-4 h-4 text-[#38BDF8]" />
              <span>Emerging Market Founder Community</span>
            </div>
            <p className="text-xs text-[#94A3B8] leading-relaxed">
              Built in Harare, Zimbabwe to empower overlooked founders and young African innovators to collaborate globally without geographic barriers.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0E131E] border border-[#1E273A] space-y-2">
            <div className="flex items-center gap-2 text-white font-semibold text-sm">
              <Layers className="w-4 h-4 text-[#38BDF8]" />
              <span>Full-Stack &amp; Mobile Architecture</span>
            </div>
            <p className="text-xs text-[#94A3B8] leading-relaxed">
              Engineered with TypeScript, React, React Native, Node.js REST APIs, Firebase cloud infrastructure, and semantic vector matching.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0E131E] border border-[#1E273A] space-y-2">
            <div className="flex items-center gap-2 text-white font-semibold text-sm">
              <ShieldCheck className="w-4 h-4 text-[#38BDF8]" />
              <span>Verified Founder Profiles</span>
            </div>
            <p className="text-xs text-[#94A3B8] leading-relaxed">
              Emphasizes real shipped projects, GitHub work, and execution speed over vanity metrics.
            </p>
          </div>
        </section>

        {/* Cross-links */}
        <section className="pt-6 border-t border-[#1E273A] flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap gap-4">
            <a href="/linky-ai" className="inline-flex items-center gap-1 text-[#38BDF8] hover:underline font-medium">
              <span>Explore Linky AI</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <a href="/about" className="text-[#CBD5E1] hover:text-white">About Tanaka Gaadzikwa</a>
            <a href="/projects" className="text-[#CBD5E1] hover:text-white">All Projects</a>
          </div>
          <a href="/contact" className="text-[#38BDF8] hover:underline">Partner with LINKUP →</a>
        </section>

      </div>
    </div>
  );
};
