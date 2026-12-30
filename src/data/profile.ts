/** All the site's content lives in this file. */
export interface Job {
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
  result: string;
  stack: string[];
  link?: { label: string; href: string };
}

export const profile = {
  name: 'Shailendra Patil',
  title: 'Mobile technical lead',
  intro: 'I lead mobile teams and build Android and Flutter apps, with nearly 14 years across fintech, banking, healthcare and enterprise.',
  about: [
    'I lead 10 Android, iOS and Flutter engineers at Moneycontrol, an app with more than 10 million downloads. Before that I built the open banking consent journeys for HSBC UK, First Direct and Marks & Spencer Bank.',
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

export const skills: { area: string; tools: string[] }[] = [
  { area: 'Mobile', tools: ['Android', 'Kotlin', 'Java', 'Flutter', 'Dart', 'Flutter add-to-app', 'iOS host integration', 'Tablet and iPad layouts', 'Accessibility'] },
  { area: 'Interface and state', tools: ['Jetpack Compose', 'Material Design 3', 'Riverpod', 'BLoC', 'Coroutines', 'StateFlow', 'LiveData', 'RxJava', 'Hilt and Dagger', 'Jetpack Navigation'] },
  { area: 'Architecture', tools: ['System design', 'Clean architecture', 'MVVM', 'SOLID', 'Melos monorepos', 'Server-driven UI', 'API design', 'Offline-first sync'] },
  { area: 'Data and networking', tools: ['REST', 'WebSocket', 'Protobuf', 'Retrofit', 'OkHttp', 'Dio', 'Room', 'SQLite', 'Drift', 'Sembast', 'Strapi CMS'] },
  { area: 'Flutter and native', tools: ['Platform Channels', 'Pigeon', 'Dynamic feature delivery', 'WebView bridge', 'App Links', 'Universal Links', 'Freezed', 'auto_route', 'slang', 'Remote Config'] },
  { area: 'Testing and security', tools: ['TDD', 'JUnit', 'Mockito', 'mocktail', 'Espresso', 'WireMock', 'Widget tests', 'AES-256', 'SSL pinning', 'Biometrics'] },
  { area: 'Delivery', tools: ['Jenkins', 'GitLab CI', 'GitHub Actions', 'Fastlane', 'Gradle', 'SonarQube', 'Crashlytics', 'Flutter DevTools', 'Android Profiler', 'Play Store releases'] },
  { area: 'AI engineering', tools: ['Claude', 'Gemini', 'Antigravity', 'Custom agent skills', 'Figma MCP', 'AI code audits', 'LM Studio', 'Gemma on device'] },
  { area: 'Leadership', tools: ['Mentoring', 'Technical hiring', 'Performance reviews', 'Architecture workshops', 'Code reviews', 'Release sign-off', 'Agile and Scrum'] },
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
    film: 'modules',
    summary: 'I drove the move to Flutter: six features, from mutual funds to the homepage, built once and shipped inside the native Android and iOS apps.',
    result: 'About 40% less effort per feature, with no critical defects after launch',
    stack: ['Flutter', 'Platform Channels', 'Pigeon', 'dynamic feature delivery'],
    link: { label: 'Moneycontrol on Google Play', href: 'https://play.google.com/store/apps/details?id=com.divum.MoneyControl' },
  },
  {
    name: 'Server-driven home screen',
    film: 'server-driven',
    summary: 'I built a Moneycontrol home screen whose layout comes from the server, so content teams can change it without an app release.',
    result: 'Rendering more than 70% faster',
    stack: ['Server-driven UI', 'Strapi CMS'],
  },
  {
    name: 'Open banking consent',
    film: 'consent',
    summary: 'I built the journey and dashboard where customers of HSBC UK, First Direct and Marks & Spencer Bank approve, view, renew and revoke access to their accounts.',
    result: 'All four consent types, live in three banks’ apps with more than 7 million downloads',
    stack: ['Android', 'clean architecture', 'MVVM', 'WireMock'],
  },
  {
    name: 'RIS Mobile for Roche',
    film: 'lab',
    summary: 'I built an inventory app for regulated diagnostic labs that keeps working without a connection and syncs when it returns.',
    result: 'Offline first, and locked to a single app in kiosk mode',
    stack: ['Android', 'Lock Task mode'],
  },
];

export const facts = [
  { value: 14, prefix: '~', suffix: '', label: 'years building mobile apps, since 2013' },
  { value: 10, prefix: '', suffix: '', label: 'engineers led across Android, iOS and Flutter' },
  { value: 10, prefix: '', suffix: 'M+', label: 'downloads of Moneycontrol, the app my team builds' },
  { value: 3, prefix: '', suffix: '', label: 'UK banks running consent journeys I built' },
];

/** Personal apps. Leave the list empty to hide the section. */
export const apps = [
  {
    name: 'Mobile Interview Deck',
    film: 'deck',
    status: 'In progress',
    summary: 'Interview practice for mobile developers: more than 3,300 questions with code, animated diagrams, quizzes and spaced-repetition flashcards. Every question works offline.',
    stack: ['Flutter', 'Riverpod', 'Drift', 'Lottie', 'Supabase'],
  },
  {
    name: 'Money basics',
    film: 'money',
    status: 'In progress',
    summary: 'A private, offline-first money tracker in English, Hindi and Marathi. It covers spending, budgets, debts and savings goals, and works without a connection.',
    stack: ['Flutter', 'Riverpod', 'Drift', 'Melos monorepo', 'clean architecture'],
  },
];
