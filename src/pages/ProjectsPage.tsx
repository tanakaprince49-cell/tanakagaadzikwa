import React, { useEffect } from 'react';
import { projectsData } from '../data/projectsData';
import { Project } from '../types';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { setProjectsSeo } from '../utils/seo';

interface ProjectsPageProps {
  onOpenProject?: (project: Project) => void;
  onNavigateBlogs?: () => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = () => {
  useEffect(() => {
    setProjectsSeo();
  }, []);

  const linkup = projectsData.find((p) => p.id === 'linkup') || projectsData[0];

  return (
    <div className="w-full py-10 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Page Header */}
        <header className="liquid-glass-card rounded-3xl p-7 sm:p-10 space-y-3">
          <p className="text-sm font-medium text-blue-200">
            Software &amp; AI Engineering
          </p>
          <h1
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Projects
          </h1>
          <p className="text-base sm:text-lg text-indigo-100/75 leading-relaxed max-w-2xl">
            Full-stack software, AI agents, and products engineered to solve real-world friction.
          </p>
        </header>

        {/* LINKUP Showcase Card */}
        <article className="liquid-glass-card rounded-3xl p-7 sm:p-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="space-y-1.5">
              <span className="text-xs font-medium text-blue-200">{linkup.category}</span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {linkup.title}
              </h2>
            </div>

            {linkup.liveUrl && (
              <a
                href={linkup.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-glass-button inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm rounded-xl shrink-0"
              >
                <span>Visit Live App</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          <p className="text-[15px] sm:text-base text-indigo-100/90 leading-relaxed">
            {linkup.summary}
          </p>

          <p className="text-sm text-indigo-100/75 leading-relaxed">
            {linkup.solution}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/15 text-xs sm:text-sm">
            <div className="flex flex-wrap items-center gap-2 text-indigo-100/75">
              <span className="text-indigo-200/70 text-xs">Stack:</span>
              {linkup.techStack.map((tech, idx) => (
                <React.Fragment key={tech}>
                  <span className="text-xs text-blue-100 font-medium">{tech}</span>
                  {idx < linkup.techStack.length - 1 && <span aria-hidden="true" className="text-indigo-200/60">·</span>}
                </React.Fragment>
              ))}
            </div>
            <a href="/linkup" className="inline-flex items-center gap-1 text-blue-200 hover:text-white font-medium transition-colors">
              <span>Dedicated LINKUP Page</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </article>

        {/* Linky AI Showcase Card */}
        <article className="liquid-glass-card rounded-3xl p-7 sm:p-10 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs font-medium text-blue-200">Conversational AI Matchmaking Engine</span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">Linky AI</h2>
            </div>
            <a
              href="/linky-ai"
              className="liquid-glass-chip inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-medium text-white rounded-xl shrink-0"
            >
              <span>Explore Linky AI</span>
              <ArrowRight className="w-4 h-4 text-blue-200" />
            </a>
          </div>
          <p className="text-[15px] text-indigo-100/90 leading-relaxed">
            Built by Tanaka Gaadzikwa, Linky AI uses natural language processing, Large Language Models, and AI agent workflows to connect startup founders, full-stack developers, and product designers on LINKUP.
          </p>
        </article>

        {/* Open Source & Writing Card */}
        <article className="liquid-glass-subtle rounded-3xl p-7 sm:p-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-3">
            <span className="text-xs font-medium text-blue-200">Open Publishing</span>
            <h2 className="font-display text-xl font-bold text-white">Community Blogs &amp; News Platform</h2>
            <p className="text-sm text-indigo-100/75 leading-relaxed">
              Full-stack essay publishing built with Firebase Firestore, Google Auth, custom cover cropping, and automated Schema.org &amp; Google News sitemaps.
            </p>
            <a href="/blogs" className="inline-flex items-center gap-1 text-sm font-medium text-blue-200 hover:text-white">
              <span>Read Blogs</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="space-y-3 md:border-l md:border-white/15 md:pl-8">
            <span className="text-xs font-medium text-blue-200">Open Source</span>
            <h2 className="font-display text-xl font-bold text-white">GitHub Repositories</h2>
            <p className="text-sm text-indigo-100/75 leading-relaxed">
              Experimental AI agents, automation workflows, TypeScript full-stack apps, and developer tooling published openly on GitHub.
            </p>
            <a
              href="https://github.com/tanakaprince49-cell/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-blue-200 hover:text-white"
            >
              <span>View GitHub Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </article>
      </div>
    </div>
  );
};
