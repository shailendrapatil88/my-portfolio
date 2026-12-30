/** All the site's content lives in this file. */
export interface Job {
  /** Length in years. Sets how wide the job is drawn. */
  years: number;
  /** The kind of phone people carried at the time. */
  phone: 'buttons' | 'slim' | 'notch' | 'full';
  company: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
}

export interface Project {
  /** File name in public/film, without the extension. */
  film: string;
  name: string;
  summary: string;
  contribution: string;
  stack: string[];
  link?: { label: string; href: string };
}

export const profile = {
  name: 'Shailendra Patil',
  title: 'Mobile technical lead',
  intro: 'I lead mobile teams and build Android and Flutter apps, with nearly 14 years across fintech, banking, healthcare and enterprise.',
  about: [
    'I lead 10 Android, iOS and Flutter engineers at Moneycontrol, an app with more than 10 million downloads, and I still write code. Before that I built the open banking consent journeys for HSBC UK, First Direct and Marks & Spencer Bank.',
    'Much of my work sits where Flutter meets native: shipping shared features into existing Android and iOS apps, and setting the architecture, tests and pipelines that let a team keep doing it.',
  ],
  location: 'Pune, India',
  github: 'https://github.com/shailendrapatil88',
  linkedin: 'https://www.linkedin.com/in/shailendra-patil-42529026',
  // Left empty on purpose: each appears in the contact section once filled in.
  email: '',
  resumeUrl: '',
  /** Put a portrait in public/ and name it here, such as 'portrait.jpg', to add it to the About section. */
  photo: 'portrait.jpg',
};

/** The phone comes apart into these layers, front to back. */
export const layers = [
  { name: 'Interface', tools: 'Flutter, Jetpack Compose, Compose Multiplatform, Material 3', note: 'Accessible, and adaptive from phone to tablet.' },
  { name: 'State', tools: 'Riverpod, BLoC, Coroutines, StateFlow', note: 'With Hilt or Dagger for injection on native Android.' },
  { name: 'Architecture', tools: 'Clean architecture, MVVM, modular monorepos, server-driven UI', note: 'Business rules stay apart from the framework.' },
  { name: 'Data', tools: 'REST, WebSocket, Protobuf, Room, Drift, SQLite', note: 'Offline first, syncing when the connection returns.' },
  { name: 'Native platform', tools: 'Platform Channels, Pigeon, dynamic feature delivery, deep links', note: 'Where Flutter and the host app meet.' },
];

/** Everything around the layers. */
export const alsoUsed: { area: string; tools: string }[] = [
  { area: 'Testing', tools: 'JUnit, Mockito, mocktail, Espresso, WireMock, widget tests' },
  { area: 'Delivery', tools: 'Jenkins, GitLab CI, GitHub Actions, Fastlane, SonarQube, Crashlytics' },
  { area: 'Security', tools: 'AES-256, SSL pinning, biometric authentication' },
  { area: 'AI-assisted development', tools: 'Claude, Gemini, custom agent skills, Figma MCP, Gemma on device' },
];

export const jobs: Job[] = [
  {
    company: 'Network18 (Moneycontrol)',
    years: 4.4,
    phone: 'full',
    role: 'Technical Lead',
    period: '2022 to present',
    summary: 'I own technical direction and delivery quality for 10 engineers across the Markets, Editorial and Fintech squads.',
    highlights: [
      'Built Flutter pipelines on Jenkins and GitLab CI that cut release cycles from hours to under 30 minutes',
      'Ran architecture workshops that cut onboarding time by about 20%',
      'Lead API design with product, design, backend and QA',
      'Built AI agent skills, design-to-code workflows and pre-commit architecture checks for the team',
      'Mentor engineers and interview candidates',
    ],
  },
  {
    company: 'Globant',
    years: 2.7,
    phone: 'notch',
    role: 'Senior Software Engineer',
    period: '2019 to 2022',
    summary: 'I built open banking features for three regulated UK banks, in a team spread across time zones.',
    highlights: [
      'Led test-driven development to more than 80% unit test coverage',
      'Turned UK regulatory and UX requirements into technical specs',
    ],
  },
  {
    company: 'Fujitsu Consulting India',
    years: 3.5,
    phone: 'slim',
    role: 'Application Developer',
    period: '2016 to 2019',
    summary: 'I delivered four mobile apps for three clients in diagnostics, agriculture and transit, in a team of six.',
    highlights: [
      'Golden Harvest for Syngenta: a Salesforce tablet app for seed quotes that works offline',
      'Anantham for Syngenta: crop advice and disease guidance for farmers, in several languages',
      'NFC ticketing for Applied Card Technologies: smart-card login and transit passes',
    ],
  },
  {
    company: 'Benchmark IT Solutions',
    years: 3.2,
    phone: 'buttons',
    role: 'Software Engineer',
    period: '2013 to 2016',
    summary: 'I developed four Android apps for enterprise clients in a team of three: GSI Designer, GSI Scout, BMonitored and FastRe.',
    highlights: ['Built offline sync, and camera, GPS and NFC features for field work'],
  },
];

export const education = [
  { degree: 'Master of Computer Applications', school: 'University of Pune', year: '2012' },
  { degree: 'Bachelor of Computer Applications', school: 'Tilak Maharashtra University', year: '2009' },
];

export const projects: Project[] = [
  {
    name: 'Flutter inside Moneycontrol',
    film: 'modules',
    summary: 'Six features, from mutual funds and watchlists to health insurance and the homepage, built once in Flutter and shipped inside the native Android and iOS apps.',
    contribution: 'I drove the move to Flutter and the integration into both host apps. Dropping duplicate native builds cut feature effort by about 40%, with no critical defects after launch.',
    stack: ['Flutter', 'Platform Channels', 'Pigeon', 'Android dynamic feature delivery'],
    link: { label: 'Moneycontrol on Google Play', href: 'https://play.google.com/store/apps/details?id=com.divum.MoneyControl' },
  },
  {
    name: 'Server-driven home screen',
    film: 'server-driven',
    summary: 'A Moneycontrol home screen whose layout comes from the server, so content teams can change it without an app release.',
    contribution: 'I built it on the Strapi CMS and improved rendering speed by more than 70%.',
    stack: ['server-driven UI', 'Strapi'],
  },
  {
    name: 'Open banking consent',
    film: 'consent',
    summary: 'The journey and dashboard where customers of HSBC UK, First Direct and Marks & Spencer Bank approve, view, renew and revoke third-party access to their accounts. The three apps have more than 7 million downloads.',
    contribution: 'I built full lifecycle management for all four consent types: account information, confirmation of funds, domestic and international payments, and variable recurring payments.',
    stack: ['Android', 'clean architecture', 'MVVM', 'JUnit', 'WireMock'],
  },
  {
    name: 'RIS Mobile for Roche',
    film: 'lab',
    summary: 'An inventory app for regulated diagnostic labs that keeps working without a connection.',
    contribution: 'I built it offline-first, locked to a single app in Android kiosk mode.',
    stack: ['Android', 'Lock Task mode'],
  },
];
