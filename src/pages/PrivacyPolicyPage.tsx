import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { setPrivacySeo } from '../utils/seo';

interface PrivacyPolicyPageProps {
  onNavigateHome: () => void;
  onNavigateBlogs: () => void;
}

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({
  onNavigateHome,
  onNavigateBlogs,
}) => {
  useEffect(() => {
    setPrivacySeo();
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
            Privacy Policy
          </h1>
          <p className="text-sm text-indigo-100/75">
            Effective Date: November 3, 2026 · Last Updated: November 2026
          </p>
          <p className="text-sm text-indigo-100/90 leading-relaxed">
            Applicable to <strong className="text-white">https://www.tanakagaadzikwa.com</strong> and associated subdomains, publishing tools, and authentication services operated by Tanaka Gaadzikwa.
          </p>
        </header>

        <div className="space-y-6 text-sm sm:text-[15px] text-indigo-100/90 leading-relaxed">
          <section className="liquid-glass-subtle rounded-3xl p-7 sm:p-8 space-y-3">
            <h2 className="font-display text-xl font-bold text-white">1. Introduction &amp; Overview</h2>
            <p>
              Welcome to <strong className="text-white">tanakagaadzikwa.com</strong>. We respect your privacy and collect only the minimum data required to operate this website, attribute published articles, and authenticate contributors via Google Sign-In.
            </p>
          </section>

          <section className="liquid-glass-subtle rounded-3xl p-7 sm:p-8 space-y-3">
            <h2 className="font-display text-xl font-bold text-white">2. Information We Collect</h2>
            <ul className="list-disc pl-5 space-y-2 text-indigo-100/75">
              <li><strong className="text-white">Google OAuth Data:</strong> Full name, email address, and public avatar URL authorized when signing in.</li>
              <li><strong className="text-white">Author Profile &amp; Bio:</strong> Bio details you voluntarily enter to accompany published stories.</li>
              <li><strong className="text-white">User-Generated Content:</strong> Articles, titles, categories, cover photos, and engagement interactions you submit.</li>
              <li><strong className="text-white">Analytics Logs:</strong> Standard anonymized performance and page-view metrics via Vercel Analytics.</li>
            </ul>
          </section>

          <section className="liquid-glass-card rounded-3xl p-7 sm:p-8 space-y-3">
            <h2 className="font-display text-xl font-bold text-white">3. Google API Services User Data Policy Compliance</h2>
            <p>
              Our application adheres strictly to the{' '}
              <a
                href="https://developers.google.com/terms/api-services-user-data-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-200 hover:text-white underline underline-offset-4"
              >
                Google API Services User Data Policy
              </a>
              , including Limited Use requirements:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-indigo-100/75">
              <li>We request only minimal basic authentication scopes (<code className="font-mono text-xs text-blue-100">openid</code>, <code className="font-mono text-xs text-blue-100">profile</code>, <code className="font-mono text-xs text-blue-100">email</code>).</li>
              <li>We do <strong className="text-white">not</strong> sell, transfer, or rent Google user data to third parties or advertisers.</li>
              <li>We use your Google profile exclusively for authentication and author attribution.</li>
            </ul>
          </section>

          <section className="liquid-glass-subtle rounded-3xl p-7 sm:p-8 space-y-3">
            <h2 className="font-display text-xl font-bold text-white">4. Storage &amp; Your Rights</h2>
            <p>
              Data is stored securely on Google Cloud Platform and Firebase Firestore with TLS/SSL encryption in transit. You can delete published posts at any time, revoke Google account access at{' '}
              <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer" className="text-blue-200 hover:text-white underline underline-offset-4">
                myaccount.google.com/permissions
              </a>
              , or request account deletion by emailing{' '}
              <a href="mailto:tanakaprince49@gmail.com" className="text-blue-200 hover:text-white underline underline-offset-4">
                tanakaprince49@gmail.com
              </a>.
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
