/** All the site's content lives in this file. */
export interface Job {
  company: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
}

export interface Project {
  name: string;
  summary: string;
  contribution: string;
  stack: string[];
  link?: { label: string; href: string };
}

export interface Tool {
  name: string;
  use: string;
  /** Which side of the stack diagram it sits on. */
  side: 'flutter' | 'kotlin' | 'both';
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
};

/** Drawn top to bottom, from what people see down to how the code is organised. */
export const stack: { layer: string; tools: Tool[] }[] = [
  {
    layer: 'Design',
    tools: [{ name: 'Material Design', use: 'Material 3, accessible and adaptive from phone to tablet', side: 'both' }],
  },
  {
    layer: 'Interface',
    tools: [
      { name: 'Flutter', use: 'Mobile, web and add-to-app', side: 'flutter' },
      { name: 'Jetpack Compose', use: 'Native Android interfaces', side: 'kotlin' },
      { name: 'Compose Multiplatform', use: 'Compose interfaces shared beyond Android', side: 'kotlin' },
    ],
  },
  {
    layer: 'State and async',
    tools: [
      { name: 'Riverpod', use: 'State and dependency injection, with BLoC where a project uses it', side: 'flutter' },
      { name: 'Coroutines', use: 'With StateFlow, and Hilt or Dagger for injection', side: 'kotlin' },
    ],
  },
  {
    layer: 'Structure',
    tools: [{ name: 'Clean architecture', use: 'With MVVM, in modular codebases', side: 'both' }],
  },
];

/** Everything around the stack. */
export const alsoUsed: { area: string; tools: string }[] = [
  { area: 'Data and networking', tools: 'REST, WebSocket, Protobuf, Retrofit, OkHttp, Dio, Room, Drift, SQLite' },
  { area: 'Flutter and native together', tools: 'Platform Channels, Pigeon, dynamic feature delivery, WebView bridge, deep links' },
  { area: 'Testing', tools: 'JUnit, Mockito, mocktail, Espresso, WireMock, widget tests' },
  { area: 'Delivery', tools: 'Jenkins, GitLab CI, GitHub Actions, Fastlane, SonarQube, Crashlytics' },
  { area: 'Security', tools: 'AES-256, SSL pinning, biometric authentication' },
  { area: 'AI-assisted development', tools: 'Claude, Gemini, custom agent skills, Figma MCP, Gemma on device' },
];

export const jobs: Job[] = [
  {
    company: 'Network18 (Moneycontrol)',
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
    summary: 'Six features, from mutual funds and watchlists to health insurance and the homepage, built once in Flutter and shipped inside the native Android and iOS apps.',
    contribution: 'I drove the move to Flutter and the integration into both host apps. Dropping duplicate native builds cut feature effort by about 40%, with no critical defects after launch.',
    stack: ['Flutter', 'Platform Channels', 'Pigeon', 'Android dynamic feature delivery'],
    link: { label: 'Moneycontrol on Google Play', href: 'https://play.google.com/store/apps/details?id=com.divum.MoneyControl' },
  },
  {
    name: 'Server-driven home screen',
    summary: 'A Moneycontrol home screen whose layout comes from the server, so content teams can change it without an app release.',
    contribution: 'I built it on the Strapi CMS and improved rendering speed by more than 70%.',
    stack: ['server-driven UI', 'Strapi'],
  },
  {
    name: 'Open banking consent',
    summary: 'The journey and dashboard where customers of HSBC UK, First Direct and Marks & Spencer Bank approve, view, renew and revoke third-party access to their accounts. The three apps have more than 7 million downloads.',
    contribution: 'I built full lifecycle management for all four consent types: account information, confirmation of funds, domestic and international payments, and variable recurring payments.',
    stack: ['Android', 'clean architecture', 'MVVM', 'JUnit', 'WireMock'],
  },
  {
    name: 'RIS Mobile for Roche',
    summary: 'An inventory app for regulated diagnostic labs that keeps working without a connection.',
    contribution: 'I built it offline-first, locked to a single app in Android kiosk mode.',
    stack: ['Android', 'Lock Task mode'],
  },
];
