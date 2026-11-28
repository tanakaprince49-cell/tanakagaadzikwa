import React, { useEffect } from 'react';
import { Bot, Sparkles, Cpu, Network, ArrowRight, ExternalLink } from 'lucide-react';
import { setLinkyAiSeo } from '../utils/seo';

export const LinkyAiPage: React.FC = () => {
  useEffect(() => {
    setLinkyAiSeo();
  }, []);

  return (
    <div className="w-full py-12 lg:py-20 bg-[#0B1120] text-zinc-100">
      <div className="mx-auto max-w-4xl px-6 lg:px-8 space-y-14">

        {/* Page Header */}
        <header className="space-y-4 pb-8 border-b border-[#1E273A]">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-[#38BDF8]">
            <Bot className="w-4 h-4 text-[#38BDF8]" />
            <span>AI Matchmaking Assistant · Created by Tanaka Gaadzikwa</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight" style={{ textWrap: 'balance' }}>
            Linky AI — LINKUP&apos;s Intelligent AI Matchmaking Assistant
          </h1>
          <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-3xl">
            <strong className="text-white">Linky AI</strong> is the conversational AI matchmaking engine powering <a href="/linkup" className="text-[#38BDF8] hover:underline">LINKUP</a>, created by Zimbabwean AI builder and software developer <strong className="text-white">Tanaka Gaadzikwa</strong> to help founders, developers, and builders discover high-value connections and startup collaborators.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="https://linkupbuild.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#090A0F] text-xs font-semibold hover:bg-sky-300 transition-colors"
            >
              <span>Try Linky AI on LINKUP</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href="/linkup"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#111724] border border-[#1E273A] hover:border-[#38BDF8] text-white text-xs font-semibold transition-colors"
            >
              <span>About LINKUP Platform</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </header>

        {/* How Linky AI Works */}
        <section className="space-y-6 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Intelligent Matchmaking Beyond Keywords
          </h2>
          <p>
            Most professional networking platforms rely on rigid filters and static job titles. <strong className="text-white">Linky AI</strong> replaces manual searching with conversational AI agent architecture: users describe what they are building, what skills they bring, and what kind of co-founder or collaborator they need in natural language.
          </p>
          <p>
            Using large language models (LLMs), natural language processing, and semantic representation, Linky AI interprets startup intent, technical stack compatibility, and collaboration goals to surface meaningful introductions—earning Tanaka Gaadzikwa recognition in startup circles as the <strong className="text-[#38BDF8]">Startup Cupid</strong> and <strong className="text-[#38BDF8]">The Minister of AI</strong>.
          </p>
        </section>

        {/* Architecture Pillars */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-6 rounded-2xl bg-[#111724] border border-[#1E273A] space-y-2.5">
            <Sparkles className="w-5 h-5 text-[#38BDF8]" />
            <h3 className="text-base font-bold text-white">Natural Language Onboarding</h3>
            <p className="text-xs text-[#94A3B8] leading-relaxed">
              Conversational discovery that turns unstructured startup ideas into clear collaborator requirements.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#111724] border border-[#1E273A] space-y-2.5">
            <Network className="w-5 h-5 text-[#38BDF8]" />
            <h3 className="text-base font-bold text-white">AI Relationship Matching</h3>
            <p className="text-xs text-[#94A3B8] leading-relaxed">
              Matches complementary builders—pairing AI developers, full-stack engineers, designers, and founders.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#111724] border border-[#1E273A] space-y-2.5">
            <Cpu className="w-5 h-5 text-[#38BDF8]" />
            <h3 className="text-base font-bold text-white">AI Agents &amp; Automation</h3>
            <p className="text-xs text-[#94A3B8] leading-relaxed">
              Built with modern LLM orchestration, workflow automation, serverless cloud architecture, and REST APIs.
            </p>
          </div>
        </section>

        {/* Cross-links */}
        <section className="pt-6 border-t border-[#1E273A] flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap gap-4">
            <a href="/linkup" className="text-[#38BDF8] hover:underline font-medium">LINKUP Platform</a>
            <a href="/about" className="text-[#CBD5E1] hover:text-white">About Tanaka Gaadzikwa</a>
            <a href="/projects" className="text-[#CBD5E1] hover:text-white">Projects</a>
            <a href="/blogs" className="text-[#CBD5E1] hover:text-white">AI &amp; Startup Blogs</a>
          </div>
          <a href="/contact" className="text-[#38BDF8] hover:underline">Collaborate on AI →</a>
        </section>

      </div>
    </div>
  );
};
