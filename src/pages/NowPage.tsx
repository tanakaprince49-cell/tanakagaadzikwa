import React, { useEffect } from 'react';
import { nowData } from '../data/nowData';
import { setNowSeo } from '../utils/seo';
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';

interface NowPageProps {
  onOpenContact: () => void;
}

export const NowPage: React.FC<NowPageProps> = ({ onOpenContact }) => {
  useEffect(() => {
    setNowSeo();
  }, []);

  return (
    <div className="w-full py-10 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top Header */}
        <header className="liquid-glass-card rounded-3xl p-7 sm:p-10 space-y-5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-indigo-100/75">
            <span className="text-blue-200 font-medium">Updated {nowData.lastUpdated}</span>
            <span aria-hidden="true">·</span>
            <span>{nowData.location}</span>
            <span aria-hidden="true">·</span>
            <span>Publicly Approved Record</span>
          </div>

          <h1
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            What I&apos;m Doing Now
          </h1>

          <p className="text-base sm:text-lg text-indigo-100/90 leading-relaxed max-w-2xl">
            A public overview of my current product builds, active technical studies, and open engineering questions.
          </p>

          <p className="pt-4 border-t border-white/15 text-sm text-indigo-100/75 leading-relaxed">
            <strong className="text-white font-medium">Current focus: </strong>
            {nowData.statusSummary}
          </p>
        </header>

        {/* SECTION 1: What I'm Building */}
        <section className="space-y-5">
          <div className="flex items-center justify-between px-1">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white">What I&apos;m Building</h2>
            <span className="text-xs text-indigo-200/70">Active Software &amp; Initiatives</span>
          </div>

          <div className="space-y-5">
            {nowData.whatImBuilding.map((item, idx) => (
              <div key={idx} className="liquid-glass-card rounded-3xl p-6 sm:p-8 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white">{item.title}</h3>
                  <span className="text-xs text-blue-200 font-medium">{item.stage}</span>
                </div>

                <p className="text-sm sm:text-[15px] text-indigo-100/90 leading-relaxed">{item.description}</p>

                <ul className="space-y-2 pt-4 border-t border-white/15 text-sm text-indigo-100/75">
                  {item.highlights.map((highlight, hIdx) => (
                    <li key={hIdx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-blue-300 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 2: What I'm Learning */}
        <section className="space-y-5">
          <div className="flex items-center justify-between px-1">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white">What I&apos;m Learning</h2>
            <span className="text-xs text-indigo-200/70">Technical Studies</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {nowData.whatImLearning.map((item, idx) => (
              <div key={idx} className="liquid-glass-card rounded-3xl p-6 sm:p-7 space-y-4 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="text-xs font-medium text-blue-200">{item.focus}</div>
                  <h3 className="font-display text-lg font-bold text-white leading-snug">{item.topic}</h3>
                  <p className="text-sm text-indigo-100/75 leading-relaxed">{item.description}</p>
                </div>

                {item.resources && (
                  <ul className="pt-4 border-t border-white/15 space-y-1.5 text-xs text-indigo-100/75">
                    {item.resources.map((res, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-2">
                        <span className="text-blue-200 shrink-0">·</span>
                        <span className="leading-relaxed">{res}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 3: Current Areas of Interest */}
        <section className="space-y-5">
          <div className="flex items-center justify-between px-1">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white">Open Questions</h2>
            <span className="text-xs text-indigo-200/70">Research &amp; Exploration</span>
          </div>

          <div className="space-y-5">
            {nowData.currentAreasOfInterest.map((interest, idx) => (
              <div key={idx} className="liquid-glass-subtle rounded-3xl p-6 sm:p-8 space-y-4">
                <div className="space-y-1.5">
                  <h3 className="font-display text-lg font-bold text-white">{interest.title}</h3>
                  <p className="text-sm text-indigo-100/90 leading-relaxed">{interest.summary}</p>
                </div>

                <div className="pt-4 border-t border-white/15 space-y-2">
                  {interest.keyQuestions.map((q, qIdx) => (
                    <div key={qIdx} className="flex items-start gap-2.5 text-sm text-indigo-100/75">
                      <span className="text-blue-200 font-medium shrink-0">?</span>
                      <span className="leading-relaxed">&ldquo;{q}&rdquo;</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Action Strip */}
        <section className="liquid-glass-card rounded-3xl p-7 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="font-display text-xl font-bold text-white">Exploring something similar?</h3>
            <p className="text-sm text-indigo-100/75">
              I enjoy exchanging notes with builders, engineers, and researchers working on hard problems.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenContact}
              className="liquid-glass-button inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm cursor-pointer whitespace-nowrap"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="https://www.linkedin.com/in/tanaka-gaadzikwa-a7bb1335b/"
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-glass-chip inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-white whitespace-nowrap"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-blue-200" />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};
