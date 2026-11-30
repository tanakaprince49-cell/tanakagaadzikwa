/**
 * Single source of truth for site identity, the Tanaka Gaadzikwa entity graph
 * and every public route.
 *
 * Imported by:
 *  - src/utils/seo.ts        (runtime <head> / JSON-LD updates in the SPA)
 *  - scripts/prerender.mjs   (build-time static HTML for crawlers)
 *
 * Keep it dependency-free plain JS so both TypeScript and Node can read it.
 */

import { PHOTOS, PHOTO_LICENSE } from './photoGallery.js';

export const SITE = {
  origin: 'https://www.tanakagaadzikwa.com',
  name: 'Tanaka Gaadzikwa',
  legalName: 'Tanaka Prince Gaadzikwa',
  siteName: 'Tanaka Gaadzikwa Official Website',
  title: 'Tanaka Gaadzikwa | Entrepreneur and Businessman · Founder & CEO of LINKUP',
  shortTitle: 'Tanaka Gaadzikwa',
  description:
    'Tanaka Gaadzikwa is a Zimbabwean entrepreneur and businessman, Founder & CEO of LINKUP and Linky AI, AI product builder & Scout at LvlUp Ventures in Harare, Zimbabwe.',
  logo: 'https://www.tanakagaadzikwa.com/favicon-512x512.png',
  logoWidth: 512,
  logoHeight: 512,
  portrait: 'https://i.ibb.co/pvvN63sV/20260526-181511.webp',
  email: 'tanakaprince49@gmail.com',
  phone: '+263780011810',
  twitter: '@TGaadzikwa',
  locale: 'en_US',
  language: 'en',
  country: 'ZW',
  foundingLocation: 'Harare, Zimbabwe',
  foundingDate: '2024-01-01',
};

/** Absolute URL for every on-domain press photo (used by Person.image + sitemaps). */
export const PHOTO_URLS = PHOTOS.map((photo) => `${SITE.origin}${photo.src}`);

/** Stable node identifiers - referenced across every page so Google merges the entity. */
export const IDS = {
  person: `${SITE.origin}/#person`,
  website: `${SITE.origin}/#website`,
  profilePage: `${SITE.origin}/#profilepage`,
  organization: `${SITE.origin}/#organization`,
  linkup: `${SITE.origin}/#linkup`,
  linkyAi: `${SITE.origin}/#linky-ai`,
  lvlup: `${SITE.origin}/#lvlup-ventures`,
  prompthall: `${SITE.origin}/#prompthall-2026`,
  faq: `${SITE.origin}/#faq`,
  image: `${SITE.origin}/#primaryimage`,
};

/**
 * The portraits that were already live on the home page. Kept as their own
 * export because the image sitemap may only list images that actually appear on
 * the URL it declares - these five do, the /press library does not.
 */
export const HOME_PORTRAITS = [
  'https://i.ibb.co/pvvN63sV/20260526-181511.webp',
  'https://i.ibb.co/sdcn3p4x/IMG-20260930-WA0001.webp',
  'https://i.ibb.co/WNGVKXg6/IMG-20260930-WA0000.webp',
  'https://i.ibb.co/DHnTYFLF/IMG-20260730-114833.webp',
  'https://i.ibb.co/BHN84Z9M/20260526-181536.webp',
  'https://i.ibb.co/DHnKZWtw/20250411-090522.webp',
  'https://i.ibb.co/Q7ww6xBh/20250411-090743.webp',
  'https://i.ibb.co/szxQw83/20250411-090734.webp',
];

/**
 * Profiles that already exist and are live. Every one of these should link back to
 * https://www.tanakagaadzikwa.com/ - that reciprocal link is what closes the loop
 * and lets Google merge them into a single person.
 */
export const BASE_SAMEAS = [
  'https://www.tanakagaadzikwa.com/',
  'https://tanakagaadzikwa.com/',
  'https://linkupbuild.com/',
  'https://www.linkedin.com/in/tanaka-gaadzikwa-a7bb1335b/',
  'https://github.com/tanakaprince49-cell/',
  'https://x.com/TGaadzikwa',
  'https://instagram.com/talala2694',
  'https://youtube.com/@neverletbrocook0',
  'https://t.me/tanaka_93',
  'https://play.google.com/store/apps/details?id=com.tana.linkup',
];

/**
 * Identity databases that do NOT exist for Tanaka yet.
 *
 * Fill these in the moment each profile is created, then `npm run build`. Empty
 * strings are skipped by the `.filter(Boolean)` below, so the JSON-LD can never
 * point at a URL that 404s - a broken sameAs actively damages entity confidence.
 *
 * Full instructions: entity/KNOWLEDGE-PANEL-PLAYBOOK.md
 */
