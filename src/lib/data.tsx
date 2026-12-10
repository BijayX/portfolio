// Single source of truth for the contact address (mailto link + contact form).
// Lives here, not in site-config, because site-config reads server-only env vars
// and would crash client components that import it.
export const contactEmail = 'sthabeejay2060@gmail.com';

export const profileLinks = {
  github: 'https://github.com/BijayX',
  linkedin: 'https://www.linkedin.com/in/bijay-shrestha-b26477245',
  cv: '/Bijay_shrestha_Resume.pdf',
} as const;

export const navLinks = [
  { name: 'Work', hash: '#work' },
  { name: 'Experience', hash: '#experience' },
  { name: 'Skills', hash: '#skills' },
  { name: 'About', hash: '#about' },
  { name: 'Contact', hash: '#contact' },
] as const;

// Payment and financial systems integrated in production (from the CV).
// `kind` says what the system is, not which client used it.
export const paymentSystems = [
  { name: 'Stripe Connect', kind: 'Marketplace payouts' },
  { name: 'Stripe Billing', kind: 'Subscriptions' },
  { name: 'Apple In-App Purchase', kind: 'iOS subscriptions' },
  { name: 'Google Play Billing', kind: 'Android subscriptions' },
  { name: 'Apple Pay & Google Pay', kind: 'Wallet checkout' },
  { name: 'Plaid', kind: 'Bank account data' },
  { name: 'Basiq', kind: 'Australian open banking' },
  { name: 'Khalti', kind: 'Nepal digital wallet' },
  { name: 'eSewa', kind: 'Nepal digital wallet' },
  { name: 'Razorpay', kind: 'India payments' },
] as const;

type ClientProject = {
  name: string;
  logo: string;
  summary: string;
  years?: string;
  description: string;
  stack: readonly string[];
  url: string;
};

export const clientProjects: readonly ClientProject[] = [
  {
    name: 'Rentsy',
    logo: '/projects/rentsy.png',
    summary: 'Multi-vendor rental marketplace, Australia',
    years: '2024 – now',
    description:
      'Built the front end and back end of a marketplace with thousands of listings from hundreds of rental partners: location-based search, a multi-store cart, date-based booking, the Rentsy Dollars wallet, and automated vendor payouts through Stripe Connect.',
    stack: [
      'Laravel',
      'React',
      'MySQL',
      'Stripe Connect',
      'Firebase',
      'AWS S3',
    ],
    url: 'https://rentsy.com.au/',
  },
  {
    name: 'WIDI',
    logo: '/projects/widi.png',
    summary: 'Digital legacy platform, Australia',
    years: '2024',
    description:
      'A vault that stores documents and personal messages and releases them to nominated recipients after a verified death. I built Stripe subscription billing with storage add-ons, a scheduler for messages dated years ahead, and encrypted storage for high-sensitivity data.',
    stack: ['Laravel', 'Next.js', 'MySQL', 'Stripe', 'AWS S3'],
    url: 'https://widiapp.com.au/',
  },
  {
    name: 'Good Sam',
    logo: '/projects/goodsam.png',
    summary: 'Community safety app, Australia',
    years: '2025',
    description:
      "Sole developer. Owners put QR stickers on cars, boats and property; anyone can scan and report an issue, and the owner gets a real-time alert without either side's contact details being shared. Built per-asset yearly subscriptions, escalation to a second contact, and referrals.",
    stack: ['Laravel', 'MySQL', 'Firebase', 'AWS', 'REST API'],
    url: 'https://goodsamact.com/',
  },
  {
    name: 'Become Secure',
    logo: '/projects/becomesecure.png',
    summary: 'Attachment-theory app for iOS and Android, Australia',
    years: '2025',
    description:
      'Led the backend and mobile refactor across regular App Store and Google Play releases. Integrated in-app purchases for weekly, monthly, yearly and lifetime plans, and built the APIs for quizzes, journals, progress tracking and reminders.',
    stack: ['Laravel API', 'React Native', 'Firebase', 'Apple/Google IAP'],
    url: 'https://www.becomesecure.com.au/',
  },
  {
    name: 'Goals FM',
    logo: '/projects/goalsfm.png',
    summary: 'Financial guidance for young athletes, Australia',
    description:
      'Built the Laravel REST APIs behind separate player and agent user types, role-based onboarding and member accounts.',
    stack: ['Laravel', 'REST API', 'Mobile app'],
    url: 'https://www.goalsfm.com.au/',
  },
  {
    name: 'Hooked Up',
    logo: '/projects/hookedup.png',
    summary: 'Social app for hunting, fishing and camping',
    description:
      'Built the complete Laravel backend: matching, events, forums, real-time chat, a social feed and premium features unlocked through in-app purchases.',
    stack: ['Laravel', 'JWT', 'Firebase', 'In-app purchases', 'MySQL'],
    url: 'https://hookedupapp.com/',
  },
];

