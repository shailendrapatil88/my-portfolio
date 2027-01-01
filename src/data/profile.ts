/** All the site's content lives in this file. */
export interface Job {
  company: string;
  /** One word for the career strip in the opening, and what it says there. */
  short: string;
  brief: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
}

export interface Project {
  /** File name in public/film, without the extension. */
  film: string;
  name: string;
  /** One or two words for the switch in the opening, and the caption and sentence shown there. */
  short: string;
  brief: { caption: string; text: string };
  /** Who it was for, my role there and when. */
  client: string;
  role: string;
  when: string;
  summary: string;
  /** The headline result: a short value and the words that complete it. */
  metric: { value: string; caption: string };
  stack: string[];
  /** The colour of the card's light. */
  tint: string;
  link?: { label: string; href: string };
}

export const profile = {
  name: 'Shailendra Patil',
  title: 'Mobile technical lead',
  intro: 'I lead mobile teams and build Android and Flutter apps, with nearly 14 years across fintech, banking, healthcare and enterprise.',
  about:
    'I lead 10 Android, iOS and Flutter engineers at Moneycontrol, an app with more than 10 million downloads. Before that I built the open banking consent journeys for HSBC UK, First Direct and Marks & Spencer Bank. Much of my work sits where Flutter meets native: shipping shared features into existing apps, and setting the architecture, tests and pipelines that let a team keep doing it.',
  location: 'Pune, India',
  github: 'https://github.com/shailendrapatil88',
  linkedin: 'https://www.linkedin.com/in/shailendra-patil-42529026',
  // Left empty on purpose: each appears in the contact section once filled in.
  email: '',
  resumeUrl: '',
};

/** Products and clients, named in the opening. */
export const clients = ['Moneycontrol', 'HSBC UK', 'First Direct', 'M&S Bank', 'Roche', 'Syngenta'];

export const skills: { area: string; /** For the switch in the opening. */ short: string; tools: string[] }[] = [
  { area: 'Mobile', short: 'Mobile', tools: ['Android', 'Kotlin', 'Java', 'Flutter', 'Dart', 'Flutter add-to-app', 'iOS host integration', 'Tablet and iPad layouts', 'Accessibility'] },
  { area: 'Interface and state', short: 'Interface', tools: ['Jetpack Compose', 'Material Design 3', 'Riverpod', 'BLoC', 'Coroutines', 'StateFlow', 'LiveData', 'RxJava', 'Hilt and Dagger', 'Jetpack Navigation'] },
  { area: 'Architecture', short: 'Architecture', tools: ['System design', 'Clean architecture', 'MVVM', 'SOLID', 'Melos monorepos', 'Server-driven UI', 'API design', 'Offline-first sync'] },
  { area: 'Data and networking', short: 'Data', tools: ['REST', 'WebSocket', 'Protobuf', 'Retrofit', 'OkHttp', 'Dio', 'Room', 'SQLite', 'Drift', 'Sembast', 'Strapi CMS'] },
  { area: 'Flutter and native', short: 'Native bridge', tools: ['Platform Channels', 'Pigeon', 'Dynamic feature delivery', 'WebView bridge', 'App Links', 'Universal Links', 'Freezed', 'auto_route', 'slang', 'Remote Config'] },
  { area: 'Testing and security', short: 'Testing', tools: ['TDD', 'JUnit', 'Mockito', 'mocktail', 'Espresso', 'WireMock', 'Widget tests', 'AES-256', 'SSL pinning', 'Biometrics'] },
  { area: 'Delivery', short: 'Delivery', tools: ['Jenkins', 'GitLab CI', 'GitHub Actions', 'Fastlane', 'Gradle', 'SonarQube', 'Crashlytics', 'Flutter DevTools', 'Android Profiler', 'Play Store releases'] },
  { area: 'AI engineering', short: 'AI', tools: ['Claude', 'Gemini', 'Antigravity', 'Custom agent skills', 'Figma MCP', 'AI code audits', 'LM Studio', 'Gemma on device'] },
  { area: 'Leadership', short: 'Leadership', tools: ['Mentoring', 'Technical hiring', 'Performance reviews', 'Architecture workshops', 'Code reviews', 'Release sign-off', 'Agile and Scrum'] },
];

