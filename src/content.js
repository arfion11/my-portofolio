// Single source for all public copy. Every fact here comes from PORTFOLIO_BRIEF.md.
// Do not add numbers, clients, testimonials or projects that are not in the brief.

export const profile = {
  name: 'Arfion Rizki Diotama',
  role: 'QA Automation Engineer',
  location: 'Tangerang Selatan, Banten, Indonesia',
  linkedin: 'https://www.linkedin.com/in/arfionrizkidiotama/',
  // Built from this file by `npm run cv`; no phone number.
  cv: '/arfion-rizki-diotama-cv.pdf',
  languages: ['Indonesian (native)', 'English (professional working proficiency)'],
};

export const hero = {
  headline: "I break the app so listeners don't have to.",
  sub: 'QA Automation Engineer working with Playwright, Mobilewright, Appium and Claude Code.',
};

export const about = [
  "My best work is the bug you never heard about. I'm a QA Engineer at NOICE, an Indonesian streaming app for podcasts, audiobooks, film and radio with more than 5 million downloads. I test it on Android, iOS, web, TV, cars and Huawei watches, by hand and with code.",
  "Developers get bug reports they can reproduce. Product managers know what's safe to ship. Listeners just press play.",
];

export const platforms = ['Android', 'iOS', 'Web', 'Android TV', 'Android Auto', 'Huawei watches'];

export const experience = [
  {
    role: 'Quality Assurance Engineer',
    company: 'NOICE',
    period: 'Aug 2025 – Present',
    start: '2025-08',
    end: null,
    place: 'South Jakarta, hybrid',
    domain: 'Audio and video streaming',
    logo: 'noice',
    // Numbers below are the ones already in the bullets; nothing new.
    highlights: [
      { value: '−33%', label: 'manual regression time, 12 → 8 hours per release' },
      { value: '6', label: 'platforms tested per release' },
      { value: 'Web + Android', label: 'automation suites running in Jenkins CI/CD' },
    ],
    // Same bullets as the brief, grouped so a recruiter can skim by theme.
    groups: [
      {
        theme: 'Automation and CI',
        icon: 'automation',
        tools: ['Playwright', 'Appium', 'WebdriverIO', 'Cucumber', 'Jenkins', 'Mobilewright'],
        points: [
          'Built Playwright automation for NOICE Open and NOICE Studio and helped build the Android suite (Appium, WebdriverIO, Cucumber), cutting manual regression from 12 to 8 hours per release (33%).',
          'Integrated the suites into Jenkins CI/CD, so regression runs are repeatable instead of fully manual.',
          'Working with a teammate on a Mobilewright suite that covers Android and iOS from one codebase, from test cases and test IDs to test code and run reviews.',
        ],
      },
      {
        theme: 'AI-assisted QA',
        icon: 'ai',
        tools: ['Claude Code', 'MCP', 'Jira', 'Figma', 'Google Sheets'],
        points: [
          'Set up an AI-assisted QA workflow (Claude Code, custom skills, MCP for Jira, Figma and Google Sheets) that turns tickets and designs into human-reviewed test cases, test IDs, test plans and bug reports.',
        ],
      },
      {
        theme: 'Performance, data and coverage',
        icon: 'performance',
        tools: ['Locust', 'Firebase', 'Airbridge', 'Bitmovin', 'MoEngage'],
        points: [
          'Ran staged load and stress tests on backend APIs with Locust, finding CPU overload at peak load.',
          'Validated Android and iOS analytics (Firebase, Airbridge, Bitmovin, MoEngage), catching critical defects.',
          'Audited manual test cases against automation and pinpointed the modules with the largest coverage gaps.',
        ],
      },
      {
        theme: 'Releases and team',
        icon: 'team',
        tools: [],
        points: [
          'Tested releases on six platforms: Android, iOS, web, Android TV, Android Auto and Huawei watches.',
          'Co-mentored a QA intern and started team bug bashes.',
        ],
      },
    ],
  },
  {
    role: 'Quality Assurance Engineer Intern',
    company: 'TransTRACK',
    period: 'Aug 2024 – Jun 2025',
    start: '2024-08',
    end: '2025-06',
    place: 'Bandung, hybrid',
    domain: 'Fleet management and vehicle tracking',
    logo: 'transtrack',
    highlights: [
      { value: '400+', label: 'test cases designed and run, web and mobile' },
      { value: '30+', label: 'API endpoints validated with Postman and Newman' },
      { value: '30+', label: 'sprint review and UAT sessions led' },
    ],
    tools: ['Cypress', 'Postman', 'Newman'],
    points: [
      'Designed and executed 400+ test cases (functional, regression, exploratory) for web and mobile apps.',
      'Automated web tests with Cypress in CI/CD and validated 30+ API endpoints with Postman and Newman.',
      'Led 30+ sprint review and UAT sessions, reporting results to developers, product and stakeholders.',
    ],
  },
  {
    role: 'Mobile Developer',
    company: 'Google Developer Groups on Campus, Telkom University',
    period: 'Dec 2023 – Sep 2024',
    start: '2023-12',
    end: '2024-09',
    place: null,
    domain: null,
    logo: 'gdg',
    tools: ['Kotlin', 'Android Studio', 'Jetpack Compose'],
    points: ['Collaborated on mobile app projects in Kotlin, Android Studio and Jetpack Compose.'],
  },
];