export const featuredProject = {
  title: 'FlowPilot',
  tagline: 'Business automation platform for small businesses',
  image: '/projects/flowpilot.png',
  description:
    'Welcomes new leads, chases unpaid invoices and keeps orders organised by connecting the apps a business already uses. Owners pick a goal in plain English and FlowPilot builds the automation. I designed and built it end to end.',
  highlights: [
    'Visual flow builder with filters, branches, delays and approvals',
    '30+ integrations, including Xero, Stripe, Shopify, HubSpot and Slack',
    'Background task engine with webhooks, scheduling and automatic retries',
    'Multi-tenant workspaces, roles, magic-link auth and an admin portal',
    'Encrypted credentials, daily limits and quiet hours',
    'Tested with Vitest and Playwright, with CI on GitHub Actions',
  ],
  stack: [
    'Next.js 16',
    'React 19',
    'TypeScript',
    'Tailwind CSS 4',
    'PostgreSQL',
    'Drizzle ORM',
    'Better Auth',
    'Turborepo',
    'Playwright',
  ],
} as const;

export const openSource = [
  {
    name: 'nepal-pay',
    description:
      "One initiate, verify and lookup API over Nepal's two main wallets, Khalti and eSewa. The Node and Laravel packages share one spec and one set of test fixtures, with zero runtime dependencies and CI running Vitest and PHPStan level 8.",
    links: [
      { label: 'npm', href: 'https://www.npmjs.com/package/@bijayx/nepal-pay' },
      {
        label: 'Packagist',
        href: 'https://packagist.org/packages/bijayx/nepal-pay-laravel',
      },
      { label: 'GitHub', href: 'https://github.com/BijayX/nepal-pay-node' },
    ],
  },
  {
    name: 'iap-guard',
    description:
      'Server-side receipt verification for Apple and Google in-app purchases, with ownership rules for multi-device and multi-account cases, store webhooks and entitlements. Published for Node and Laravel.',
    links: [
      { label: 'npm', href: 'https://www.npmjs.com/package/@bijayx/iap-guard' },
      {
        label: 'Packagist',
        href: 'https://packagist.org/packages/bijayx/iap-guard-laravel',
      },
      { label: 'GitHub', href: 'https://github.com/BijayX/iap-guard-node' },
    ],
  },
] as const;

export const experience = {
  company: 'UNO Technology',
  role: 'Full-stack developer',
  years: '2023 – now',
  location: 'Kathmandu, Nepal. Remote delivery for Australian clients.',
  progression:
    'Joined as an intern in 2023 and was promoted to junior developer, then to full-stack developer.',
  points: [
    'Own end-to-end delivery of web and mobile products on Laravel and Node back ends with React and Next.js front ends, across four live client platforms.',
    'Integrated 10+ payment and financial systems: Stripe Connect, subscriptions, Payment Intents, webhooks and refunds, Apple and Google in-app purchases, Plaid and Basiq.',
    'Fixed critical payment and refund issues so wallet credits and transaction states stay consistent with Stripe.',
    'Built real-time features: Firebase chat, FCM push notifications, Agora video and voice calls, ClickSend SMS and email.',
    'Run queues, scheduled jobs and Supervisor workers; deploy and support staging and production Linux servers on AWS.',
    'Write feature and unit tests with PHPUnit and Pest for payment, booking and API flows, and take part in code reviews.',
  ],
  earlier: [
    {
      years: '2022',
      text: 'Freelance UI design in Figma for small business clients.',
    },
  ],
  education: [
    {
      years: '2022 – 2025',
      text: 'Bachelor in Information Technology, Lincoln University College (Phoenix College of Management). CGPA 3.8.',
    },
    {
      years: '2024',
      text: 'Meta Front-End Developer Certificate, Coursera.',
    },
  ],
} as const;

