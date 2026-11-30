import React, { useEffect } from 'react';
import { Bot, ArrowRight, ExternalLink } from 'lucide-react';
import { setLinkyAiSeo } from '../utils/seo';

export const LinkyAiPage: React.FC = () => {
  useEffect(() => {
    setLinkyAiSeo();
  }, []);

  const architecture = [
    {
      num: '01.',
      title: 'Natural Language Onboarding',
      desc: 'Conversational discovery that turns unstructured startup ideas into clear collaborator requirements.',
    },
    {
      num: '02.',
      title: 'AI Relationship Matching',
      desc: 'Matches complementary builders — pairing AI developers, full-stack engineers, designers, and founders.',
    },
    {
      num: '03.',
      title: 'AI Agents & Automation',
      desc: 'Built with modern LLM orchestration, workflow automation, serverless cloud architecture, and REST APIs.',
    },
  ];

  return (
    <div className="w-full py-10 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Hero Header */}
        <header className="liquid-glass-card rounded-3xl p-7 sm:p-10 space-y-6">
          <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-sky-300">
            <Bot className="w-4 h-4 text-sky-300" />
            <span>AI Matchmaking Assistant · Created by Tanaka Gaadzikwa</span>
          </div>

          <h1
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Linky AI — LINKUP&apos;s Intelligent AI Matchmaking Assistant
          </h1>

          <p className="text-base sm:text-lg text-slate-200/90 leading-relaxed max-w-3xl">
            <strong className="text-white">Linky AI</strong> is the conversational AI matchmaking engine powering{' '}
            <a href="/linkup" className="text-sky-200 underline decoration-sky-300/40 underline-offset-4 hover:text-white">
              LINKUP
            </a>
            , created by Zimbabwean AI builder and software developer <strong className="text-white">Tanaka Gaadzikwa</strong> to help founders, developers, and builders discover high-value collaborators.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="https://linkupbuild.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-glass-button inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm whitespace-nowrap shrink-0"
            >
              <span>Try Linky AI on LINKUP</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href="/linkup"
              className="liquid-glass inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-white hover:text-sky-100 whitespace-nowrap shrink-0"
            >
              <span>About LINKUP Platform</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </header>

        {/* Architecture & How it Works */}
        <section className="liquid-glass-card rounded-3xl p-7 sm:p-10 space-y-8">
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-white tracking-tight">
              Intelligent Matchmaking Beyond Keywords
            </h2>
            <div className="space-y-4 text-[15px] sm:text-base text-slate-200/90 leading-relaxed">
              <p>
                Most professional networking platforms rely on rigid filters and static job titles. <strong className="text-white">Linky AI</strong> replaces manual searching with conversational AI agent architecture: users describe what they are building, what skills they bring, and what kind of co-founder or collaborator they need in natural language.
              </p>
              <p>
                Using Large Language Models (LLMs), natural language processing, and semantic representation, Linky AI interprets startup intent, technical stack compatibility, and collaboration goals to surface meaningful introductions — earning Tanaka Gaadzikwa recognition as the{' '}
                <strong className="text-sky-200">Startup Cupid</strong> and <strong className="text-sky-200">The Minister of AI</strong>.
              </p>
            </div>
          </div>

          <div className="pt-8 border-t border-sky-200/15 grid grid-cols-1 md:grid-cols-3 gap-8">
            {architecture.map((item) => (
              <div key={item.num} className="space-y-2">
                <span className="font-mono text-xs text-sky-300">{item.num}</span>
                <h3 className="font-display text-lg font-semibold text-white">{item.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-sky-200/15 flex flex-wrap items-center justify-between gap-4 text-sm">
            <div className="flex flex-wrap gap-5 font-medium">
              <a href="/linkup" className="text-sky-200 hover:text-white transition-colors">LINKUP Platform</a>
              <a href="/about" className="text-slate-300 hover:text-white transition-colors">About Tanaka Gaadzikwa</a>
              <a href="/projects" className="text-slate-300 hover:text-white transition-colors">Projects</a>
              <a href="/blogs" className="text-slate-300 hover:text-white transition-colors">AI &amp; Startup Blogs</a>
            </div>
            <a href="/contact" className="text-sky-200 hover:text-white font-medium transition-colors">
              Collaborate on AI →
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};