// Current workflow, from the brief's "Current Workflow" section (Dec 2026).
// `human: true` marks the steps where the brief says I review, check or verify.
export const workflowMessage = {
  headline: 'AI drafts. I decide.',
  body: 'Claude Code and my custom QA skills do the reading and the first drafts. Test cases, test failures and bug reports all pass through me.',
};

export const workflow = [
  {
    short: 'Understand',
    title: 'Understand the change',
    body: 'Claude Code reads Jira tickets and Figma/Pencil designs through MCP.',
    tools: ['Claude Code', 'MCP', 'Jira', 'Figma', 'Pencil'],
    human: false,
  },
  {
    short: 'Design tests',
    title: 'Design the tests',
    body: 'Custom QA skills draft test cases, I review them, then they go to Google Sheets with priority and change log.',
    tools: ['Custom QA skills', 'Google Sheets'],
    human: true,
    checkpoint: 'I review every drafted test case.',
  },
  {
    short: 'Test IDs',
    title: 'Agree on test IDs',
    body: 'One shared naming convention for web, Android and iOS, requested from developers before automation starts.',
    tools: ['Web', 'Android', 'iOS'],
    human: false,
  },
  {
    short: 'Automate',
    title: 'Automate',
    body: 'Playwright for web, Mobilewright for Android and iOS (with a teammate), Gherkin scenarios.',
    tools: ['Playwright', 'Mobilewright', 'Gherkin'],
    human: false,
  },
  {
    short: 'Run',
    title: 'Run and triage',
    body: 'Jenkins CI/CD, then I check failures to separate flaky tests from real bugs.',
    tools: ['Jenkins'],
    human: true,
    checkpoint: 'I check failures: flaky test or real bug.',
  },
  {
    short: 'Go deeper',
    title: 'Go deeper',
    body: 'Staged load tests with Locust and Grafana; analytics checks across device logs, Firebase DebugView and Airbridge real-time logs.',
    tools: ['Locust', 'Grafana', 'Firebase DebugView', 'Airbridge'],
    human: false,
  },
  {
    short: 'Report',
    title: 'Report',
    body: 'AI drafts Jira-ready bug reports, I verify every one.',
    tools: ['Claude Code', 'Jira'],
    human: true,
    checkpoint: 'I verify every bug report.',
  },
];