export const skills = [
  {
    group: 'Backend',
    items:
      'PHP, Laravel, Node.js, Express, REST API design, queues and scheduled jobs',
  },
  {
    group: 'Frontend',
    items:
      'React, Next.js, TypeScript, Tailwind CSS, React Native. Familiar with Vue.js, Inertia and Livewire.',
  },
  {
    group: 'Payments',
    items:
      'Stripe (Connect, Billing, Payouts), Apple Pay and Google Pay, Apple and Google in-app purchases, Plaid, Basiq, Khalti, eSewa, Razorpay',
  },
  {
    group: 'Testing',
    items: 'PHPUnit, Pest, Vitest, Playwright, PHPStan (level 8)',
  },
  {
    group: 'Databases',
    items: 'MySQL, PostgreSQL, Firebase Realtime Database, MongoDB',
  },
  {
    group: 'Cloud and DevOps',
    items:
      'AWS (EC2, S3), Docker, Linux, PHP-FPM, Supervisor, GitHub Actions CI/CD',
  },
  {
    group: 'Real-time and AI',
    items: 'Firebase chat and FCM, Agora, ClickSend, OpenAI API, Gemini API',
  },
] as const;

export const services = [
  {
    title: 'Web applications',
    description:
      'Marketplaces, booking systems and SaaS dashboards in Laravel, React and Next.js, from first version to production.',
  },
  {
    title: 'Mobile app backends',
    description:
      'REST APIs for iOS and Android apps: auth, user data, real-time chat and push notifications.',
  },
  {
    title: 'Payments and subscriptions',
    description:
      'Stripe Connect payouts, subscription billing, App Store and Google Play purchases, and bank data through Plaid or Basiq.',
  },
  {
    title: 'Admin panels',
    description:
      'Internal tools for users, orders, content and subscriptions, so your team can run the business without a developer.',
  },
] as const;

export const workProcess = [
  'A clear scope and estimate before work starts',
  'Written progress updates and short demo videos',
  'Clean, documented code in your repository, so you own everything',
  'Working hours that overlap with Australia and Europe',
] as const;

export const ownProjects = [
  {
    name: 'Urja',
    summary: 'EV charging and booking platform for Nepal, in development',
    description:
      'Drivers find chargers and book slots. I built the REST API and the admin dashboard for stations, chargers, bookings, NPR pricing and staff roles with enforced two-factor sign-in.',
    stack: ['Next.js 16', 'TypeScript', 'Express', 'Prisma', 'PostgreSQL'],
    note: 'Private repository. Demo on request.',
  },
] as const;

export const earlierProjects = [
  {
    name: 'FinSmarts',
    description: 'Personal finance tracker with AI advice from the Gemini API.',
    stack: 'Next.js, Clerk, Neon',
    links: [{ label: 'GitHub', href: 'https://github.com/BijayX/FinSmarts' }],
  },
  {
    name: 'DigitalFood',
    description:
      'Food ordering app with JWT auth, an admin dashboard and Khalti payments.',
    stack: 'React, Node.js, Express',
    links: [
      { label: 'Demo', href: 'https://digital-food-livid.vercel.app/' },
      {
        label: 'GitHub',
        href: 'https://github.com/BijayX/DigitalFoodsFrontend',
      },
    ],
  },
  {
    name: 'TaskTrack Pro',
    description: 'Client and task management system.',
    stack: 'Laravel, Bootstrap',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/BijayX/client-management-system-development',
      },
    ],
  },
] as const;
