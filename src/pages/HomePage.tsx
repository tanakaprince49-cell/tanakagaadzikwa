import React, { useState, useEffect } from 'react';
import { Hero } from '../components/Hero';
import { projectsData } from '../data/projectsData';
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Send,
  CheckCircle2,
  AlertCircle,
  Bot,
  BookOpen,
  Code2,
  Compass,
  MapPin,
  Clock,
  Globe,
  Mail,
  X,
} from 'lucide-react';
import {
  GooglePlayLogo,
  WhatsAppLogo,
  TelegramLogo,
  LinkedInLogo,
  GmailLogo,
  LinkupLogo,
} from '../components/PlatformLogos';
import { GoogleSearchSimulator } from '../components/GoogleSearchSimulator';
import { BlogPost, UserProfile } from '../types';
import { getStoredBlogs } from '../data/blogsData';
import { getCurrentUser } from '../data/authData';
import { WriteBlogModal } from '../components/WriteBlogModal';
import { BlogReaderModal } from '../components/BlogReaderModal';
import { AuthModal } from '../components/AuthModal';
import { setHomeSeo } from '../utils/seo';

interface HomePageProps {
  onNavigateToBlogs?: () => void;
  onOpenSearchSimulator?: () => void;
}

const FEATURED_GALLERY = [
  {
    src: 'https://www.linkupbuild.com/images/tanaka/01-wetindey-tech-a16z-feature.jpg',
    alt: 'Tanaka Gaadzikwa featured on Wetindey Tech',
    title: 'Wetindey Tech Feature',
    caption: 'Media spotlight',
    fit: 'contain' as const,
  },
  {
    src: 'https://www.linkupbuild.com/images/tanaka/09-linkedin-2k-followers-thank-you.jpg',
    alt: 'Tanaka Gaadzikwa celebrating 2,000+ LinkedIn followers',
    title: '2K+ Followers',
    caption: 'LinkedIn milestone',
    fit: 'contain' as const,
  },
  {
    src: 'https://www.linkupbuild.com/images/tanaka/13-tanaka-beanie-field-smiling.jpg',
    alt: 'Smiling portrait of Tanaka Gaadzikwa outdoors in Harare, Zimbabwe',
    title: 'Harare, Zimbabwe',
    caption: 'Founder portrait',
    fit: 'cover' as const,
  },
  {
    src: 'https://www.linkupbuild.com/images/tanaka/02-building-the-future-poster.jpg',
    alt: 'Building the Future with Tanaka Gaadzikwa poster',
    title: 'Building the Future',
    caption: 'Future leaders',
    fit: 'contain' as const,
  },
  {
    src: 'https://www.linkupbuild.com/images/tanaka/08-tanaka-fisheye-field-clean.jpg',
    alt: 'Wide-angle outdoor portrait of Tanaka Gaadzikwa',
    title: 'Field Perspective',
    caption: 'Wide-angle frame',
    fit: 'cover' as const,
  },
  {
    src: 'https://www.linkupbuild.com/images/tanaka/16-tanaka-beanie-peace-sign-smile.jpg',
    alt: 'Tanaka Gaadzikwa smiling with a peace sign outdoors in Zimbabwe',
    title: 'Everyday Energy',
    caption: 'Zimbabwe outdoors',
    fit: 'cover' as const,
  },
];

const JOURNEY_STAGES = [
  {
    step: '01',
    phase: 'Curiosity & Discovery',
    title: 'Discovering the possibilities of technology',
    body: 'My interest started with a simple question: what if I could build the products I imagine instead of only using what others create? That curiosity opened the door to entrepreneurship, software, and digital product building.',
  },
  {
    step: '02',
    phase: 'Execution & Practice',
    title: 'Learning by shipping real systems',
    body: 'I focused on turning ideas into working applications—learning interfaces, APIs, databases, and user experience through hands-on execution rather than theory alone.',
  },
  {
    step: '03',
    phase: 'Artificial Intelligence',
    title: 'Applying AI to human connection',
    body: 'I became fascinated by how intelligent systems can help people discover opportunities, automate friction, and connect with the right collaborators—leading directly to Linky AI.',
  },
  {
    step: '04',
    phase: 'Venture Building',
    title: 'Founding LINKUP independently',
    body: 'LINKUP grew into my flagship venture: an AI-powered networking platform connecting founders, developers, designers, and ambitious builders across emerging markets and globally.',
  },
  {
    step: '05',
    phase: 'Long Horizon',
    title: 'Building enduring businesses from Harare',
    body: 'Focused on sustainable companies, product craftsmanship, and proving that world-class innovation can come from anywhere—including Zimbabwe.',
  },
];

