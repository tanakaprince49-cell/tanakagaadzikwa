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
  title: 'Tanaka Gaadzikwa | Technology Entrepreneur & Founder of LINKUP',
  shortTitle: 'Tanaka Gaadzikwa',
  description:
    'Tanaka Gaadzikwa is a Zimbabwean technology entrepreneur, AI product builder, software developer, Scout at LvlUp Ventures & CEO of LINKUP and Linky AI in Harare.',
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
    'The Minister of AI',
    'Minister of AI',
    'Tanaka Gahadzikwa',
    'Gahadzikwa',
  ],
  disambiguatingDescription:
    'Tanaka Gaadzikwa (full name Tanaka Prince Gaadzikwa; often phonetically searched as Tanaka Gahadzikwa) is a 16-year-old Zimbabwean technology entrepreneur, AI product builder, software developer, Founder & CEO of LINKUP, Founder of Linky AI, and Scout at LvlUp Ventures, based in Harare, Zimbabwe and currently pursuing secondary education in Zimbabwe. Known as Startup Cupid and The Minister of AI.',
  url: `${SITE.origin}/`,
  mainEntityOfPage: `${SITE.origin}/`,
  jobTitle:
    'Founder & CEO of LINKUP, AI Product Builder, Software Developer, Technology Entrepreneur, Scout at LvlUp Ventures, Founder of Linky AI',
  hasOccupation: [
    {
      '@type': 'Occupation',
      name: 'Founder & CEO of LINKUP',
      occupationLocation: { '@type': 'City', name: 'Harare' },
      skills:
        'Artificial Intelligence, AI Agents, AI Automation, Software Development, Startup Building, Product Development, AI-Powered Networking, Entrepreneurship, Technology Innovation, Community Building',
    },
    {
      '@type': 'Occupation',
      name: 'Founder of Linky AI',
      occupationLocation: { '@type': 'City', name: 'Harare' },
    },
    {
      '@type': 'Occupation',
      name: 'AI Product Builder',
      occupationLocation: { '@type': 'City', name: 'Harare' },
    },
    {
      '@type': 'Occupation',
      name: 'Software Developer',
      occupationLocation: { '@type': 'City', name: 'Harare' },
    },
    {
      '@type': 'Occupation',
      name: 'Technology Entrepreneur',
      occupationLocation: { '@type': 'City', name: 'Harare' },
    },
    {
      '@type': 'Occupation',
      name: 'Scout at LvlUp Ventures',
    },
  ],
  birthDate: '2010-11-20',
  description:
    'Tanaka Gaadzikwa is a Zimbabwean technology entrepreneur, software developer, AI product builder, Scout at LvlUp Ventures, and Founder & CEO of LINKUP and Linky AI, based in Harare, Zimbabwe. Known as Startup Cupid and The Minister of AI, he is best known for founding LINKUP, developing Linky AI, advocating for overlooked emerging-market founders, building a community of 77+ active founders and ~2,500 LinkedIn followers, and speaking at PromptHall November 2026.',
  // 18 on-domain press photos first, then the original remote portraits. A full
  // image list on the Person node is one of the strongest signals Google uses to
  // attach faces to a name in image search and the knowledge panel.
  image: [...PHOTO_URLS, ...HOME_PORTRAITS],
  email: `mailto:${SITE.email}`,
  worksFor: [{ '@id': IDS.linkup }, { '@id': IDS.lvlup }],
  founderOf: [{ '@id': IDS.linkup }, { '@id': IDS.linkyAi }],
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
    'AI Automation',
    'Software Development',
    'Startup Building',
    'Product Development',
    'AI-Powered Networking',
    'Entrepreneurship',
    'Technology Innovation',
    'Community Building',
    'LINKUP',
    'Linky AI',
    'LvlUp Ventures',
    'Emerging Markets Startups',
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
    'Official website, Public Knowledge Profile, biography, projects and blog of Tanaka Gaadzikwa — Zimbabwean technology entrepreneur, AI product builder, software developer, Scout at LvlUp Ventures, and Founder & CEO of LINKUP and Linky AI.',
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
    a: 'Tanaka Gaadzikwa is a Zimbabwean technology entrepreneur, AI product builder, software developer, and founder & CEO of LINKUP, based in Harare, Zimbabwe. He is also the founder of Linky AI, a Scout at LvlUp Ventures, and widely known as the "Startup Cupid" and "The Minister of AI".',
  },
  {
    q: "What is Tanaka Gaadzikwa's current age, nationality, and base?",
    a: 'Tanaka Gaadzikwa was born on November 20, 2010 (age 16). He is Zimbabwean, currently based in Harare, Zimbabwe, and pursuing his secondary education in Zimbabwe while building technology products.',
  },
  {
    q: 'What is Tanaka Gaadzikwa known for and what are his milestones?',
    a: 'He is known for founding and developing LINKUP independently, building its Linky AI matchmaking engine, launching LINKUP on Google Play, growing a community of 77+ active founders on LINKUP alongside ~2,500 LinkedIn followers, advocating for emerging-market founders, and receiving an invitation to speak at PromptHall’s November 2026 virtual seminar.',
  },
  {
    q: 'What languages does Tanaka Gaadzikwa speak?',
    a: 'Tanaka Gaadzikwa speaks English and Shona.',
  },
  {
    q: 'Is Tanaka Gaadzikwa also spelled Tanaka Gahadzikwa?',
    a: "Automated search engines sometimes autocorrect or phonetically query 'Tanaka Gahadzikwa'. The official spelling of the LINKUP founder is Tanaka Gaadzikwa (tanakagaadzikwa.com).",
  },
  {
    q: 'What are LINKUP and Linky AI?',
    a: 'LINKUP is an AI-powered networking platform connecting founders, developers, designers, and ambitious builders, available on Google Play and at linkupbuild.com. Linky AI is its AI matchmaking assistant built by Tanaka Gaadzikwa to help users discover valuable connections and opportunities.',
  },
  {
    q: 'What are Tanaka Gaadzikwa’s areas of expertise?',
    a: 'His areas of expertise include Artificial Intelligence, AI Agents, AI Automation, Software Development, Startup Building, Product Development, AI-Powered Networking, Entrepreneurship, Technology Innovation, and Community Building.',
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
      'Tanaka Gaadzikwa, Tanaka Prince Gaadzikwa, Tanaka Gahadzikwa, Technology Entrepreneur, AI Product Builder, Software Developer, Founder & CEO of LINKUP, Linky AI, LvlUp Ventures, Startup Cupid, The Minister of AI, Artificial Intelligence, AI Agents, AI Automation, Startup Building, Product Development, AI-Powered Networking, Technology Innovation, Community Building, Harare Zimbabwe, English Shona, PromptHall',
    schema: 'home',
  },
  {
    path: '/about',
    priority: 0.9,
    changefreq: 'monthly',
    title: 'About Tanaka Gaadzikwa | Public Knowledge Profile & Bio',
    description:
      'Public Knowledge Profile and biography of Tanaka Gaadzikwa: Zimbabwean technology entrepreneur, AI product builder, software developer, Scout at LvlUp Ventures, and Founder & CEO of LINKUP and Linky AI.',
    keywords:
      'Tanaka Gaadzikwa biography, Tanaka Gaadzikwa Public Knowledge Profile, about Tanaka Gaadzikwa, LINKUP founder, Linky AI founder, LvlUp Ventures scout, Artificial Intelligence, AI Agents, AI Automation, Software Development, Startup Building, Product Development, AI-Powered Networking, Technology Innovation, Community Building, Zimbabwe entrepreneur',
    schema: 'about',
  },
  {
    path: '/projects',
    priority: 0.8,
    changefreq: 'monthly',
    title: 'Projects & Ventures by Tanaka Gaadzikwa | LINKUP & Linky AI',
    description:
      'Explore software and AI products built by Tanaka Gaadzikwa, including LINKUP (77+ active founders, Google Play) and Linky AI for AI-powered networking.',
    keywords:
      'Tanaka Gaadzikwa projects, LINKUP app, Linky AI, AI matchmaking assistant, AI agents, AI automation, AI-powered networking, Google Play LINKUP, 77+ active founders, Zimbabwe startup',
    schema: 'projects',
  },
  {
    path: '/now',
    priority: 0.7,
    changefreq: 'weekly',
    title: 'Now | What Tanaka Gaadzikwa is Building Right Now',
    description:
      'Current focus of Tanaka Gaadzikwa in Harare, Zimbabwe: scaling LINKUP and Linky AI, AI agents and automation, secondary education, and PromptHall Nov 2026.',
    keywords:
      'Tanaka Gaadzikwa now, LINKUP progress, Linky AI, PromptHall November 2026, AI agents, AI automation, Zimbabwe tech founder',
    schema: 'now',
  },
  {
    path: '/blogs',
    priority: 1.0,
    changefreq: 'daily',
    title: 'Blogs & Insights | Tanaka Gaadzikwa on AI & Startups',
    description:
      'Essays on artificial intelligence, AI agents, AI automation, software development, product building, and emerging-market startups by Tanaka Gaadzikwa.',
    keywords:
      'Tanaka Gaadzikwa blogs, Artificial Intelligence, AI Agents, AI Automation, Software Development, Startup Building, Product Development, emerging markets startups, Zimbabwe tech',
    schema: 'blogs',
  },
  {
    path: '/press',
    priority: 0.6,
    changefreq: 'monthly',
    title: 'Tanaka Gaadzikwa Photos & Press Kit | Official Media',
    description:
      'Official photo library and press profile of Tanaka Gaadzikwa — Zimbabwean technology entrepreneur, AI product builder, and Founder & CEO of LINKUP and Linky AI.',
    image: `${SITE.origin}/images/tanaka/tanaka-gaadzikwa-beanie-field-smiling.jpg`,
    keywords:
      'Tanaka Gaadzikwa photos, Tanaka Gaadzikwa press kit, Tanaka Gaadzikwa images, Tanaka Gaadzikwa headshot, LINKUP founder photo, Linky AI, Startup Cupid photo, The Minister of AI portrait, Zimbabwe technology entrepreneur',
    schema: 'press',
  },
  {
    path: '/contact',
    priority: 0.7,
    changefreq: 'monthly',
    title: 'Contact Tanaka Gaadzikwa | Press, Speaking & LINKUP',
    description:
      'Contact Tanaka Gaadzikwa for collaborations, speaking (including PromptHall Nov 2026), press, and LINKUP partnerships via LinkedIn, GitHub, email, and X.',
    keywords:
      'contact Tanaka Gaadzikwa, Tanaka Gaadzikwa LinkedIn, Tanaka Gaadzikwa GitHub, Tanaka Gaadzikwa email, LINKUP contact, LvlUp Ventures scout, speaking Harare Zimbabwe',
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
