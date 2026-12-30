import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { setTermsSeo } from '../utils/seo';

interface TermsOfServicePageProps {
  onNavigateHome: () => void;
  onNavigateBlogs: () => void;
}

export const TermsOfServicePage: React.FC<TermsOfServicePageProps> = ({
  onNavigateHome,
  onNavigateBlogs,
}) => {
  useEffect(() => {
    setTermsSeo();
  }, []);

  return (
    <div className="w-full py-10 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <header className="liquid-glass-card rounded-3xl p-7 sm:p-10 space-y-4">
          <div className="flex items-center justify-between gap-4 text-xs text-indigo-100/75">
            <button
              type="button"
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Home</span>
            </button>
            <span className="text-blue-200 font-medium">tanakagaadzikwa.com</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Terms of Service
          </h1>
          <p className="text-sm text-indigo-100/75">
            Effective Date: November 3, 2026 · Last Updated: November 2026
          </p>
          <p className="text-sm text-indigo-100/90 leading-relaxed">
            Governing the use of <strong className="text-white">https://www.tanakagaadzikwa.com</strong> and all connected publishing, reader, and authentication tools.
          </p>
        </header>

        <div className="space-y-6 text-sm sm:text-[15px] text-indigo-100/90 leading-relaxed">
          <section className="liquid-glass-subtle rounded-3xl p-7 sm:p-8 space-y-3">
            <h2 className="font-display text-xl font-bold text-white">1. Agreement to Terms</h2>
            <p>
              By accessing or using <strong className="text-white">tanakagaadzikwa.com</strong>, including signing in via Google Authentication or creating blog publications, you agree to be bound by these Terms of Service and our Privacy Policy.
            </p>
          </section>

          <section className="liquid-glass-subtle rounded-3xl p-7 sm:p-8 space-y-3">
            <h2 className="font-display text-xl font-bold text-white">2. User Accounts &amp; Google Sign-In</h2>
            <ul className="list-disc pl-5 space-y-2 text-indigo-100/75">
              <li>You agree to provide accurate account details and safeguard your credentials.</li>
              <li>You are responsible for content published through your authenticated account.</li>
              <li>You may disconnect or request deletion of your account at any time.</li>
            </ul>
          </section>

          <section className="liquid-glass-subtle rounded-3xl p-7 sm:p-8 space-y-3">
            <h2 className="font-display text-xl font-bold text-white">3. Content Ownership &amp; Acceptable Use</h2>
            <p>
              <strong className="text-white">You own what you create:</strong> Authors retain 100% intellectual property ownership of articles and media submitted. By publishing, you grant a non-exclusive license to host, format, index for search, and display your work. Do not publish defamatory, unlawful, spam, or infringing content.
            </p>
          </section>

          <section className="liquid-glass-card rounded-3xl p-7 sm:p-8 space-y-2">
            <h2 className="font-display text-xl font-bold text-white">4. Contact &amp; Inquiries</h2>
            <p>
              Website Owner: <strong className="text-white">Tanaka Gaadzikwa</strong> · Harare, Zimbabwe ·{' '}
              <a href="mailto:tanakaprince49@gmail.com" className="text-blue-200 hover:text-white underline underline-offset-4">
                tanakaprince49@gmail.com
              </a>
            </p>
          </section>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <button
            type="button"
            onClick={onNavigateHome}
            className="liquid-glass-chip px-5 py-2.5 rounded-xl text-sm font-medium text-white cursor-pointer"
          >
            ← Back to Homepage
          </button>
          <button
            type="button"
            onClick={onNavigateBlogs}
            className="liquid-glass-button px-5 py-2.5 rounded-xl text-sm cursor-pointer"
          >
            Visit Blogs Hub →
          </button>
        </div>
      </div>
    </div>
  );
};