export const jobs: Job[] = [
  {
    company: 'Network18 (Moneycontrol)',
    short: 'Network18',
    brief: 'I set the technical direction for 10 engineers on Moneycontrol.',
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
    short: 'Globant',
    brief: 'I built open banking for three UK banks, with over 80% unit test coverage.',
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
    short: 'Fujitsu',
    brief: 'I delivered four apps in diagnostics, agriculture and transit.',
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
    short: 'Benchmark',
    brief: 'I developed four Android apps for enterprise clients.',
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
    short: 'Flutter',
    brief: { caption: 'less effort per feature', text: 'Six features built once and shipped inside the native Android and iOS apps.' },
    client: 'Network18, for Moneycontrol',
    role: 'Technical Lead',
    when: '2022 to present',
    summary: 'I drove the move to Flutter. Six features, from mutual funds to the homepage, were built once and shipped inside the native Android and iOS apps.',
    metric: { value: '~40%', caption: 'less effort per feature, and no critical defects after launch' },
    stack: ['Flutter', 'Platform Channels', 'Pigeon', 'Dynamic feature delivery'],
    tint: '#4c8dff',
    link: { label: 'Moneycontrol on Google Play', href: 'https://play.google.com/store/apps/details?id=com.divum.MoneyControl' },
  },
  {
    name: 'Server-driven home screen',
    film: 'server-driven',
    short: 'Server UI',
    brief: { caption: 'faster home screen rendering', text: 'The layout comes from the server, so content teams change it without an app release.' },
    client: 'Network18, for Moneycontrol',
    role: 'Technical Lead',
    when: '2022 to present',
    summary: 'I built a Moneycontrol home screen whose layout comes from the server, so content teams can change it without an app release.',
    metric: { value: '70%+', caption: 'faster rendering of the home screen' },
    stack: ['Server-driven UI', 'Strapi CMS'],
    tint: '#22c7a9',
  },
  {
    name: 'Open banking consent',
    film: 'consent',
    short: 'Banking',
    brief: { caption: 'downloads across three UK bank apps', text: 'Customers of HSBC UK, First Direct and M&S Bank approve and revoke account access here.' },
    client: 'Globant, for HSBC UK, First Direct and M&S Bank',
    role: 'Senior Software Engineer',
    when: '2019 to 2022',
    summary: 'I built the journey and dashboard where bank customers approve, view, renew and revoke access to their accounts. All four consent types are live.',
    metric: { value: '7M+', caption: 'downloads across the three UK bank apps it runs in' },
    stack: ['Android', 'Clean architecture', 'MVVM', 'WireMock'],
    tint: '#ff5d73',
  },
  {
    name: 'RIS Mobile for Roche',
    film: 'lab',
    short: 'Roche',
    brief: { caption: 'first, so stock counts never stop', text: 'Inventory for regulated diagnostic labs. It syncs when the network returns.' },
    client: 'Fujitsu, for Roche',
    role: 'Application Developer',
    when: '2016 to 2019',
    summary: 'I built an inventory app for regulated diagnostic labs. It keeps working without a connection, syncs when it returns, and locks the device to a single app.',
    metric: { value: 'Offline', caption: 'first, so stock counts never stop when the network does' },
    stack: ['Android', 'Lock Task mode'],
    tint: '#a78bfa',
  },
];

/** Personal apps. Leave the list empty to hide the section. */
export const apps = [
  {
    name: 'Mobile Interview Deck',
    film: 'deck',
    status: 'In progress',
    brief: '3,300+ practice questions',
    summary: 'Interview practice for mobile developers: more than 3,300 questions with code, animated diagrams, quizzes and spaced-repetition flashcards. Every question works offline.',
    stack: ['Flutter', 'Riverpod', 'Drift', 'Lottie', 'Supabase'],
  },
  {
    name: 'moneybasics',
    film: 'money',
    status: 'In progress',
    brief: 'Offline-first money tracker',
    summary: 'A private, offline-first money tracker in English, Hindi and Marathi. It covers spending, budgets, debts and savings goals, and works without a connection.',
    stack: ['Flutter', 'Riverpod', 'Drift', 'Melos monorepo', 'clean architecture'],
  },
];
