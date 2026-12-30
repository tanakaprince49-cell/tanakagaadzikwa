import React, { useEffect } from 'react';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { GooglePlayLogo, LinkupLogo } from '../components/PlatformLogos';
import { setLinkupSeo } from '../utils/seo';

export const LinkupPage: React.FC = () => {
  useEffect(() => {
    setLinkupSeo();
  }, []);

  const pillars = [
    {
      num: '01.',
      title: 'AI Co-Founder & Collaborator Matching',
      desc: 'Intent-driven founder discovery pairing technical builders, AI developers, and designers based on complementary skills and venture goals.',
    },
    {
      num: '02.',
      title: 'Emerging Market Founder Community',
      desc: 'Built in Harare, Zimbabwe to empower overlooked founders and young African innovators to collaborate globally without geographic barriers.',
    },
    {
      num: '03.',
      title: 'Full-Stack & Mobile Architecture',
      desc: 'Engineered with TypeScript, React, React Native, Node.js REST APIs, Firebase cloud infrastructure, and semantic vector matching.',
    },
    {
      num: '04.',
      title: 'Proof-of-Work Profiles',
      desc: 'Emphasizes shipped software, GitHub repositories, and execution velocity over corporate resumes or vanity titles.',
    },
  ];

  return (
    <div className="w-full py-10 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Hero Header */}
        <header className="liquid-glass-card rounded-3xl p-7 sm:p-10 space-y-6">
          <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-blue-200">
            <LinkupLogo className="w-4 h-4 text-blue-200" />
            <span>Flagship Venture · Founded by Tanaka Gaadzikwa</span>
          </div>

          <h1
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            LINKUP — AI-Powered Networking &amp; Co-Founder Matchmaking
          </h1>

          <p className="text-base sm:text-lg text-indigo-100/90 leading-relaxed max-w-3xl">
            Founded and built independently by Zimbabwean entrepreneur and businessman <strong className="text-white">Tanaka Gaadzikwa</strong>, <strong className="text-white">LINKUP</strong> connects founders, software developers, designers, and ambitious builders through intelligent AI matchmaking.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="https://linkupbuild.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-glass-button inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm whitespace-nowrap shrink-0"
            >
              <span>Visit LINKUP (linkupbuild.com)</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href="https://play.google.com/store/apps/details?id=com.tana.linkup"
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-glass-chip inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-white whitespace-nowrap shrink-0"
            >
              <GooglePlayLogo className="w-4 h-4" />
              <span>Get LINKUP on Google Play</span>
            </a>
          </div>
        </header>

        {/* Proof Metrics Strip */}
        <section className="liquid-glass-subtle rounded-2xl px-6 py-5 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4">
          <div className="space-y-0.5">
            <div className="text-xs text-indigo-200/70">Community</div>
            <div className="font-display text-2xl font-bold text-white tabular-nums">77+ Founders</div>
            <p className="text-xs text-indigo-100/75">Builders connecting across cohorts.</p>
          </div>
          <div className="space-y-0.5 sm:border-l sm:border-white/15 sm:pl-6">
            <div className="text-xs text-indigo-200/70">AI Engine</div>
            <div className="font-display text-2xl font-bold text-white">Linky AI</div>
            <p className="text-xs text-indigo-100/75">Conversational collaborator discovery.</p>
          </div>
          <div className="space-y-0.5 sm:border-l sm:border-white/15 sm:pl-6">
            <div className="text-xs text-indigo-200/70">Availability</div>
            <div className="font-display text-2xl font-bold text-white">Android &amp; Web</div>
            <p className="text-xs text-indigo-100/75">Google Play &amp; linkupbuild.com</p>
          </div>
        </section>

        {/* Narrative & Pillars */}
        <section className="liquid-glass-card rounded-3xl p-7 sm:p-10 space-y-8">
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-white tracking-tight">
              Why Tanaka Gaadzikwa Built LINKUP
            </h2>
            <div className="space-y-4 text-[15px] sm:text-base text-indigo-100/90 leading-relaxed">
              <p>
                Early-stage startup founders, independent software developers, and product designers often struggle to find reliable collaborators. Traditional professional networks optimize for resumes and corporate job titles rather than what builders actually want to create together.
              </p>
              <p>
                LINKUP introduces AI-powered networking built specifically for startup collaboration. Builders share their startup goals, technical stack, and working style with{' '}
                <a href="/linky-ai" className="text-blue-200 underline decoration-blue-300/60 underline-offset-4 hover:text-white font-medium">
                  Linky AI
                </a>
                , which matches founders with compatible developers, designers, and co-founders.
              </p>
            </div>
          </div>

          <div className="pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {pillars.map((pillar) => (
              <div key={pillar.num} className="space-y-2">
                <span className="text-xs text-blue-200 font-semibold">{pillar.num}</span>
                <h3 className="font-display text-lg font-semibold text-white">{pillar.title}</h3>
                <p className="text-sm text-indigo-100/75 leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-sm">
            <div className="flex flex-wrap gap-5 font-medium">
              <a href="/linky-ai" className="inline-flex items-center gap-1 text-blue-200 hover:text-white transition-colors">
                <span>Explore Linky AI</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a href="/about" className="text-indigo-100/75 hover:text-white transition-colors">About Tanaka Gaadzikwa</a>
              <a href="/projects" className="text-indigo-100/75 hover:text-white transition-colors">All Projects</a>
            </div>
            <a href="/contact" className="text-blue-200 hover:text-white font-medium transition-colors">
              Partner with LINKUP →
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};
