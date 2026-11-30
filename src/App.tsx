import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { GoogleSearchSimulator } from './components/GoogleSearchSimulator';
import { HomePage } from './pages/HomePage';
import { BlogsPage } from './pages/BlogsPage';
import { AboutPage } from './pages/AboutPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { NowPage } from './pages/NowPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsOfServicePage } from './pages/TermsOfServicePage';
import { PressKitPage } from './pages/PressKitPage';
import { LinkupPage } from './pages/LinkupPage';
import { LinkyAiPage } from './pages/LinkyAiPage';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';

/** Every internal route the SPA owns (used for link interception + routing). */
const INTERNAL_PATHS = ['/', '/about', '/linkup', '/linky-ai', '/projects', '/now', '/blogs', '/contact', '/privacy', '/terms', '/press'];

const isInternalHref = (href: string) => {
  if (!href || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:')) return false;
  if (href.startsWith('#')) return false;
  if (href.startsWith('/blogs/')) return true;
  const clean = href.split('?')[0].split('#')[0];
  return INTERNAL_PATHS.includes(clean) || INTERNAL_PATHS.includes(`${clean}/`);
};

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return window.location.pathname.toLowerCase();
  });
  const [isSearchSimulatorOpen, setIsSearchSimulatorOpen] = useState(false);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname.toLowerCase());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Intercept every internal link so navigation stays instant (crawlers still get real hrefs)
  useEffect(() => {
    const handleLinkClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a');
      if (!target) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      const href = target.getAttribute('href');
      if (target.getAttribute('target') === '_blank') return;
      if (!href || !isInternalHref(href)) return;

      e.preventDefault();
      window.history.pushState({}, '', href);
      setCurrentPath(href.split('?')[0].toLowerCase());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    document.addEventListener('click', handleLinkClick);
    return () => document.removeEventListener('click', handleLinkClick);
  }, []);

  const navigateTo = (path: string) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path.toLowerCase());
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const isBlogsRoute = currentPath === '/blogs' || currentPath === '/blog' || currentPath.startsWith('/blogs/');
  const isAboutRoute = currentPath === '/about';
  const isLinkupRoute = currentPath === '/linkup';
  const isLinkyAiRoute = currentPath === '/linky-ai';
  const isProjectsRoute = currentPath === '/projects';
  const isNowRoute = currentPath === '/now';
  const isContactRoute = currentPath === '/contact';
  const isPrivacyRoute = currentPath === '/privacy';
  const isTermsRoute = currentPath === '/terms';
  // Unlisted press/photo library. Not linked in any navigation - see PressKitPage.
  const isPressRoute = currentPath === '/press';

  return (
    <div
      className={`min-h-screen flex flex-col font-sans selection:bg-sky-300/30 selection:text-white relative ${
        isBlogsRoute ? 'bg-white text-zinc-900' : 'soft-blue-canvas text-slate-100'
      }`}
    >
      {/* Subtle Atmospheric Light Orbs behind Liquid Glass (non-blogs routes) */}
      {!isBlogsRoute && (
        <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
          <div className="absolute -top-36 left-1/4 w-[520px] h-[520px] rounded-full bg-sky-300/[0.09] blur-[120px]" />
          <div className="absolute top-1/3 -right-24 w-[440px] h-[440px] rounded-full bg-blue-400/[0.08] blur-[120px]" />
          <div className="absolute bottom-0 left-1/3 w-[480px] h-[480px] rounded-full bg-sky-200/[0.05] blur-[130px]" />
        </div>
      )}

      {/* Persistent 3-Zone Liquid Glass Navigation Bar (hidden on dedicated Blogs editorial reader) */}
      {!isBlogsRoute && (
        <Navbar
          currentPath={currentPath}
          onOpenSearchSimulator={() => setIsSearchSimulatorOpen(true)}
        />
      )}

      {/* Route Switcher */}
      <main className="relative z-10 flex-1 w-full">
        {isBlogsRoute ? (
          <BlogsPage
            onNavigateHome={() => navigateTo('/')}
            initialPostSlug={currentPath.startsWith('/blogs/') ? decodeURIComponent(currentPath.replace('/blogs/', '')) : undefined}
          />
        ) : isAboutRoute ? (
          <AboutPage onOpenContact={() => navigateTo('/contact')} onNavigateHome={() => navigateTo('/')} />
        ) : isLinkupRoute ? (
          <LinkupPage />
        ) : isLinkyAiRoute ? (
          <LinkyAiPage />
        ) : isProjectsRoute ? (
          <ProjectsPage onNavigateBlogs={() => navigateTo('/blogs')} />
        ) : isNowRoute ? (
          <NowPage onOpenContact={() => navigateTo('/contact')} />
        ) : isContactRoute ? (
          <ContactPage />
        ) : isPrivacyRoute ? (
          <PrivacyPolicyPage
            onNavigateHome={() => navigateTo('/')}
            onNavigateBlogs={() => navigateTo('/blogs')}
          />
        ) : isTermsRoute ? (
          <TermsOfServicePage
            onNavigateHome={() => navigateTo('/')}
            onNavigateBlogs={() => navigateTo('/blogs')}
          />
        ) : isPressRoute ? (
          <PressKitPage />
        ) : (
          <HomePage
            onNavigateToBlogs={() => navigateTo('/blogs')}
            onOpenSearchSimulator={() => setIsSearchSimulatorOpen(true)}
          />
        )}
      </main>

      {/* Soft Blue Liquid Glass Footer - hidden on blogs page */}
      {!isBlogsRoute && <Footer />}

      {/* Secret Google Search Simulator Modal */}
      <GoogleSearchSimulator
        isOpen={isSearchSimulatorOpen}
        onClose={() => setIsSearchSimulatorOpen(false)}
      />

      {/* Vercel Tracking & Insights */}
      {isMounted && (
        <>
          <Analytics />
          <SpeedInsights />
        </>
      )}
    </div>
  );
}
