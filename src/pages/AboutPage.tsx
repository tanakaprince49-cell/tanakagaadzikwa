import React, { useEffect } from 'react';
import { Compass, Code, Brain, Target, ShieldCheck, ArrowRight } from 'lucide-react';
import { setAboutSeo } from '../utils/seo';

interface AboutPageProps {
  setActiveTab?: (tab: string) => void;
  onOpenContact?: () => void;
  onNavigateHome?: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenContact }) => {
  useEffect(() => {
    setAboutSeo();
  }, []);

  return (
    <div className="w-full py-10 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Page Header */}
        <header className="liquid-glass-card rounded-3xl p-7 sm:p-10 space-y-4">
          <p className="text-sm text-blue-200 font-medium">
            Official Biography
          </p>
          <h1
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            About Tanaka Gaadzikwa
          </h1>
          <p className="text-base sm:text-lg text-indigo-100/90 leading-relaxed max-w-2xl">
            Zimbabwean entrepreneur and businessman, Founder &amp; CEO of LINKUP, Founder of Linky AI, AI product builder, and Scout at LvlUp Ventures — based in Harare, Zimbabwe.
          </p>
        </header>

        {/* Public Knowledge Profile & Quick Facts */}
        <section className="liquid-glass-card rounded-3xl p-7 sm:p-10 space-y-7">
          <div className="space-y-2.5">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
              Public Knowledge Profile
            </h2>
            <p className="text-sm sm:text-[15px] text-indigo-100/90 leading-relaxed">
              <strong className="text-white">Tanaka Gaadzikwa</strong> (Tanaka Prince Gaadzikwa) is a Zimbabwean entrepreneur and businessman, known as the{' '}
              <strong className="text-blue-100">Startup Cupid</strong> and{' '}
              <strong className="text-blue-100">The Minister of AI</strong>, for founding{' '}
              <strong className="text-white">LINKUP</strong> and developing{' '}
              <strong className="text-white">Linky AI</strong> to connect founders and builders worldwide.
            </p>
          </div>

          <dl className="divide-y divide-white/15 text-sm border-t border-white/15">
            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <dt className="text-indigo-200/70">Primary Occupation</dt>
              <dd className="sm:col-span-2 text-white font-medium">Entrepreneur and Businessman</dd>
            </div>
            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <dt className="text-indigo-200/70">Born &amp; Nationality</dt>
              <dd className="sm:col-span-2 text-white font-medium">November 20, 2010 · Zimbabwean</dd>
            </div>
            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <dt className="text-indigo-200/70">Current Base</dt>
              <dd className="sm:col-span-2 text-white font-medium">Harare, Zimbabwe</dd>
            </div>
            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <dt className="text-indigo-200/70">Roles &amp; Affiliations</dt>
              <dd className="sm:col-span-2 text-white font-medium">
                Founder &amp; CEO of LINKUP · Founder of Linky AI · AI Product Builder · Scout at LvlUp Ventures
              </dd>
            </div>
            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <dt className="text-indigo-200/70">Education &amp; Languages</dt>
              <dd className="sm:col-span-2 text-white font-medium">
                Pursuing secondary education in Zimbabwe · English, Shona
              </dd>
            </div>
            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <dt className="text-indigo-200/70">Notable Milestones</dt>
              <dd className="sm:col-span-2 text-indigo-100/90">
                <ul className="list-disc pl-4 space-y-1">
                  <li>Founded and developed LINKUP independently &amp; launched on Google Play</li>
                  <li>Built Linky AI matchmaking engine and grew 77+ active founders on LINKUP</li>
                  <li>Built an audience of approximately 2,500 LinkedIn followers</li>
                  <li>Invited to speak at PromptHall&apos;s November 2026 virtual seminar</li>
                </ul>
              </dd>
            </div>
            <div className="pt-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <dt className="text-indigo-200/70">Profiles &amp; Expertise</dt>
              <dd className="sm:col-span-2 space-y-2.5 text-indigo-100/75">
                <p>
                  Entrepreneurship · Artificial Intelligence · AI Agents · AI Automation · Software Development · Startup Building · Product Development · AI-Powered Networking · Community Building
                </p>
                <div className="flex flex-wrap gap-x-5 gap-y-1 text-blue-200 font-medium">
                  <a href="https://tanakagaadzikwa.com" className="hover:text-white transition-colors">tanakagaadzikwa.com</a>
                  <a href="https://linkupbuild.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">linkupbuild.com</a>
                  <a href="https://www.linkedin.com/in/tanaka-gaadzikwa-a7bb1335b/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
                  <a href="https://github.com/tanakaprince49-cell/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
                </div>
              </dd>
            </div>
          </dl>
        </section>

        {/* Building From Harare */}
        <section className="liquid-glass-subtle rounded-3xl p-7 sm:p-10 space-y-4 text-sm sm:text-[15px] text-indigo-100/90 leading-relaxed">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
            Building From Harare, Zimbabwe
          </h2>
          <p>
            I live and build in Harare, Zimbabwe. Like many builders of my generation, my journey into entrepreneurship and technology started with a laptop, an internet connection, and an appetite to understand how modern digital products are conceived, built, and brought to market.
          </p>
          <p className="text-indigo-100/75">
            Operating in Zimbabwe gives you a pragmatic perspective on business and software. Products cannot simply be decorative—they must solve real friction. Rather than viewing geography as a limitation, I treat it as an advantage that forces high agency and lean execution.
          </p>
        </section>

        {/* Learning Through Execution */}
        <section className="liquid-glass-card rounded-3xl p-7 sm:p-10 space-y-6">
          <div className="space-y-4 text-sm sm:text-[15px] text-indigo-100/90 leading-relaxed">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
              Learning Through Execution, Not Theory
            </h2>
            <p className="text-indigo-100/75">
              Too many people wait for the &ldquo;perfect time&rdquo; to start. The fastest, most honest way to learn business and technology is by shipping real products into the hands of real users and iterating directly from feedback.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-white/15">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-white font-semibold text-sm">
                <Code className="w-4 h-4 text-blue-200" />
                <span>Product Engineering</span>
              </div>
              <p className="text-xs sm:text-sm text-indigo-100/75 leading-relaxed">
                Turning venture visions into working web and mobile applications with TypeScript, React, and Node.js.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-white font-semibold text-sm">
                <Brain className="w-4 h-4 text-blue-200" />
                <span>Practical AI</span>
              </div>
              <p className="text-xs sm:text-sm text-indigo-100/75 leading-relaxed">
                Applying LLMs, conversational agents, and semantic search to organize unstructured human intent.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-white font-semibold text-sm">
                <Target className="w-4 h-4 text-blue-200" />
                <span>User Empathy</span>
              </div>
              <p className="text-xs sm:text-sm text-indigo-100/75 leading-relaxed">
                Talking directly with early founders to iterate on genuine collaboration friction.
              </p>
            </div>
          </div>
        </section>

        {/* Genesis of LINKUP */}
        <section className="liquid-glass-subtle rounded-3xl p-7 sm:p-10 space-y-5 text-sm sm:text-[15px] text-indigo-100/90 leading-relaxed">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
            The Genesis of LINKUP
          </h2>
          <p className="text-indigo-100/75">
            While building software, I kept noticing the same bottleneck among peers: finding reliable collaborators. Traditional networks are built around corporate resumes rather than 0-to-1 founder chemistry.
          </p>
          <p>
            That insight sparked <strong className="text-white">LINKUP</strong> — matching founders, engineers, and designers using natural-language intent and proof-of-work through <strong className="text-blue-100">Linky AI</strong>.
          </p>

          <div className="pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-sm">
            <div className="flex flex-wrap gap-5 font-medium">
              <a href="/linkup" className="text-blue-200 hover:text-white transition-colors">LINKUP →</a>
              <a href="/linky-ai" className="text-blue-200 hover:text-white transition-colors">Linky AI →</a>
              <a href="/projects" className="text-indigo-100/75 hover:text-white transition-colors">All Projects →</a>
            </div>
            {onOpenContact && (
              <button
                type="button"
                onClick={onOpenContact}
                className="liquid-glass-button inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm cursor-pointer"
              >
                <span>Get in touch</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </section>

        {/* Core Values */}
        <section className="liquid-glass-card rounded-3xl p-7 sm:p-10 space-y-6">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
            Core Values
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <h3 className="text-base font-semibold text-white flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-blue-200" />
                <span>Truth &amp; Intellectual Honesty</span>
              </h3>
              <p className="text-sm text-indigo-100/75 leading-relaxed">
                Be clear about what works and what is broken. Skip buzzwords and hype; measure progress by shipped value and real utility.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-base font-semibold text-white flex items-center gap-2">
                <Compass className="w-4 h-4 text-blue-200" />
                <span>Relentless Curiosity</span>
              </h3>
              <p className="text-sm text-indigo-100/75 leading-relaxed">
                Stay a student. Study durable business models, resilient software architectures, and how ambitious people collaborate.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