export const EXTRA_PROFILES = {
  // e.g. 'https://www.wikidata.org/wiki/Q123456789'
  wikidata: '',
  // e.g. 'https://www.crunchbase.com/person/tanaka-gaadzikwa'
  crunchbase: '',
  // Only when an independent editor creates a Wikipedia article - never before.
  wikipedia: '',
};

export const PERSON = {
  '@type': 'Person',
  '@id': IDS.person,
  name: 'Tanaka Gaadzikwa',
  givenName: 'Tanaka',
  additionalName: 'Prince',
  familyName: 'Gaadzikwa',
  gender: 'Male',
  alternateName: [
    'Tanaka Prince Gaadzikwa',
    'Prince Gaadzikwa',
    'Startup Cupid',
    'The Startup Cupid',
    'The Minister of AI',
    'Minister of AI',
    'Tanaka Gahadzikwa',
    'Gahadzikwa',
  ],
  disambiguatingDescription:
    'Tanaka Gaadzikwa (full name Tanaka Prince Gaadzikwa; often phonetically searched as Tanaka Gahadzikwa) is a 16-year-old Zimbabwean entrepreneur and businessman, Founder & CEO of LINKUP, creator of Linky AI, AI product builder, and Scout at LvlUp Ventures, based in Harare, Zimbabwe and pursuing secondary education in Zimbabwe. Known as Startup Cupid and The Minister of AI.',
  url: `${SITE.origin}/`,
  mainEntityOfPage: `${SITE.origin}/`,
  jobTitle:
    'Entrepreneur and Businessman, Founder & CEO of LINKUP, Technology Entrepreneur, AI Product Builder, Founder of Linky AI, Scout at LvlUp Ventures',
  hasOccupation: [
    {
      '@type': 'Occupation',
      name: 'Entrepreneur',
      sameAs: 'https://www.wikidata.org/wiki/Q131524',
      occupationLocation: { '@type': 'City', name: 'Harare' },
    },
    {
      '@type': 'Occupation',
      name: 'Businessman',
      sameAs: 'https://www.wikidata.org/wiki/Q43845',
      occupationLocation: { '@type': 'City', name: 'Harare' },
    },
    {
      '@type': 'Occupation',
      name: 'Founder & CEO of LINKUP',
      occupationLocation: { '@type': 'City', name: 'Harare' },
      skills:
        'Entrepreneurship, Business Leadership, Startup Building, Artificial Intelligence, AI Agents, Autonomous AI Agents, AI Automation, AI Workflow Automation, Generative AI, Large Language Models, Google Gemini AI, AI Matchmaking, AI-Powered Networking, Product Engineering, SaaS Development, Community Building',
    },
    {
      '@type': 'Occupation',
      name: 'Technology Entrepreneur',
      occupationLocation: { '@type': 'City', name: 'Harare' },
    },
    {
      '@type': 'Occupation',
      name: 'Founder & Creator of Linky AI',
      occupationLocation: { '@type': 'City', name: 'Harare' },
    },
    {
      '@type': 'Occupation',
      name: 'AI Product Builder',
      occupationLocation: { '@type': 'City', name: 'Harare' },
    },
    {
      '@type': 'Occupation',
      name: 'Scout at LvlUp Ventures',
    },
  ],
  birthDate: '2010-11-20',
  description:
    'Tanaka Gaadzikwa is a Zimbabwean entrepreneur and businessman, Founder & CEO of LINKUP and Linky AI, AI product builder, and Scout at LvlUp Ventures, based in Harare, Zimbabwe. Known as Startup Cupid and The Minister of AI, he builds AI-powered platforms, AI automation products, and startup ecosystems for emerging-market founders.',
  // 18 on-domain press photos first, then the original remote portraits. A full
  // image list on the Person node is one of the strongest signals Google uses to
  // attach faces to a name in image search and the knowledge panel.
  image: [...PHOTO_URLS, ...HOME_PORTRAITS],
  email: `mailto:${SITE.email}`,
  worksFor: [{ '@id': IDS.linkup }, { '@id': IDS.lvlup }],
  owns: [{ '@id': IDS.linkup }, { '@id': IDS.linkyAi }],
  affiliation: [{ '@id': IDS.linkup }, { '@id': IDS.lvlup }],
  performerIn: { '@id': IDS.prompthall },
  homeLocation: { '@type': 'Place', name: 'Harare, Zimbabwe' },
  address: { '@type': 'PostalAddress', addressLocality: 'Harare', addressCountry: 'ZW' },
  nationality: { '@type': 'Country', name: 'Zimbabwe', alternateName: 'Zimbabwean' },
  knowsLanguage: [
    { '@type': 'Language', name: 'English', alternateName: 'en' },
    { '@type': 'Language', name: 'Shona', alternateName: 'sn' },
  ],
  award: [
    'Founded and developed LINKUP independently',
    'Built Linky AI matchmaking engine',
    'Launched LINKUP on Google Play',
    'Built a community of 77+ active founders on LINKUP',
    'Built an audience of approximately 2,500 LinkedIn followers',
    'Invited to speak at PromptHall November 2026 Virtual Seminar',
  ],
  knowsAbout: [
    'Artificial Intelligence',
    'AI Agents',
    'Autonomous AI Agents',
    'AI Automation',
    'AI Workflow Automation',
    'Generative AI',
    'Large Language Models',
    'Google Gemini AI',
    'Natural Language Processing',
    'AI Matchmaking',
    'AI-Powered Networking',
    'Software Development',
    'Full-Stack Development',
    'Web Application Development',
    'Mobile Application Development',
    'React',
    'React Native',
    'TypeScript',
    'JavaScript',
    'Node.js',
    'Firebase',
    'REST API Development',
    'Cloud Computing',
    'Serverless Architecture',
    'SaaS Development',
    'Product Engineering',
    'Startup Building',
    'Product Development',
    'Entrepreneurship',
    'Technology Innovation',
    'Community Building',
    'African Technology Ecosystem',
    'Emerging Market Startups',
    'LINKUP',
    'Linky AI',
    'LvlUp Ventures',
    'Startup Cupid',
    'The Minister of AI',
  ],
  // sameAs is built from BASE_SAMEAS + EXTRA_PROFILES below so that the entity
  // graph never contains a dead link.
  sameAs: [...BASE_SAMEAS, ...Object.values(EXTRA_PROFILES).filter(Boolean)],
};