export const caseStudies = [
  {
    id: 'regression',
    title: 'Cutting manual regression by a third',
    stack: ['Playwright', 'Appium', 'WebdriverIO', 'Cucumber', 'Jenkins'],
    problem: 'Every release needed 12 hours of manual regression before it could ship.',
    did: [
      'Built Playwright automation for NOICE Open and NOICE Studio.',
      'Helped build the Android suite with Appium, WebdriverIO and Cucumber.',
      'Integrated the suites into Jenkins CI/CD so regression runs are repeatable instead of fully manual.',
    ],
    result: 'Manual regression went from 12 to 8 hours per release, 33% less.',
    image: 'noice-open',
  },
  {
    id: 'mobilewright',
    title: 'One suite for Android and iOS',
    stack: ['Mobilewright', 'Shared test IDs'],
    problem:
      'Android and iOS are tested against the same features, but separate suites mean writing and maintaining the same tests twice.',
    did: [
      'Working with a teammate on a Mobilewright suite that covers Android and iOS from one codebase.',
      'The same test IDs are used on both platforms, so one test can find the same element on either app.',
      'The work covers the whole chain: test cases, test IDs, test code and run reviews.',
    ],
    result: 'One codebase for two platforms. Built together with a teammate; work in progress.',
    visual: 'split',
  },
  {
    id: 'ai-qa',
    title: 'AI-assisted QA with human review',
    stack: ['Claude Code', 'Custom skills', 'MCP: Jira, Figma, Google Sheets'],
    problem:
      'Turning every ticket and design into test cases, test IDs, test plans and bug reports takes time, and AI output cannot be trusted blindly.',
    flow: [
      'Jira ticket and Figma design',
      'Claude Code with custom skills and MCP',
      'Draft test cases, test IDs, test plan and bug reports',
      'Human review before anything is used',
    ],
    did: [
      'Set up Claude Code with custom skills and MCP connections to Jira, Figma and Google Sheets.',
      'The workflow reads tickets and designs, then drafts test cases, test IDs, test plans and bug reports.',
      'Every draft is reviewed by a person before it is used.',
    ],
    result: 'Drafting moves to the tool; judgment stays with the tester.',
  },
  {
    id: 'load',
    title: 'Load testing before real traffic does it',
    stack: ['Locust', 'Grafana'],
    problem:
      'A backend that works for one tester can still fall over when many listeners arrive at once.',
    did: [
      'Ran staged load and stress tests on backend APIs with Locust.',
      'Watched the system under load in Grafana.',
    ],
    result: 'Found CPU overload at peak load.',
    visual: 'ramp',
  },
];

// Filters for the Skills board. Each tool's `at` lists where it was used; every
// entry is backed by a role, project or certificate on this page. Tools with no
// such source go in skillsOther instead of guessing a place.
export const skillFilters = [
  { id: 'noice', label: 'NOICE', match: ['noice'], phrase: 'at NOICE' },
  { id: 'transtrack', label: 'TransTRACK', match: ['transtrack'], phrase: 'at TransTRACK' },
  { id: 'gdg', label: 'GDG on Campus', match: ['gdg'], phrase: 'at GDG on Campus' },
  {
    id: 'own',
    label: 'Own projects',
    match: ['demo', 'loveopoly'],
    phrase: 'in my own projects',
    detail: 'the Playwright demo repo and Loveopoly',
  },
  {
    id: 'cert',
    label: 'Certificates',
    match: ['cert'],
    phrase: 'for my certificates',
    detail: 'MongoDB developer paths',
  },
  { id: 'all', label: 'All tools', match: null },
];