const AI_TOPICS = [
  {
    title: 'Conversational AI Agents',
    body: 'Natural-language interfaces that simplify complex workflows and guide founders toward high-signal decisions without removing human judgment.',
  },
  {
    title: 'AI-Powered Matchmaking',
    body: 'Pairing complementary skills, ambitions, and project needs rather than shallow keyword overlaps—the core intelligence inside LINKUP and Linky AI.',
  },
  {
    title: 'Semantic Search & Representation',
    body: 'Modeling intent and context with embeddings so software understands meaningful relationships between people, ideas, and opportunities.',
  },
  {
    title: 'Emerging Market Technology',
    body: 'Designing resilient, accessible software from Zimbabwe for global audiences across varied connectivity and resource environments.',
  },
];

const PRINCIPLES = [
  {
    num: '01',
    title: 'Action creates information',
    body: 'Shipping reveals truths that speculation never can. Spend less time guessing and more time building.',
  },
  {
    num: '02',
    title: 'Small gains compound',
    body: 'Meaningful breakthroughs emerge from consistent, focused improvements stacked day after day.',
  },
  {
    num: '03',
    title: 'Solve real friction',
    body: 'Judge products by the problem they remove for users, not how impressive they sound in a deck.',
  },
  {
    num: '04',
    title: 'Geography is not a ceiling',
    body: 'World-class businesses can be conceived, built, and scaled from Harare, Zimbabwe.',
  },
  {
    num: '05',
    title: 'Distribution travels with product',
    body: 'Even great software creates zero impact if nobody finds it. Build and distribute in tandem.',
  },
  {
    num: '06',
    title: 'Think in decades',
    body: 'Aim for durable businesses, real trust, and value that outlasts short-term hype cycles.',
  },
];

const EXPERTISE = [
  'Entrepreneurship',
  'Artificial Intelligence',
  'AI Agents',
  'AI Automation',
  'Startup Building',
  'Product Development',
  'AI-Powered Networking',
  'Software Development',
  'Technology Innovation',
  'Community Building',
];