export const LINKUP_ORG = {
  '@type': ['Organization', 'SoftwareApplication'],
  '@id': IDS.linkup,
  name: 'LINKUP',
  alternateName: ['Startup Cupid', 'Linky AI', 'linkupbuild'],
  url: 'https://linkupbuild.com/',
  description:
    'LINKUP is an AI-powered networking and co-founder matchmaking platform founded by Tanaka Gaadzikwa that connects founders, developers, designers, and ambitious builders through Linky AI.',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Android, Web',
  founder: { '@id': IDS.person },
  foundingDate: SITE.foundingDate,
  foundingLocation: { '@type': 'Place', name: 'Harare, Zimbabwe' },
  logo: {
    '@type': 'ImageObject',
    url: 'https://i.ibb.co/jvRj8cfY/logo-idea-r2-A.webp',
    caption: 'LINKUP logo',
  },
  sameAs: [
    'https://linkupbuild.com/',
    'https://play.google.com/store/apps/details?id=com.tana.linkup',
  ],
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  featureList: [
    'AI co-founder matchmaking',
    'Founder, developer and designer networking',
    'Linky AI matchmaking assistant',
    '77+ active founders community',
  ],
};

export const LINKY_AI_APP = {
  '@type': 'SoftwareApplication',
  '@id': IDS.linkyAi,
  name: 'Linky AI',
  alternateName: ['Linky', "LINKUP's AI Matchmaking Assistant"],
  url: 'https://linkupbuild.com/',
  description:
    "Linky AI is LINKUP's AI matchmaking assistant founded and developed by Tanaka Gaadzikwa to help founders, developers, and builders discover valuable connections and opportunities.",
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Android, Web',
  creator: { '@id': IDS.person },
  publisher: { '@id': IDS.linkup },
};

export const LVLUP_ORG = {
  '@type': 'Organization',
  '@id': IDS.lvlup,
  name: 'LvlUp Ventures',
  description: 'Venture ecosystem organization where Tanaka Gaadzikwa serves as a Scout.',
};

export const PROMPTHALL_EVENT = {
  '@type': 'EducationEvent',
  '@id': IDS.prompthall,
  name: 'PromptHall Virtual Seminar (November 2026)',
  description:
    'Virtual seminar by PromptHall featuring an invited speaking appearance by Tanaka Gaadzikwa on AI, software development, and startup building.',
  startDate: '2026-11',
  eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
  organizer: { '@type': 'Organization', name: 'PromptHall' },
  performer: { '@id': IDS.person },
};