export const skills = [
  {
    group: 'Automation',
    items: [
      { name: 'Playwright', at: ['noice', 'demo', 'loveopoly'] },
      { name: 'Mobilewright', at: ['noice'], note: 'with a teammate' },
      { name: 'Appium', at: ['noice'] },
      { name: 'WebdriverIO', at: ['noice'] },
      { name: 'Cucumber/Gherkin (BDD)', at: ['noice'] },
      { name: 'Cypress', at: ['transtrack'] },
    ],
  },
  {
    group: 'API and performance',
    items: [
      { name: 'REST API testing', at: ['transtrack'] },
      { name: 'Postman', at: ['transtrack'] },
      { name: 'Newman', at: ['transtrack'] },
      { name: 'Locust', at: ['noice'] },
      { name: 'Grafana', at: ['noice'] },
    ],
  },
  {
    group: 'Programming',
    items: [
      { name: 'TypeScript', at: ['demo'] },
      { name: 'JavaScript', at: ['loveopoly'] },
      { name: 'Kotlin', at: ['gdg'] },
      { name: 'Java', at: ['cert'] },
      { name: 'Python', at: ['cert'] },
      { name: 'Node.js', at: ['cert'] },
      { name: 'MongoDB', at: ['cert'] },
    ],
  },
  {
    group: 'CI/CD and tools',
    items: [
      { name: 'Jenkins', at: ['noice'] },
      { name: 'Git and GitHub Actions', at: ['demo'] },
      { name: 'Jira', at: ['noice'] },
      { name: 'Figma', at: ['noice'] },
      { name: 'Firebase', at: ['noice', 'loveopoly'] },
    ],
  },
  {
    group: 'AI in QA',
    items: [
      { name: 'Claude Code', at: ['noice'] },
      { name: 'Custom skills', at: ['noice'] },
      { name: 'Model Context Protocol (MCP)', at: ['noice'] },
    ],
  },
];

export const skillsOther = [
  'Selenium',
  'Swagger',
  'SQL (MySQL, PostgreSQL)',
  'Bitbucket',
  'Confluence',
];

export const education = [
  {
    degree: "Bachelor's Degree, Information Systems",
    school: 'BINUS University',
    period: '2026 – Present',
    note: 'In progress',
    logo: 'binus',
  },
  {
    degree: "Associate's Degree, Application Software Engineering",
    school: 'Telkom University',
    period: '2022 – 2025',
    note: 'GPA 3.86',
    logo: 'telkom',
  },
];

export const certifications = [
  { name: 'MongoDB Java Developer Path', issuer: 'MongoDB', year: '2024' },
  { name: 'MongoDB Python and Node.js Developer Paths', issuer: 'MongoDB', year: '2023' },
  { name: 'HCIA-Datacom', issuer: 'Huawei', year: '2023' },
  { name: 'Google IT Support Professional Certificate', issuer: 'Coursera', year: '2022' },
];

export const contact = {
  text: 'Want to talk about test automation, flaky tests, or using AI in QA without trusting it blindly? Message me on LinkedIn.',
};

export const nav = [
  { id: 'workflow', label: 'Workflow' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'case-studies', label: 'Case studies' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

// Public example repo. Stays hidden until `url` is set to a live, public GitHub repo
// whose CI is green. Source: ~/Downloads/playwright-qa-demo
export const demoRepo = {
  url: 'https://github.com/arfion11/playwright-qa-demo',
  title: 'Public Playwright suite with CI',
  body: 'My own example against public demo sites, not employer code: page objects, test IDs, negative paths, an order-total check, web plus Android and iOS emulation, API tests, and GitHub Actions that report flaky tests instead of hiding them.',
  stack: ['Playwright', 'TypeScript', 'GitHub Actions'],
};

// Personal project, added at Arfion's request (Dec 2026). Facts from the game's
// public README and live site.
export const loveopoly = {
  title: 'Loveopoly',
  tagline: 'A trip-around-the-world board game for couples and friends',
  body: 'Buy romantic cities, build them up to landmarks, and win with Color Trio, Lane King or Attraction Collector. Play on one device, against an AI with three levels, or online with a room code. It installs as an app and plays offline.',
  qa: 'I tested it the way I test at work: AI-vs-AI simulations that check the game rules, Playwright flows in the browser, online play across tabs, random-click monkey tests on desktop and phones, axe-core accessibility checks, and Firebase security rules in the emulator, all running in GitHub Actions.',
  stack: ['JavaScript', 'Vite', 'Firebase', 'Playwright', 'axe-core', 'PWA'],
  playUrl: 'https://loveopoly.web.app',
  codeUrl: 'https://github.com/arfion11/-Loveopoly',
};