export const HomePage: React.FC<HomePageProps> = ({
  onNavigateToBlogs,
  onOpenSearchSimulator,
}) => {
  const linkup = projectsData.find((p) => p.id === 'linkup') || projectsData[0];

  useEffect(() => {
    setHomeSeo();
  }, []);

  useEffect(() => {
    const hash = window.location.hash.replace('#', '').toLowerCase();
    if (!hash) return;
    const mapped =
      hash === 'companies' || hash === 'projects'
        ? 'ventures'
        : hash === 'ai-tech'
          ? 'ai'
          : hash;
    const el = document.getElementById(mapped);
    if (el) {
      setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
    }
  }, []);

  const [, setBlogs] = useState<BlogPost[]>(() => getStoredBlogs());
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => getCurrentUser());
  const [isWriteBlogOpen, setIsWriteBlogOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [selectedBlogPost, setSelectedBlogPost] = useState<BlogPost | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    honeypot: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isSearchSimulatorOpen, setIsSearchSimulatorOpen] = useState(false);
  const [activeGalleryPhoto, setActiveGalleryPhoto] = useState<(typeof FEATURED_GALLERY)[number] | null>(null);

  useEffect(() => {
    const handleUpdate = () => setBlogs(getStoredBlogs());
    const handleAuth = () => setCurrentUser(getCurrentUser());
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveGalleryPhoto(null);
    };
    window.addEventListener('tg_blogs_updated', handleUpdate);
    window.addEventListener('tg_auth_changed', handleAuth);
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('tg_blogs_updated', handleUpdate);
      window.removeEventListener('tg_auth_changed', handleAuth);
      window.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const normalized = sectionId.toLowerCase();
    if (normalized === 'writing' || normalized === 'blogs') {
      if (onNavigateToBlogs) onNavigateToBlogs();
      return;
    }
    const targetId =
      normalized === 'companies' || normalized === 'projects'
        ? 'ventures'
        : normalized === 'ai-tech'
          ? 'ai'
          : normalized;
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenWriteBlog = () => {
    if (!currentUser) {
      setIsAuthModalOpen(true);
    } else {
      setIsWriteBlogOpen(true);
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (formData.honeypot) {
      setSubmitted(true);
      return;
    }

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError('Please fill in all fields before sending.');
      return;
    }

    if (!formData.email.includes('@') || !formData.email.includes('.')) {
      setError('Please enter a valid email address.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 650);
  };

  return (
    <div className="relative w-full text-white min-h-screen">
      {/* 1. COMPACT FRAMED HERO BANNER */}
      <Hero
        onScrollDown={() => scrollToSection('about')}
        onNavigate={scrollToSection}
        onOpenSearchSimulator={() =>
          onOpenSearchSimulator ? onOpenSearchSimulator() : setIsSearchSimulatorOpen(true)
        }
        onNavigateToBlogs={onNavigateToBlogs}
      />

      {/* 2. SCROLLABLE FROSTED LIQUID GLASS SECTIONS */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 pt-8 sm:pt-12 pb-14 sm:pb-20 space-y-20 sm:space-y-28">
        {/* === ABOUT & PUBLIC KNOWLEDGE PROFILE === */}
        <section id="about" className="scroll-mt-24 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 px-1">
            <div className="space-y-2">
              <p className="text-sm text-blue-200 font-medium">
                01 · Public Knowledge Profile
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Entrepreneur and Businessman
              </h2>
            </div>

            <a
              href="/about"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-200 hover:text-white transition-colors self-start sm:self-end shrink-0"
            >
              <span>Read full biography</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Bio Narrative White Glass Panel */}
            <article className="lg:col-span-7 liquid-glass-card rounded-3xl p-7 sm:p-10 flex flex-col justify-between gap-8">
              <div className="space-y-5 text-[15px] sm:text-base text-indigo-100/90 leading-relaxed">
                <p>
                  <strong className="text-white font-semibold">Tanaka Gaadzikwa</strong> (Tanaka Prince Gaadzikwa) is a Zimbabwean entrepreneur and businessman, Founder &amp; CEO of{' '}
                  <a href="/linkup" className="text-blue-200 hover:text-white underline decoration-blue-300/60 underline-offset-4 font-medium">
                    LINKUP
                  </a>
                  , Founder of{' '}
                  <a href="/linky-ai" className="text-blue-200 hover:text-white underline decoration-blue-300/60 underline-offset-4 font-medium">
                    Linky AI
                  </a>
                  , AI product builder, and Scout at LvlUp Ventures — based in Harare, Zimbabwe.
                </p>
                <p>
                  Widely recognized as the <strong className="text-blue-100">Startup Cupid</strong> and{' '}
                  <strong className="text-blue-100">The Minister of AI</strong>, he focuses on building practical technology products, advancing AI-powered networking, and championing overlooked founders across emerging markets.
                </p>
                <blockquote className="pt-4 border-t border-white/15 text-base sm:text-lg text-indigo-50 leading-relaxed">
                  &ldquo;I&apos;m not here to pretend I&apos;ve figured everything out. I&apos;m here to build, learn, and see how far execution can take me.&rdquo;
                </blockquote>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="https://linkupbuild.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass-button inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm"
                >
                  <LinkupLogo className="w-4 h-4" />
                  <span>Explore LINKUP</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/tanaka-gaadzikwa-a7bb1335b/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass-chip inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-white"
                >
                  <LinkedInLogo className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://github.com/tanakaprince49-cell/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass-chip inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-white"
                >
                  <Code2 className="w-4 h-4 text-blue-200" />
                  <span>GitHub</span>
                </a>
              </div>
            </article>

            {/* Quick Facts White Frosted Glass Sheet */}
            <aside className="lg:col-span-5 liquid-glass-subtle rounded-3xl p-7 sm:p-9 flex flex-col justify-between gap-6">
              <div className="space-y-1">
                <h3 className="font-display text-lg font-semibold text-white">Verified Profile Facts</h3>
                <p className="text-xs text-indigo-200/70">Official public summary</p>
              </div>

              <dl className="divide-y divide-white/15 text-sm">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-indigo-200/70 shrink-0">Primary Role</dt>
                  <dd className="text-white font-medium text-right">Entrepreneur and Businessman</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-indigo-200/70 shrink-0">Born</dt>
                  <dd className="text-white font-medium text-right tabular-nums">November 20, 2010</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-indigo-200/70 shrink-0">Base</dt>
                  <dd className="text-white font-medium text-right">Harare, Zimbabwe</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-indigo-200/70 shrink-0">Nationality</dt>
                  <dd className="text-white font-medium text-right">Zimbabwean</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-indigo-200/70 shrink-0">Languages</dt>
                  <dd className="text-white font-medium text-right">English, Shona</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-indigo-200/70 shrink-0">Education</dt>
                  <dd className="text-white font-medium text-right">Secondary education, Zimbabwe</dd>
                </div>
                <div className="pt-3 flex justify-between gap-4">
                  <dt className="text-indigo-200/70 shrink-0">Known As</dt>
                  <dd className="text-blue-200 font-medium text-right">Startup Cupid · The Minister of AI</dd>
                </div>
              </dl>
            </aside>
          </div>

          {/* Proof Metrics Frosted Strip */}
          <div className="liquid-glass-subtle rounded-3xl px-7 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
            <div className="space-y-1">
              <div className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">77+</div>
              <p className="text-xs sm:text-sm text-indigo-100/75">Active founders on LINKUP</p>
            </div>
            <div className="space-y-1 lg:border-l lg:border-white/15 lg:pl-6">
              <div className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">~2,500</div>
              <p className="text-xs sm:text-sm text-indigo-100/75">LinkedIn followers</p>
            </div>
            <div className="space-y-1 lg:border-l lg:border-white/15 lg:pl-6">
              <div className="font-display text-2xl sm:text-3xl font-bold text-white">Google Play</div>
              <p className="text-xs sm:text-sm text-indigo-100/75">LINKUP live on Android &amp; web</p>
            </div>
            <div className="space-y-1 lg:border-l lg:border-white/15 lg:pl-6">
              <div className="font-display text-2xl sm:text-3xl font-bold text-white">PromptHall</div>
              <p className="text-xs sm:text-sm text-indigo-100/75">Nov 2026 seminar speaker invite</p>
            </div>
          </div>
        </section>

        {/* === FEATURED GALLERY (6 CURATED PHOTOS) === */}
        <section id="gallery" className="scroll-mt-24 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 px-1">
            <div className="space-y-1.5">
              <p className="text-sm text-blue-200 font-medium">
                Media &amp; Portraits
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Featured moments
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-indigo-100/75">
              Click any photo to view full size
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {FEATURED_GALLERY.map((photo) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setActiveGalleryPhoto(photo)}
                className="liquid-glass-card rounded-2xl p-2 text-left group cursor-pointer flex flex-col gap-2.5 focus:outline-none"
              >
                <div className="relative w-full aspect-[3/4] rounded-xl overflow-hidden bg-[#040229]/80">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className={`w-full h-full transition-transform duration-300 group-hover:scale-[1.03] ${
                      photo.fit === 'contain' ? 'object-contain' : 'object-cover object-center'
                    }`}
                  />
                </div>
                <div className="px-1.5 pb-1">
                  <p className="text-xs sm:text-sm font-semibold text-white truncate">
                    {photo.title}
                  </p>
                  <p className="text-[11px] text-indigo-200/75 truncate">
                    {photo.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* === JOURNEY === */}
        <section id="journey" className="scroll-mt-24 space-y-8">
          <div className="space-y-2 px-1 max-w-2xl">
            <p className="text-sm text-blue-200 font-medium">
              02 · The Journey
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              From curiosity to building ventures
            </h2>
          </div>

          <div className="liquid-glass-card rounded-3xl px-7 sm:px-10 py-2 divide-y divide-white/15">
            {JOURNEY_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="py-7 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-start"
              >
                <div className="md:col-span-4 flex items-baseline gap-3">
                  <span className="text-xs text-blue-200 font-semibold tabular-nums shrink-0">
                    {stage.step}
                  </span>
                  <span className="text-xs text-indigo-200/70 font-medium">
                    {stage.phase}
                  </span>
                </div>
                <div className="md:col-span-8 space-y-2">
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
                    {stage.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-indigo-100/75 leading-relaxed">
                    {stage.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* === VENTURES & PROJECTS === */}
        <section id="ventures" className="scroll-mt-24 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 px-1">
            <div className="space-y-2">
              <p className="text-sm text-blue-200 font-medium">
                03 · Ventures &amp; Products
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                LINKUP, Linky AI &amp; shipped work
              </h2>
            </div>

            <a
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-200 hover:text-white transition-colors self-start sm:self-end shrink-0"
            >
              <span>All projects</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Flagship LINKUP Bento Card */}
            <article className="lg:col-span-8 liquid-glass-card rounded-3xl p-7 sm:p-10 flex flex-col justify-between gap-8">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-blue-200 font-medium">
                  <LinkupLogo className="w-4 h-4 text-blue-200" />
                  <span>Flagship Venture</span>
                  <span aria-hidden="true" className="text-indigo-200/60">·</span>
                  <span className="text-indigo-100/75">Founded independently by Tanaka Gaadzikwa</span>
                </div>

                <h3 className="font-display text-2xl sm:text-4xl font-bold text-white tracking-tight">
                  LINKUP — The Matchmaker for Builders
                </h3>

                <p className="text-[15px] sm:text-base text-indigo-100/90 leading-relaxed max-w-2xl">
                  {linkup.summary} Built to replace cold outreach with intent-based introductions among founders, developers, and designers.
                </p>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-blue-100 font-medium pt-1">
                  {linkup.techStack.map((tech, idx) => (
                    <React.Fragment key={tech}>
                      <span>{tech}</span>
                      {idx < linkup.techStack.length - 1 && (
                        <span aria-hidden="true" className="text-indigo-200/60">·</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-white/15">
                <a
                  href="https://play.google.com/store/apps/details?id=com.tana.linkup"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass-button inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm"
                >
                  <GooglePlayLogo className="w-4 h-4" />
                  <span>Google Play</span>
                </a>
                <a
                  href="https://linkupbuild.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass-chip inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-white"
                >
                  <span>Visit linkupbuild.com</span>
                  <ExternalLink className="w-3.5 h-3.5 text-blue-200" />
                </a>
                <a
                  href="/linkup"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium text-blue-200 hover:text-white transition-colors"
                >
                  <span>Read overview</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </article>

            {/* Linky AI Companion Card */}
            <article className="lg:col-span-4 liquid-glass-card rounded-3xl p-7 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <Bot className="w-7 h-7 text-blue-200" />
                <div className="space-y-2">
                  <p className="text-xs text-blue-200 font-medium">AI Engine</p>
                  <h3 className="font-display text-2xl font-bold text-white">Linky AI</h3>
                </div>
                <p className="text-sm text-indigo-100/75 leading-relaxed">
                  Conversational matchmaking assistant that interprets startup goals in natural language and connects founders with complementary collaborators inside LINKUP.
                </p>
              </div>

              <a
                href="/linky-ai"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-200 hover:text-white transition-colors pt-4 border-t border-white/15"
              >
                <span>Explore Linky AI</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </article>

            {/* Blogs & Perspectives Spotlight */}
            <article className="lg:col-span-6 liquid-glass-subtle rounded-3xl p-7 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-blue-200 font-medium">
                  <BookOpen className="w-4 h-4" />
                  <span>Editorial &amp; Open Publishing</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-white">Blogs &amp; Perspectives Hub</h3>
                <p className="text-sm text-indigo-100/75 leading-relaxed">
                  Read essays on startups, AI agents, and building from Zimbabwe — or publish your own story with author profiles and search-ready structure.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/15">
                <button
                  type="button"
                  onClick={() => (onNavigateToBlogs ? onNavigateToBlogs() : (window.location.href = '/blogs'))}
                  className="liquid-glass-button inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm cursor-pointer"
                >
                  <span>Visit Blogs</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a href="/now" className="text-sm font-medium text-blue-200 hover:text-white transition-colors">
                  See what I&apos;m doing now →
                </a>
              </div>
            </article>

            {/* Open Source & Affiliations */}
            <article className="lg:col-span-6 liquid-glass-subtle rounded-3xl p-7 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-blue-200 font-medium">
                  <Globe className="w-4 h-4" />
                  <span>Ecosystem &amp; Open Source</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-white">LvlUp Ventures &amp; GitHub</h3>
                <p className="text-sm text-indigo-100/75 leading-relaxed">
                  Alongside leading LINKUP, Tanaka serves as a Scout at LvlUp Ventures and shares ongoing AI agent experiments, web tools, and prototypes on GitHub.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-5 pt-4 border-t border-white/15 text-sm font-medium">
                <a
                  href="https://github.com/tanakaprince49-cell/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-blue-200 hover:text-white transition-colors"
                >
                  <span>GitHub profile</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/tanaka-gaadzikwa-a7bb1335b/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-indigo-100/75 hover:text-white transition-colors"
                >
                  <span>LinkedIn network</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          </div>
        </section>

        {/* === AI & TECHNOLOGY FOCUS === */}
        <section id="ai" className="scroll-mt-24 space-y-8">
          <div className="space-y-2 px-1 max-w-2xl">
            <p className="text-sm text-blue-200 font-medium">
              04 · AI &amp; Expertise
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Exploring what practical AI makes possible
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {AI_TOPICS.map((topic, idx) => (
              <div key={topic.title} className="liquid-glass-card rounded-3xl p-7 sm:p-8 space-y-3">
                <span className="text-xs text-blue-200 font-semibold tabular-nums">0{idx + 1}</span>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
                  {topic.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-indigo-100/75 leading-relaxed">
                  {topic.body}
                </p>
              </div>
            ))}
          </div>

          {/* Areas of Expertise as clean unboxed typographic line */}
          <div className="liquid-glass-subtle rounded-2xl px-6 py-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-sm text-indigo-100/90">
            <span className="text-xs text-blue-200 font-semibold mr-2">
              Expertise
            </span>
            {EXPERTISE.map((item, idx) => (
              <React.Fragment key={item}>
                <span>{item}</span>
                {idx < EXPERTISE.length - 1 && (
                  <span aria-hidden="true" className="text-indigo-200/60">·</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </section>

        {/* === PHILOSOPHY & RECOGNITION === */}
        <section id="philosophy" className="scroll-mt-24 space-y-8">
          <div className="space-y-2 px-1 max-w-2xl">
            <p className="text-sm text-blue-200 font-medium">
              05 · Philosophy &amp; Recognition
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Principles behind the execution
            </h2>
          </div>

          {/* Monikers Pair */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="liquid-glass-card rounded-3xl p-7 sm:p-9 space-y-3">
              <p className="text-xs text-blue-200 font-medium">
                Recognizable Title
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Startup Cupid
              </h3>
              <p className="text-sm sm:text-[15px] text-indigo-100/75 leading-relaxed">
                Earned for building LINKUP — an AI-powered platform dedicated to pairing ambitious founders, engineers, and designers around real ideas.
              </p>
            </div>

            <div className="liquid-glass-card rounded-3xl p-7 sm:p-9 space-y-3">
              <p className="text-xs text-blue-200 font-medium">
                AI Specialization
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                The Minister of AI
              </h3>
              <p className="text-sm sm:text-[15px] text-indigo-100/75 leading-relaxed">
                Reflects a hands-on obsession with AI agents, intelligent automation, semantic discovery, and building practical products from Harare, Zimbabwe.
              </p>
            </div>
          </div>

          {/* 6 Execution Principles */}
          <div className="liquid-glass-subtle rounded-3xl p-7 sm:p-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
            {PRINCIPLES.map((p) => (
              <div key={p.num} className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-blue-200 font-semibold tabular-nums">
                  <Compass className="w-3.5 h-3.5" />
                  <span>{p.num}</span>
                </div>
                <h4 className="font-display text-lg font-semibold text-white">{p.title}</h4>
                <p className="text-sm text-indigo-100/75 leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* === CONTACT & DIRECT NOTE === */}
        <section id="contact" className="scroll-mt-24 space-y-8">
          <div className="space-y-2 px-1 max-w-2xl">
            <p className="text-sm text-blue-200 font-medium">
              06 · Connect
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Let&apos;s build something meaningful
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Digital HQ & Channels */}
            <div className="lg:col-span-5 liquid-glass-subtle rounded-3xl p-7 sm:p-9 flex flex-col justify-between gap-8">
              <div className="space-y-5">
                <p className="text-sm sm:text-[15px] text-indigo-100/75 leading-relaxed">
                  Open to conversations with founders, investors, developers, designers, and event organizers worldwide.
                </p>

                <div className="divide-y divide-white/15 text-sm">
                  <a
                    href="mailto:tanakaprince49@gmail.com"
                    className="py-3.5 flex items-center justify-between gap-3 text-indigo-50 hover:text-blue-200 transition-colors"
                  >
                    <span className="inline-flex items-center gap-2.5 text-sm">
                      <Mail className="w-4 h-4 text-blue-200 shrink-0" />
                      tanakaprince49@gmail.com
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-blue-300 shrink-0" />
                  </a>
                  <div className="py-3.5 flex items-center gap-2.5 text-indigo-50">
                    <MapPin className="w-4 h-4 text-blue-200 shrink-0" />
                    <span>Harare, Zimbabwe</span>
                  </div>
                  <div className="py-3.5 flex items-center gap-2.5 text-indigo-100/75 text-xs sm:text-sm">
                    <Clock className="w-4 h-4 text-blue-300 shrink-0" />
                    <span>Central Africa Time (UTC+2)</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-5 gap-2.5 pt-2">
                <a
                  href="https://play.google.com/store/apps/details?id=com.tana.linkup"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass-chip h-12 rounded-xl flex items-center justify-center text-indigo-50"
                  title="Google Play"
                  aria-label="Google Play"
                >
                  <GooglePlayLogo className="w-5 h-5" />
                </a>
                <a
                  href="https://wa.me/263780011810"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass-chip h-12 rounded-xl flex items-center justify-center text-indigo-50"
                  title="WhatsApp"
                  aria-label="WhatsApp"
                >
                  <WhatsAppLogo className="w-5 h-5" />
                </a>
                <a
                  href="https://t.me/tanaka_93"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass-chip h-12 rounded-xl flex items-center justify-center text-indigo-50"
                  title="Telegram"
                  aria-label="Telegram"
                >
                  <TelegramLogo className="w-5 h-5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/tanaka-gaadzikwa-a7bb1335b/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass-chip h-12 rounded-xl flex items-center justify-center text-indigo-50"
                  title="LinkedIn"
                  aria-label="LinkedIn"
                >
                  <LinkedInLogo className="w-5 h-5" />
                </a>
                <a
                  href="mailto:tanakaprince49@gmail.com"
                  className="liquid-glass-chip h-12 rounded-xl flex items-center justify-center text-indigo-50"
                  title="Email"
                  aria-label="Email"
                >
                  <GmailLogo className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Direct Note White Frosted Form */}
            <div className="lg:col-span-7 liquid-glass-card rounded-3xl p-7 sm:p-9">
              {submitted ? (
                <div className="h-full min-h-[280px] flex flex-col items-center justify-center text-center space-y-4">
                  <CheckCircle2 className="w-11 h-11 text-blue-300" />
                  <h3 className="font-display text-2xl font-bold text-white">Message sent</h3>
                  <p className="text-sm text-indigo-100/75 max-w-md leading-relaxed">
                    Thank you, {formData.name}. Your note has been logged for follow-up at{' '}
                    <span className="text-white font-medium">{formData.email}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', message: '', honeypot: '' });
                    }}
                    className="liquid-glass-chip px-5 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-white cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="space-y-1 pb-1">
                    <h3 className="font-display text-xl font-bold text-white">Send a direct note</h3>
                    <p className="text-xs sm:text-sm text-indigo-100/75">
                      Clear context and direct questions — usually replies within 24–48 hours.
                    </p>
                  </div>

                  {error && (
                    <div className="p-3 rounded-xl bg-rose-400/15 border border-red-400/35 text-xs text-rose-200 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <input
                    type="text"
                    name="contact_honeypot"
                    value={formData.honeypot}
                    onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="home-contact-name" className="text-xs font-medium text-indigo-100/90">
                        Your Name
                      </label>
                      <input
                        id="home-contact-name"
                        type="text"
                        placeholder="Full name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="liquid-glass-input w-full px-4 py-3 text-sm rounded-xl text-white placeholder-indigo-200/50 focus:outline-none"
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="home-contact-email" className="text-xs font-medium text-indigo-100/90">
                        Email Address
                      </label>
                      <input
                        id="home-contact-email"
                        type="email"
                        placeholder="you@domain.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="liquid-glass-input w-full px-4 py-3 text-sm rounded-xl text-white placeholder-indigo-200/50 focus:outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="home-contact-message" className="text-xs font-medium text-indigo-100/90">
                      Message
                    </label>
                    <textarea
                      id="home-contact-message"
                      rows={4}
                      placeholder="What are you building or looking to collaborate on?"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="liquid-glass-input w-full px-4 py-3 text-sm rounded-xl text-white placeholder-indigo-200/50 focus:outline-none resize-none leading-relaxed"
                      required
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <a
                      href="/contact"
                      className="text-xs sm:text-sm text-blue-200 hover:text-white font-medium transition-colors"
                    >
                      Open full contact page →
                    </a>
                    <button
                      type="submit"
                      disabled={loading}
                      className="liquid-glass-button inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm disabled:opacity-50 cursor-pointer"
                    >
                      {loading ? (
                        <span>Sending...</span>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* Secret Google Search Simulator Modal */}
      <GoogleSearchSimulator
        isOpen={isSearchSimulatorOpen}
        onClose={() => setIsSearchSimulatorOpen(false)}
      />

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={(user) => {
          setCurrentUser(user);
          setIsWriteBlogOpen(true);
        }}
      />

      {/* Write Blog Modal */}
      <WriteBlogModal
        isOpen={isWriteBlogOpen}
        onClose={() => setIsWriteBlogOpen(false)}
        onPublished={(newPost) => {
          setBlogs(getStoredBlogs());
          setSelectedBlogPost(newPost);
        }}
        currentUser={currentUser}
        onRequireAuth={() => {
          setIsWriteBlogOpen(false);
          setIsAuthModalOpen(true);
        }}
      />

      {/* Blog Reader Modal */}
      <BlogReaderModal
        post={selectedBlogPost}
        onClose={() => setSelectedBlogPost(null)}
        onOpenWriteBlog={handleOpenWriteBlog}
        onPostDeleted={() => setBlogs(getStoredBlogs())}
        currentUser={currentUser}
      />

      {/* Full-Size Gallery Lightbox */}
      {activeGalleryPhoto && (
        <div
          className="fixed inset-0 z-50 bg-[#050336]/82 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
          onClick={() => setActiveGalleryPhoto(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeGalleryPhoto.title}
        >
          <div
            className="relative max-w-2xl w-full liquid-glass-card rounded-3xl p-4 sm:p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-base sm:text-lg font-semibold text-white">
                  {activeGalleryPhoto.title}
                </h3>
                <p className="text-xs text-indigo-200/75">
                  {activeGalleryPhoto.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveGalleryPhoto(null)}
                className="p-2 rounded-xl liquid-glass-chip text-white cursor-pointer"
                aria-label="Close photo preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="w-full max-h-[72vh] rounded-2xl overflow-hidden bg-[#040229]/80 flex items-center justify-center">
              <img
                src={activeGalleryPhoto.src}
                alt={activeGalleryPhoto.alt}
                className="max-h-[72vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
