// Case studies — written only from verifiable project information (repositories,
// commit history and live sites). Where an outcome hasn't been measured, it says
// so instead of guessing.
//
// kind: 'client'   → built for a client business
//       'business' → platform for Becof Organic Chemicals, a company I co-founded
//       'employer' → product of Buzlin Holdings Inc, where I am Head of Engineering
//       'teevexa'  → product of Teevexa Ltd, the company I founded
//       'personal' → self-initiated product build

export const CASE_STUDIES = [
  {
    slug: 'becof-organic-chemicals',
    shortName: 'Becof Organic Chemicals',
    kind: 'business',
    label: 'Agri-biotech · Kenya',
    client: 'Becof Organic Chemicals Limited',
    title: 'A commerce and operations platform for an agricultural biotech company',
    // Project period from the repositories' commit history
    period: 'Feb 2026 – Present',
    // Search result title and description (keep under 60 and 155 characters)
    seoTitle: 'Becof Organic Chemicals: E-commerce Platform | Benjamin Baya',
    summary:
      'Online sales with M-Pesa, distributor and farmer portals, expert consultations and growth tools: the digital backbone of an agricultural business.',
    pillars: ['Build', 'Automate', 'Grow'],
    image: 'becof',
    imageAlt: 'Becof Organic Chemicals homepage: “Transforming Agriculture with Eco-Friendly Innovation”, with the SoilFix product spotlight',
    liveUrl: 'https://www.becoforganicchemicals.com',
    problem:
      'Becof Organic Chemicals sells biotechnology products that protect crops and restore soil. It needed more than a shop: farmers, distributors, agronomy experts and internal staff all interact with the business differently, and orders, payments, consultations and partner relationships were not in one place.',
    solution: [
      'Online store with production M-Pesa STK Push payments, payment retries, guest checkout and recovery of abandoned checkouts.',
      'Role-based portals for super admins, admins, experts, distributors and farmers, with a granular, database-driven permission system.',
      'Expert consultation booking, a distributor self-service dashboard, careers, impact reporting and a learning hub.',
      'Growth features: an affiliate programme, loyalty points and referrals, coupon management, and WhatsApp buttons on products and orders.',
      'Automated transactional emails for orders, partners, affiliates and contact enquiries.',
      'SEO and measurement: dynamic sitemap, product-rating structured data, noindex on private pages, Google Analytics behind cookie consent.',
      'Ongoing social media management and paid campaigns for the business.',
    ],
    role:
      'Co-founder and lead developer. I designed and built the platform myself: architecture, frontend, Supabase backend and serverless functions, M-Pesa integration, SEO and analytics, plus a full bug and UX audit, closed out item by item. I also manage the company’s social media.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase (Postgres, Auth, RLS)', 'Edge Functions', 'M-Pesa Daraja API', 'Google Analytics'],
    outcome:
      'Live at becoforganicchemicals.com, taking real M-Pesa payments. Sales and traffic figures belong to the company and aren’t published here.',
    links: [{ label: 'Visit the live site', href: 'https://www.becoforganicchemicals.com' }],
  },
  {
    slug: 'buzlin',
    shortName: 'Buzlin',
    kind: 'employer',
    label: 'Buzlin Holdings Inc · Marketplace · Canada',
    client: 'Buzlin Holdings Inc',
    title: 'Modernising a multi-vendor marketplace and service-booking platform',
    // Project period from the repositories' commit history
    period: 'Aug 2025 – Present',
    // Search result title and description (keep under 60 and 155 characters)
    seoTitle: 'Buzlin Marketplace Modernisation Case Study | Benjamin Baya',
    seoDescription:
      'How seven connected Buzlin apps (customer, seller, courier, POS, admin and API) were modernised, secured and published on three app stores.',
    summary:
      'Seven connected apps (customer web and mobile, seller, courier, POS, admin and API) taken from a licensed codebase to a hardened, rebranded production platform.',
    pillars: ['Build', 'Automate', 'Consult'],
    image: 'buzlin',
    imageAlt: 'Buzlin homepage: “Discover services & shops near you” with service and location search',
    liveUrl: 'https://buzlin.ca',
    problem:
      'Buzlin combines a multi-vendor marketplace with professional service booking. It was built on a licensed platform that had been partly customised: outdated dependencies, template leftovers, unused features, security gaps and apps that weren’t ready for app-store requirements.',
    solution: [
      'Phased engineering, UX and security audits of every app, followed by a written modernisation roadmap.',
      'Security hardening: closed unauthenticated install endpoints, stopped leaking server paths in API errors, and tightened validation across the API.',
      'New capabilities: unified sign-up and login with email and phone OTP, live location tracking for at-location bookings, a shared multi-admin support chat, seller and courier onboarding with document collection and payouts, and shop ad creatives.',
      'Removed features Buzlin doesn’t use (auctions, restaurant tools) to simplify the product.',
      'CI/CD with GitHub Actions, file storage moved to Amazon S3, Android toolchains updated for 2026 Play Store requirements, and the move to the buzlin.ca domain.',
      'Published the four Buzlin mobile apps (customer, seller, courier and POS) on Google Play, the Apple App Store and the Microsoft Store, handling every store submission myself.',
      'Payments built end to end: buyers pay for products and services by mobile money in Kenya and Tanzania (PesaPal), by bank through Stripe, or by PayPal, and sellers and couriers are paid out by bank, mobile money or PayPal.',
    ],
    role:
      'Head of Engineering at Buzlin Holdings Inc: audits, architecture decisions and hands-on development across the Laravel API, Next.js storefront, React admin and four Flutter apps, and sole publisher of those apps on all three app stores.',
    tech: ['Laravel', 'PHP', 'Next.js', 'React', 'Flutter', 'Firebase', 'Stripe', 'PesaPal', 'PayPal', 'Amazon S3', 'GitHub Actions'],
    outcome:
      'Live at buzlin.ca with web and mobile apps. Usage figures are internal to Buzlin Holdings and aren’t published here.',
    links: [{ label: 'Visit buzlin.ca', href: 'https://buzlin.ca' }],
  },
  {
    slug: 'buzryde',
    shortName: 'BuzRyde',
    kind: 'employer',
    label: 'BuzRyde Inc · Ride-hailing · Canada',
    client: 'BuzRyde Inc, a subsidiary of Buzlin Holdings Inc',
    title: 'Rider, driver and operations systems for a Canadian ride-hailing service',
    // Project period from the repositories' commit history
    period: 'Jul 2025 – Present',
    // Search result title and description (keep under 60 and 155 characters)
    seoTitle: 'BuzRyde Ride-Hailing Apps and Admin Panel | Benjamin Baya',
    summary:
      'Rider and driver apps, an admin control panel with trust, support and growth tooling, and a bilingual, search-optimised website.',
    pillars: ['Build', 'Automate', 'Grow'],
    image: 'buzryde',
    imageAlt: 'BuzRyde website: “Ride Smarter. Earn Better. Move Canada.”',
    liveUrl: 'https://www.buzryde.com',
    problem:
      'A ride-hailing service needs far more than a booking app: drivers must be verified and paid, riders supported, disputes resolved and growth campaigns run. In Canada, the public website also has to work in English and French.',
    solution: [
      'Overhauled the existing rider and driver apps: navigation rewrite, payments hardened across ride types, intercity rides with Stripe pre-authorisation, in-app support and inbox.',
      'Rebuilt the admin control panel: driver KYC and bans, payouts and wallet adjustments, disputes and support chat, audit logging, and intercity tooling.',
      'Growth tooling: campaign management, a rider referral programme with analytics, and complaint tracking.',
      'Published the rider and driver apps on Google Play and the Apple App Store.',
      'Redesigned the website with English/French localisation, a Sanity-powered blog and promotions CMS, dynamic sitemaps and indexing fixes, plus rider and driver web flows.',
    ],
    role:
      'Head of Engineering at Buzlin Holdings Inc, which operates BuzRyde through its subsidiary BuzRyde Inc: took over and extended the existing mobile apps and control panel, and redesigned and built out the website.',
    tech: ['Flutter', 'Firebase (Firestore, FCM)', 'Stripe', 'Google Maps', 'Laravel', 'React', 'Sanity CMS'],
    outcome:
      'The website is live at buzryde.com in English and French. Ride and user figures are internal to BuzRyde Inc and aren’t published here.',
    links: [{ label: 'Visit buzryde.com', href: 'https://www.buzryde.com' }],
  },
  {
    slug: 'teevexa-trace',
    shortName: 'Teevexa Trace',
    kind: 'teevexa',
    label: 'Teevexa product · Supply chain',
    client: 'Teevexa Ltd',
    title: 'Teevexa Trace - supply chain traceability from the field to the buyer',
    // Social sharing image (no screenshot); made from scripts/social-image-template.html
    ogImage: '/images/og/teevexa-trace.png',
    // Project period from the repositories' commit history
    period: 'Apr 2026 – Present',
    // Search result title and description (keep under 60 and 155 characters)
    seoTitle: 'Teevexa Trace: Supply Chain Traceability App | Benjamin Baya',
    seoDescription:
      'Two offline-first mobile apps and a public verification page that record each step of a product batch’s journey, from the field to the buyer.',
    summary:
      'Two mobile apps and a public verification page that record what happens to a product batch at every step, even with no signal, and let anyone check its journey.',
    pillars: ['Build', 'Automate'],
    image: null,
    visual: 'phones',
    phones: [
      { src: 'teevexa-trace-phone-1', alt: 'Teevexa Field home screen with quick actions: Scan QR, Log Event, Route Tracker and Generate QR' },
      { src: 'teevexa-trace-phone-2', alt: 'Teevexa Field log event screen with event types, location and photo evidence' },
      { src: 'teevexa-trace-phone-3', alt: 'Teevexa Trace dashboard showing batches, events and recent activity' },
    ],
    liveUrl: 'https://play.google.com/store/apps/details?id=com.teevexa.trace',
    problem:
      'Producers and exporters are increasingly asked to prove where a product came from and what happened to it along the way. The evidence is usually created in the field, on farms, in warehouses and on the road, where there is often no connection, and it ends up on paper or in chat messages that nobody can verify.',
    solution: [
      'Teevexa Field, for workers on the ground: scan or generate a batch QR code, then log each event (harvest, processing, quality check, transport, delivery) with photos, a voice note and GPS location.',
      'Offline first: everything is saved on the phone and synced automatically when a connection returns, so work never stops for lack of signal.',
      'Teevexa Trace, for producers, exporters and buyers: a live dashboard of batches and events, supplier performance, a shipment map, a trust score per batch, and downloadable PDF certificates.',
      'Public verification with no app or account: anyone can look up a batch on the web by scanning its QR code, and third parties can check batches through an API.',
      'Compliance reports generated from the recorded events, and optional anchoring of events to a public blockchain so records can’t be quietly changed (built, switched off by default).',
      'Biometric login, push notifications and self-service account deletion in both apps.',
    ],
    role: 'Founder and lead software engineer: product design, both mobile apps, the backend and the releases to Google Play.',
    tech: ['React Native (Expo)', 'TypeScript', 'Supabase (Postgres, Auth, Realtime)', 'Edge Functions', 'Google Maps', 'Polygon (optional)'],
    outcome:
      'Both apps are published on Google Play. The product is in pilot with early customers, with more being onboarded. Usage figures aren’t published here.',
    links: [
      { label: 'Teevexa Trace on Google Play', href: 'https://play.google.com/store/apps/details?id=com.teevexa.trace' },
      { label: 'Teevexa Field on Google Play', href: 'https://play.google.com/store/apps/details?id=com.teevexa.field' },
      { label: 'Public batch verification', href: 'https://www.teevexa.com/verify' },
    ],
  },
  {
    slug: 'teedesk',
    shortName: 'TeeDesk',
    kind: 'teevexa',
    label: 'Teevexa product · AI support',
    client: 'Teevexa Ltd',
    title: 'TeeDesk - AI customer support a business can run on its own servers',
    // Social sharing image (no screenshot); made from scripts/social-image-template.html
    ogImage: '/images/og/teedesk.png',
    // Project period from the repositories' commit history
    period: 'Sep 2025 – Sep 2026',
    // Search result title and description (keep under 60 and 155 characters)
    seoTitle: 'TeeDesk: Open-Source AI Customer Support | Benjamin Baya',
    seoDescription:
      'An open-source AI support platform that answers customers on web chat, WhatsApp and Telegram from a business’s own documents, with human handover.',
    summary:
      'An open-source support platform that answers customers on a website, WhatsApp and Telegram from the business’s own documents, and hands over to a person when it isn’t sure.',
    pillars: ['Automate', 'Build'],
    image: null,
    visual: 'support',
    problem:
      'Small support teams answer the same questions all day, and most AI chat tools mean sending customer conversations to a third-party AI service and paying for every message.',
    solution: [
      'A chat widget that can be embedded on any website, plus WhatsApp Business and Telegram channels, all feeding one conversation system.',
      'Answers grounded in the business’s own knowledge base: upload PDF or Word documents and the assistant uses them to reply.',
      'Automatic handover to a human agent when the AI’s confidence is low or the customer is unhappy, with an agent queue to claim and resolve conversations.',
      'The AI model runs locally, so customer data stays on the business’s own servers and there are no per-message AI fees.',
      'Separate, isolated accounts for multiple businesses, each with its own branding, channels and settings.',
      'Analytics on conversation volume, sentiment and common questions, and a nightly job that improves intent recognition from agent feedback.',
    ],
    role: 'Founder and lead software engineer: architecture, the AI pipeline, backend, dashboard and chat widget.',
    tech: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL (pgvector)', 'Redis', 'Ollama (local LLM)', 'Docker', 'WhatsApp Cloud API'],
    outcome:
      'Released as open source under the MIT licence, built to be self-hosted. There is no hosted demo and no usage figures are claimed.',
    links: [{ label: 'Source on GitHub', href: 'https://github.com/teevexa/teedesk' }],
  },
  {
    slug: 'tafsiri-ai',
    shortName: 'Tafsiri AI',
    kind: 'personal',
    label: 'Personal build · AI',
    client: 'Product build',
    title: 'Tafsiri AI - machine translation for Kenya’s languages',
    // Project period from the repositories' commit history
    period: 'Aug 2025 – Sep 2026',
    // Search result title and description (keep under 60 and 155 characters)
    seoTitle: 'Tafsiri AI: Translation for Kenyan Languages | Benjamin Baya',
    summary:
      'Swahili, Somali and English translation on a fine-tunable neural model, with an active-learning loop that improves quality over time.',
    pillars: ['Build', 'Automate'],
    image: 'tafsiri',
    imageAlt: 'Tafsiri AI homepage: “Neural machine translation for Kenya’s languages”',
    liveUrl: 'https://tafsiri-ai-tan.vercel.app',
    problem:
      'Most of Kenya’s ~68 languages are poorly served by mainstream translation tools, and general-purpose AI translators rarely say where they’re unreliable.',
    solution: [
      'Translation between Swahili, Somali and English on a multilingual M2M100 model, with other Kenyan languages listed honestly as a roadmap.',
      'Domain glossaries (medical, legal, technical) that guarantee chosen terms appear in translations.',
      'Every translation gets a confidence score; low-confidence results go to a review queue where corrections feed future model improvement.',
      'A LoRA fine-tuning pipeline for adding new languages from community-contributed parallel text.',
      'Accounts, history and analytics, a community forum, blog, GDPR data export and erasure, and optional billing.',
    ],
    role: 'Designed and built end to end: frontend, API, translation microservice and training pipeline.',
    tech: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Redis', 'PyTorch', 'Hugging Face Transformers', 'Docker'],
    outcome: 'Live as a public demo. A personal product, so there are no commercial figures.',
    links: [
      { label: 'Try the live demo', href: 'https://tafsiri-ai-tan.vercel.app' },
      { label: 'Source on GitHub', href: 'https://github.com/b3njaminbaya/tafsiri-ai' },
    ],
  },

];

export const getCaseStudy = (slug) => CASE_STUDIES.find((c) => c.slug === slug);

export const workImage = (name, width) => `/images/work/${name}-${width}.webp`;

export const KIND_LABEL = {
  client: 'Client project',
  business: 'Company I co-founded',
  employer: 'Buzlin Holdings product',
  teevexa: 'Teevexa product',
  personal: 'Personal product build',
};