export const WEBSITE = {
  '@type': 'WebSite',
  '@id': IDS.website,
  url: `${SITE.origin}/`,
  name: SITE.siteName,
  alternateName: ['tanakagaadzikwa.com', 'Tanaka Gaadzikwa Blogs', 'Tanaka Gaadzikwa Official'],
  description:
    'Official website, Public Knowledge Profile, biography, ventures and blog of Tanaka Gaadzikwa — Zimbabwean entrepreneur and businessman, Founder & CEO of LINKUP and Linky AI, AI product builder, and Scout at LvlUp Ventures.',
  keywords:
    'Tanaka Gaadzikwa, Tanaka Prince Gaadzikwa, LINKUP, Linky AI, LvlUp Ventures, Startup Cupid, The Minister of AI, Artificial Intelligence, AI Agents, AI Automation, Software Development, Startup Building, Product Development, AI-Powered Networking, Entrepreneurship, Technology Innovation, Community Building, Harare Zimbabwe',
  publisher: { '@id': IDS.person },
  inLanguage: 'en',
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${SITE.origin}/blogs?q={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
};

export const PUBLISHER_ORG = {
  '@type': 'NewsMediaOrganization',
  '@id': IDS.organization,
  name: 'Tanaka Gaadzikwa Official Website',
  url: `${SITE.origin}/`,
  logo: {
    '@type': 'ImageObject',
    url: SITE.logo,
    width: SITE.logoWidth,
    height: SITE.logoHeight,
  },
  founder: { '@id': IDS.person },
  sameAs: PERSON.sameAs,
  contactPoint: {
    '@type': 'ContactPoint',
    email: SITE.email,
    contactType: 'customer support',
    availableLanguage: ['English', 'Shona'],
  },
};

export const FAQ_ITEMS = [
  {
    q: 'Who is Tanaka Gaadzikwa?',
    a: 'Tanaka Gaadzikwa (full name Tanaka Prince Gaadzikwa) is a Zimbabwean entrepreneur and businessman, Founder & CEO of LINKUP and Linky AI, AI product builder, and Scout at LvlUp Ventures, based in Harare, Zimbabwe. He is widely known as the "Startup Cupid" and "The Minister of AI".',
  },
  {
    q: 'What is Tanaka Gaadzikwa known for?',
    a: 'He is known for founding and developing LINKUP independently, creating Linky AI (an AI matchmaking assistant), launching LINKUP on Google Play, growing 77+ active founders on LINKUP and ~2,500 LinkedIn followers, advocating for overlooked founders in emerging markets, and being invited to speak at PromptHall’s November 2026 virtual seminar.',
  },
  {
    q: "What is Tanaka Gaadzikwa's current age, nationality, and base?",
    a: 'Tanaka Gaadzikwa was born on November 20, 2010 (age 16). He is Zimbabwean, currently based in Harare, Zimbabwe, and pursuing secondary education in Zimbabwe while building AI and software products.',
  },
  {
    q: 'Who founded LINKUP and created Linky AI?',
    a: 'Tanaka Gaadzikwa founded LINKUP and created Linky AI, its conversational AI matchmaking assistant, in Harare, Zimbabwe.',
  },
  {
    q: 'What is LINKUP and how can AI help founders find co-founders?',
    a: 'LINKUP (linkupbuild.com, also on Google Play) is an AI-powered networking and co-founder matchmaking platform for founders, developers, and designers. Instead of resume browsing, LINKUP uses AI-powered matchmaking to connect builders based on their ideas, technical skills, and startup goals.',
  },
  {
    q: 'What is Linky AI?',
    a: 'Linky AI is LINKUP’s intelligent matchmaking assistant created by Tanaka Gaadzikwa. Using natural language processing and AI agent workflows, Linky helps entrepreneurs, developers, and designers discover compatible collaborators and startup opportunities.',
  },
  {
    q: 'Who is the Startup Cupid and The Minister of AI?',
    a: '"Startup Cupid" and "The Minister of AI" are recognizable nicknames for Tanaka Gaadzikwa, reflecting his work building AI-powered founder matchmaking on LINKUP and exploring practical AI agents, AI automation, and software engineering.',
  },
  {
    q: 'What technologies does Tanaka Gaadzikwa build with?',
    a: 'He builds full-stack web, mobile, and AI-powered applications using Artificial Intelligence, AI agents, Large Language Models (LLMs), Google Gemini AI, TypeScript, JavaScript, React, React Native, Node.js, Firebase, REST APIs, and serverless cloud architecture.',
  },
  {
    q: 'What languages does Tanaka Gaadzikwa speak?',
    a: 'Tanaka Gaadzikwa speaks English and Shona.',
  },
  {
    q: 'Is Tanaka Gaadzikwa also spelled Tanaka Gahadzikwa?',
    a: "Search engines sometimes autocorrect or phonetically query 'Tanaka Gahadzikwa'. The official spelling of the LINKUP founder is Tanaka Gaadzikwa (tanakagaadzikwa.com).",
  },
];

/**
 * Every public route: used for the sitemap, prerendering and per-page metadata.
 * `body` is the crawlable fallback content injected into the prerendered HTML.
 */
export const ROUTES = [
  {
    path: '/',
    priority: 1.0,
    changefreq: 'weekly',
    title: SITE.title,
    description: SITE.description,
    keywords:
      'Tanaka Gaadzikwa, Tanaka Prince Gaadzikwa, Tanaka Gaadzikwa Zimbabwe, Tanaka Gaadzikwa Harare, Tanaka Gaadzikwa entrepreneur, Tanaka Gaadzikwa founder, Tanaka Gaadzikwa CEO, Tanaka Gaadzikwa software developer, Tanaka Gaadzikwa technology entrepreneur, Tanaka Gaadzikwa AI builder, Tanaka Gaadzikwa LINKUP, Tanaka Gaadzikwa Linky AI, Tanaka Gaadzikwa LinkedIn, Tanaka Gaadzikwa GitHub, Who is Tanaka Gaadzikwa, Zimbabwean technology entrepreneur, African technology entrepreneur, AI entrepreneur, AI developer, AI agents, AI automation, Founder of LINKUP, Linky AI, AI-powered networking, Startup founder Zimbabwe, Technology innovation Africa, Artificial intelligence Africa, Young African entrepreneur, Startup Cupid, The Minister of AI',
    schema: 'home',
  },
  {
    path: '/about',
    priority: 0.9,
    changefreq: 'monthly',
    title: 'About Tanaka Gaadzikwa | Biography, Profile & Achievements',
    description:
      'Biography and Public Knowledge Profile of Tanaka Gaadzikwa: Zimbabwean entrepreneur and businessman, Founder & CEO of LINKUP and Linky AI, AI product builder, and Scout at LvlUp Ventures.',
    keywords:
      'About Tanaka Gaadzikwa, Tanaka Gaadzikwa biography, Tanaka Gaadzikwa profile, Tanaka Gaadzikwa achievements, Who is Tanaka Prince Gaadzikwa, Tanaka Gaadzikwa Zimbabwean entrepreneur, Tanaka Gaadzikwa African entrepreneur, Tanaka Gaadzikwa young entrepreneur, young African founder, young innovator from Zimbabwe, independent technology builder, Harare entrepreneur, English Shona, Startup Cupid, The Minister of AI',
    schema: 'about',
  },
  {
    path: '/linkup',
    priority: 0.9,
    changefreq: 'weekly',
    title: 'LINKUP | AI Networking & Co-Founder Matchmaking by Tanaka Gaadzikwa',
    description:
      'LINKUP is an AI-powered networking and co-founder matchmaking platform founded by Tanaka Gaadzikwa in Harare, Zimbabwe, connecting 77+ active founders, developers, and designers.',
    keywords:
      'LINKUP, LINKUP app, LINKUP startup, LINKUP founder, LINKUP CEO, Tanaka Gaadzikwa LINKUP, LINKUP Zimbabwe, LINKUP Africa, AI networking platform, AI-powered networking platform, founder networking platform, startup networking platform, founder matchmaking, AI co-founder matching, co-founder matching platform, find a co-founder, find startup collaborators, startup collaboration platform, developer networking, designer networking, founder community, entrepreneur networking, professional networking AI, smart networking, AI matchmaking platform, startup discovery platform, builder community',
    schema: 'linkup',
  },
  {
    path: '/linky-ai',
    priority: 0.9,
    changefreq: 'weekly',
    title: 'Linky AI | AI Matchmaking Assistant by Tanaka Gaadzikwa',
    description:
      'Linky AI is LINKUP’s intelligent AI matchmaking assistant created by Tanaka Gaadzikwa to connect startup founders, software developers, designers, and collaborators through AI.',
    keywords:
      'Linky AI, Linky artificial intelligence, Linky AI assistant, Linky AI matchmaking, LINKUP Linky, AI matchmaking assistant, AI networking assistant, intelligent matchmaking assistant, AI-powered introductions, AI relationship matching, smart founder matching, AI co-founder discovery, AI-powered connections, intelligent networking, AI collaboration assistant, AI-powered founder discovery, creator of Linky AI, AI agents, Large Language Models, Natural language processing',
    schema: 'linkyAi',
  },
  {
    path: '/projects',
    priority: 0.85,
    changefreq: 'monthly',
    title: 'Projects & Engineering | Tanaka Gaadzikwa — AI, Web & Mobile',
    description:
      'Software products, AI agents, and full-stack applications engineered by Tanaka Gaadzikwa: LINKUP, Linky AI, React, React Native, TypeScript, Node.js, Firebase, and serverless APIs.',
    keywords:
      'Tanaka Gaadzikwa projects, Tanaka Gaadzikwa portfolio, Tanaka Gaadzikwa technology projects, Software developer Zimbabwe, software developer Africa, software engineer Zimbabwe, full-stack developer, web application development, mobile application development, React Native developer, React developer, JavaScript developer, TypeScript developer, Node.js developer, Firebase development, backend development, frontend development, REST API development, cloud computing, serverless architecture, SaaS development, product engineering, open-source developer, GitHub projects, vibe coding, AI coding, Google Gemini AI, AI workflow automation',
    schema: 'projects',
  },
  {
    path: '/now',
    priority: 0.7,
    changefreq: 'weekly',
    title: 'Now | What Tanaka Gaadzikwa is Building in Harare, Zimbabwe',
    description:
      'Current priorities of Tanaka Gaadzikwa in Harare, Zimbabwe: scaling LINKUP and Linky AI, building AI agents and automation, secondary education, and PromptHall November 2026.',
    keywords:
      'Tanaka Gaadzikwa now, building startups in Africa, building technology in Zimbabwe, Harare startup ecosystem, AI in Africa, PromptHall November 2026, emerging market innovation, autonomous AI agents, AI product strategy',
    schema: 'now',
  },
  {
    path: '/blogs',
    priority: 1.0,
    changefreq: 'daily',
    title: 'Blogs & Insights | Tanaka Gaadzikwa — AI, Startups & Software',
    description:
      'Original articles and technical insights on artificial intelligence, AI agents, AI automation, software development, and startup building in Zimbabwe and Africa by Tanaka Gaadzikwa.',
    keywords:
      'Tanaka Gaadzikwa blogs, AI startups, future of artificial intelligence, building with AI, AI-assisted software development, African technology, African AI entrepreneur, African startup ecosystem, Zimbabwe AI, Zimbabwe software development, startup ecosystem Africa, how to build a startup in Zimbabwe, how to build technology products in Africa, future of AI startups in Africa, digital transformation Africa',
    schema: 'blogs',
  },
  {
    path: '/press',
    priority: 0.6,
    changefreq: 'monthly',
    title: 'Tanaka Gaadzikwa Photos & Press Kit | Official Media Assets',
    description:
      'Official photo library, media assets, and verified profile of Tanaka Gaadzikwa — Zimbabwean technology entrepreneur, AI builder, Startup Cupid, Minister of AI, and Founder of LINKUP.',
    image: `${SITE.origin}/images/tanaka/tanaka-gaadzikwa-beanie-field-smiling.jpg`,
    keywords:
      'Tanaka Gaadzikwa press, Tanaka Gaadzikwa media, Tanaka Gaadzikwa photos, Tanaka Gaadzikwa press kit, Tanaka Gaadzikwa images, Tanaka Gaadzikwa headshot, Tanaka Gaadzikwa Startup Cupid, Tanaka Gaadzikwa Minister of AI, young African innovators, technology leader',
    schema: 'press',
  },
  {
    path: '/contact',
    priority: 0.75,
    changefreq: 'monthly',
    title: 'Contact Tanaka Gaadzikwa | Collaborations, Speaking & Partnerships',
    description:
      'Connect with Tanaka Gaadzikwa for startup collaborations, AI product partnerships, speaking invitations, press, and interviews via LinkedIn, GitHub, email, and X.',
    keywords:
      'Tanaka Gaadzikwa contact, Tanaka Gaadzikwa collaboration, Tanaka Gaadzikwa partnerships, Tanaka Gaadzikwa speaking, Tanaka Gaadzikwa interviews, Tanaka Gaadzikwa startup partnerships, AI developer for startups, startup collaboration opportunities, technology partnerships Africa, AI startup partnerships, founder partnerships, software development collaboration, AI product collaboration, entrepreneurship speaking, Tanaka Gaadzikwa LinkedIn, Tanaka Gaadzikwa GitHub',
    schema: 'contact',
  },
  {
    path: '/privacy',
    priority: 0.5,
    changefreq: 'yearly',
    title: 'Privacy Policy | Tanaka Gaadzikwa',
    description:
      'How tanakagaadzikwa.com collects, uses and protects your data, including analytics, cookies and publishing accounts.',
    keywords: 'Tanaka Gaadzikwa privacy policy, tanakagaadzikwa privacy, data protection Zimbabwe',
    schema: 'privacy',
  },
  {
    path: '/terms',
    priority: 0.5,
    changefreq: 'yearly',
    title: 'Terms of Service | Tanaka Gaadzikwa',
    description:
      'The terms that govern your use of tanakagaadzikwa.com, publishing on the blog, and community contributions.',
    keywords: 'Tanaka Gaadzikwa terms of service, tanakagaadzikwa terms',
    schema: 'terms',
  },
];

export default {
  SITE,
  IDS,
  PERSON,
  HOME_PORTRAITS,
  LINKUP_ORG,
  LINKY_AI_APP,
  LVLUP_ORG,
  PROMPTHALL_EVENT,
  WEBSITE,
  PUBLISHER_ORG,
  FAQ_ITEMS,
  ROUTES,
  PHOTOS,
  PHOTO_URLS,
};

/* ------------------------------------------------------------------ */
/* Structured-data builders (shared by the runtime and the prerenderer) */
/* ------------------------------------------------------------------ */

export const absoluteUrl = (path) => `${SITE.origin}${path === '/' ? '/' : path}`;

export function breadcrumbList(path, label) {
  const items = [{ name: 'Home', url: `${SITE.origin}/` }];
  if (path !== '/') items.push({ name: label || path.replace('/', ''), url: absoluteUrl(path) });
  return {
    '@type': 'BreadcrumbList',
    '@id': `${absoluteUrl(path)}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

function webPageNode(path, route) {
  return {
    '@type': path === '/' ? ['WebPage', 'ProfilePage'] : 'WebPage',
    '@id': `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name: route.title,
    description: route.description,
    keywords: route.keywords,
    isPartOf: { '@id': IDS.website },
    about: { '@id': IDS.person },
    primaryImageOfPage: { '@id': IDS.image },
    inLanguage: 'en',
    breadcrumb: { '@id': `${absoluteUrl(path)}#breadcrumb` },
  };
}

const PROJECT_ITEMS = [
  {
    name: 'LINKUP',
    url: 'https://linkupbuild.com/',
    description:
      'An AI-powered co-founder and collaborator matchmaking platform with the Linky AI assistant, available on Android and the web.',
  },
  {
    name: 'LINKUP on Google Play',
    url: 'https://play.google.com/store/apps/details?id=com.tana.linkup',
    description: 'Android release of the LINKUP matchmaking app built by Tanaka Gaadzikwa.',
  },
  {
    name: 'Tanaka Gaadzikwa Blogs & News',
    url: `${SITE.origin}/blogs`,
    description: 'An open publishing platform for essays on AI, software engineering and building startups from Zimbabwe.',
  },
];

/**
 * Returns the full JSON-LD graph for a static route.
 * `routeKey` is one of the `schema` values in ROUTES.
 */
export function buildPageGraph(path) {
  const route = ROUTES.find((r) => r.path === path) || ROUTES[0];
  const primaryImageUrl = route.image || SITE.portrait;
  const graph = [
    webPageNode(path, route),
    breadcrumbList(path, route.title.split('|')[0].trim()),
    // Defines the #primaryimage node that every WebPage above points at.
    {
      '@type': 'ImageObject',
      '@id': IDS.image,
      url: primaryImageUrl,
      contentUrl: primaryImageUrl,
      caption: `${PERSON.name} - ${route.title}`,
      representativeOfPage: true,
      creator: { '@id': IDS.person },
    },
    WEBSITE,
    // Full Person definition on every route so the entity is never a dangling @id
    {
      ...PERSON,
      subjectOf: {
        '@type': 'CreativeWork',
        name: 'Biography of Tanaka Gaadzikwa',
        url: absoluteUrl('/about'),
      },
    },
    PUBLISHER_ORG,
    LINKUP_ORG,
    LINKY_AI_APP,
    LVLUP_ORG,
    PROMPTHALL_EVENT,
  ];

  if (route.schema === 'home' || route.schema === 'about') {
    graph.push({
      '@type': 'ProfilePage',
      '@id': path === '/' ? IDS.profilePage : `${absoluteUrl(path)}#profilepage`,
      url: absoluteUrl(path),
      name: route.title,
      description: route.description,
      mainEntity: { '@id': IDS.person },
      about: { '@id': IDS.person },
      interactionStatistic: [
        {
          '@type': 'InteractionCounter',
          interactionType: 'https://schema.org/JoinAction',
          name: 'Active Founders on LINKUP',
          userInteractionCount: 77,
        },
        {
          '@type': 'InteractionCounter',
          interactionType: 'https://schema.org/FollowAction',
          name: 'LinkedIn Followers',
          userInteractionCount: 2500,
        },
      ],
      inLanguage: 'en',
    });
    graph.push({
      '@type': 'FAQPage',
      '@id': IDS.faq,
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    });
  }

  if (route.schema === 'linkup') {
    graph.push({
      '@type': 'ItemPage',
      '@id': `${absoluteUrl('/linkup')}#itempage`,
      url: absoluteUrl('/linkup'),
      name: route.title,
      description: route.description,
      mainEntity: { '@id': IDS.linkup },
      about: [{ '@id': IDS.linkup }, { '@id': IDS.person }, { '@id': IDS.linkyAi }],
      inLanguage: 'en',
    });
  }

  if (route.schema === 'linkyAi') {
    graph.push({
      '@type': 'ItemPage',
      '@id': `${absoluteUrl('/linky-ai')}#itempage`,
      url: absoluteUrl('/linky-ai'),
      name: route.title,
      description: route.description,
      mainEntity: { '@id': IDS.linkyAi },
      about: [{ '@id': IDS.linkyAi }, { '@id': IDS.linkup }, { '@id': IDS.person }],
      inLanguage: 'en',
    });
  }

  if (route.schema === 'projects') {
    graph.push({
      '@type': 'CollectionPage',
      '@id': `${absoluteUrl('/projects')}#collection`,
      name: 'Projects by Tanaka Gaadzikwa',
      url: absoluteUrl('/projects'),
      about: { '@id': IDS.person },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: PROJECT_ITEMS.length,
        itemListElement: PROJECT_ITEMS.map((project, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'SoftwareApplication',
            name: project.name,
            url: project.url,
            description: project.description,
            author: { '@id': IDS.person },
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Android, Web',
          },
        })),
      },
    });
  }

  if (route.schema === 'blogs') {
    graph.push({
      '@type': 'Blog',
      '@id': `${SITE.origin}/blogs#blog`,
      url: `${SITE.origin}/blogs`,
      name: 'Tanaka Gaadzikwa Blogs & Open Community',
      description: route.description,
      publisher: { '@id': IDS.person },
      inLanguage: 'en',
    });
  }

  if (route.schema === 'contact') {
    graph.push({
      '@type': 'ContactPage',
      '@id': `${absoluteUrl('/contact')}#contactpage`,
      url: absoluteUrl('/contact'),
      name: route.title,
      about: { '@id': IDS.person },
      mainEntity: {
        '@type': 'Person',
        '@id': IDS.person,
        name: PERSON.name,
        email: PERSON.email,
        sameAs: PERSON.sameAs,
      },
    });
  }

  if (route.schema === 'press') {
    graph.push({
      '@type': ['CollectionPage', 'ImageGallery'],
      '@id': `${absoluteUrl('/press')}#gallery`,
      url: absoluteUrl('/press'),
      name: `Photo library of ${PERSON.name} (${PHOTOS.length} press photos)`,
      description: route.description,
      about: { '@id': IDS.person },
      author: { '@id': IDS.person },
      creator: { '@id': IDS.person },
      copyrightHolder: { '@id': IDS.person },
      license: PHOTO_LICENSE.url,
      isPartOf: { '@id': IDS.website },
      inLanguage: 'en',
      keywords: route.keywords,
      mainEntity: {
        '@type': 'ItemList',
        name: `Official photos of ${PERSON.name}`,
        numberOfItems: PHOTOS.length,
        itemListOrder: 'https://schema.org/ItemListOrderAscending',
        itemListElement: PHOTOS.map((photo, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'ImageObject',
            '@id': `${SITE.origin}${photo.src}#image`,
            contentUrl: `${SITE.origin}${photo.src}`,
            url: `${SITE.origin}${photo.src}`,
            name: photo.title,
            caption: photo.caption,
            description: photo.description,
            width: { '@type': 'QuantitativeValue', value: photo.width, unitCode: 'E37' },
            height: { '@type': 'QuantitativeValue', value: photo.height, unitCode: 'E37' },
            encodingFormat: photo.mimeType,
            uploadDate: photo.datePublished,
            datePublished: photo.datePublished,
            representativeOfPage: false,
            creator: { '@id': IDS.person },
            creditText: photo.creditText,
            copyrightNotice: photo.copyrightNotice,
            license: PHOTO_LICENSE.url,
            acquireLicensePage: absoluteUrl('/press'),
            keywords: photo.keywords.join(', '),
            contentLocation: { '@type': 'Place', name: 'Zimbabwe' },
            about: {
              '@type': 'Person',
              '@id': IDS.person,
              name: PERSON.name,
              alternateName: PERSON.alternateName,
            },
          },
        })),
      },
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}
