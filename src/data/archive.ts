export interface PersonProfile {
  name: string;
  fullName: string;
  role: string;
  location: string;
  university: string;
  frontendStack: string[];
  backendStack: string[];
}

export interface ChapterNavItem {
  id: string;
  code: string;
  label: string;
  months: string;
  accent: string;
  activeRange: [number, number];
}

export interface PdfWindowFeature {
  id: string;
  label: string;
  title: string;
  summary: string;
  mockLines: string[];
  actionLabel: string;
  resultNote: string;
  zDefault: number;
}

export interface HomeSpotCard {
  id: string;
  label: string;
  propertyTitle: string;
  areaLabel: string;
  roleView: 'Discovery' | 'Owner' | 'Agent';
  frontHeadline: string;
  frontSub: string;
  backTitle: string;
  backPoints: string[];
  mockupTag: string;
}

export interface GitInsightAnalyzer {
  id: string;
  name: string;
  shortDesc: string;
  examines: string[];
  illustrativeExample: string;
  accentColor: string;
}

export interface CourtroomIssue {
  id: string;
  analyzer: string;
  title: string;
  detail: string;
  outcome: 'RESOLVED' | 'INTRODUCED' | 'IMPROVED' | 'WORSENED' | 'STILL HERE';
  fixHint: string;
}

export interface CourtroomScenario {
  id: 'approved' | 'needs-work' | 'blocked';
  label: string;
  prTitle: string;
  branch: string;
  baseCommit: string;
  headCommit: string;
  verdict: 'APPROVED' | 'NEEDS WORK' | 'BLOCKED';
  scoreBase: number;
  scoreHead: number;
  issues: CourtroomIssue[];
  suggestedFixes: string[];
}

export interface DsaTopic {
  name: string;
  note: string;
  status: 'Explored' | 'Practiced' | 'Humbled by';
}

export interface NoLiesPlayer {
  id: string;
  name: string;
  initials: string;
  color: string;
  demoVotes: number;
  alibi: string;
}

export interface HealthBridgeRoleView {
  id: 'patient' | 'receptionist' | 'doctor';
  roleLabel: string;
  heading: string;
  subtitle: string;
  primaryWorkflow: string;
  highlights: { label: string; detail: string; status: string }[];
  realtimeNote: string;
  screenshot?: string;
  screenshotCaption?: string;
}

export interface SampleIngredient {
  id: string;
  label: string;
  folderCount: string;
  note: string;
  reaction: string;
  isSecret?: boolean;
}

export interface RecoveryStage {
  id: string;
  code: string;
  title: string;
  explanation: string;
  lines: string[];
  status: string;
  tone: 'ok' | 'warn' | 'done';
}

export interface WorkshopItem {
  id: string;
  title: string;
  description: string;
  status: 'BUILT' | 'EXPLORED' | 'IN PROGRESS' | 'SCOPED' | 'CONCEPT';
  group: 'Built or explored' | 'In progress' | 'Scoped or conceptual';
  stackNote: string;
}

export interface AnimeRating {
  title: string;
  rating: string;
  note: string;
}

export interface RoadmapLevel {
  id: string;
  code: string;
  title: string;
  timeframe: string;
  objectives: string[];
  technologies: string[];
  plannedProjects: string[];
  whyItMatters: string;
  sequenceNote?: string;
}

export const ARCHIVE_DATA = {
  person: {
    name: 'Fiyin',
    fullName: 'Bejide Mofiyinfoluwa Israel',
    role: 'Frontend Developer',
    location: 'Lagos, Nigeria',
    university: 'Computer Science undergraduate, University of Lagos',
    frontendStack: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js'],
    backendStack: [
      'Node.js',
      'Express',
      'PostgreSQL',
      'MongoDB',
      'Prisma',
      'REST APIs',
      'Socket.IO',
    ],
  } satisfies PersonProfile,

  opening: {
    year: '2026.',
    tagline: 'I built. I broke. I experimented. I grew.',
    subtext: 'A year in code, curiosity, questionable decisions and a few unexpected plot twists.',
    instruction: 'Scroll to open the archive.',
  },

  brandAssets: {
    logo: '/src/assets/images/developer_headset_logo_1798306360886.jpg',
    logoAlt: 'Illustrated developer logo wearing a headset and glasses',
  },

  // Real Spotify Wrapped and GitHub Wrapped URLs & stats.
  wrappedLinks: {
    spotifyUrl:
      'https://www.spotify.com/wrapped-share/a99ba8a81d804c178f149cc619b9295f?si=AYnCuIS4SGyTvINNUMHr5g&utm_source=copy-link&feature=wrapped&destination=datastories&lang=en&sci=spotify%3Acard-config%3A0cjrLhaW4ds3p5760R1Akn',
    githubUrl: 'https://git-wrapped.com/profiles/Bejide-123',
  },

  wrappedCards: {
    spotify: {
      topArtists: ['Twenty One Pilots', 'Tems'],
      wrappedTopArtists: ['Todd Dulaney', 'Asake', 'Seyi Vibez', 'FOLA', 'kaestrings'],
      verifiedNotes: [
        'Heavy rotation while building and debugging.',
        'Afrobeats & Amapiano production experiments (147 samples, 0 full beats).',
      ],
      defaultGenre: 'Gospel',
      defaultMinutes: '17,325',
      defaultTracks: [
        { title: 'Go To Town', artist: 'Spotify Wrapped #1' },
        { title: 'Life Is Slo & I Knoww', artist: 'Spotify Wrapped #2' },
        { title: 'treat u right', artist: 'Spotify Wrapped #3' },
        { title: 'Proverbs 3 (Tablet ...', artist: 'Spotify Wrapped #4' },
        { title: 'Fear Of God', artist: 'Spotify Wrapped #5' },
      ],
    },
    github: {
      handle: '@Bejide-123',
      percentile: 'Top 20%',
      powerLevel: 'Adventurer',
      bestMonth: 'July',
      bestDay: 'Fri',
      stars: '3',
      languageBreakdown: [
        { name: 'TypeScript', pct: 55, color: '#C8FF00' },
        { name: 'JavaScript', pct: 39, color: '#FFD83B' },
        { name: 'Python', pct: 4, color: '#FF551A' },
        { name: 'CSS', pct: 2, color: '#0052FF' },
      ],
      highlightedRepos: [
        'Bejide-123/HealthBridge-Backend',
        'Bejide-123/gitinsight.ai',
        'Bejide-123/No-Lies',
        'Bejide-123/greatminds',
        'Bejide-123/New-Portfolio',
        'oluwakoya12/tracker',
      ],
      topLanguages: ['TypeScript (55%)', 'JavaScript (39%)', 'Python (4%)', 'CSS (2%)'],
      defaultCommits: '413',
      defaultStreak: '8 days',
      defaultActiveDays: '',
      defaultTopLang: 'TypeScript',
      monthMilestones: [
        { month: 'JAN', note: 'Slow loading screen & early experiments', level: 1 },
        { month: 'FEB', note: 'Applications, interviews & early HealthBridge sketches', level: 1 },
        { month: 'MAR', note: 'SkilvoraX internship begins', level: 2 },
        { month: 'APR', note: 'GitInsight AI begins alongside SkilvoraX', level: 3 },
        { month: 'MAY', note: 'SkilvoraX + GitInsight AI building momentum', level: 3 },
        { month: 'JUN', note: 'PDF platform, HomeSpot & GitInsight iterations', level: 3 },
        { month: 'JUL', note: 'Best commit month + July 12 birthday offline', level: 4 },
        { month: 'AUG', note: 'The DSA Era (Python + Sliding Window)', level: 3 },
        { month: 'SEP', note: 'No Lies! & HealthBridge expansion', level: 4 },
        { month: 'OCT', note: 'SkilvoraX wraps up; HealthBridge deepens', level: 4 },
        { month: 'NOV', note: 'PR Analyser & database recovery prep', level: 4 },
        { month: 'DEC', note: 'Boss Fight recovery & 2026 Archive', level: 4 },
      ],
    },
  },

  chapters: [
    { id: 'loading', code: '01', label: 'Loading...', months: 'Jan–Mar', accent: '#FFD83B', activeRange: [0.06, 0.14] },
    { id: 'skilvorax', code: '02', label: 'SkilvoraX', months: 'Mar–Oct', accent: '#FFD83B', activeRange: [0.14, 0.27] },
    { id: 'gitinsight', code: '03', label: 'GitInsight AI', months: 'Apr–Now', accent: '#C8FF00', activeRange: [0.27, 0.43] },
    { id: 'birthday', code: '04', label: 'Out of Office', months: 'July 12', accent: '#FF551A', activeRange: [0.43, 0.50] },
    { id: 'dsa', code: '05', label: 'DSA Era', months: 'Aug', accent: '#FF551A', activeRange: [0.50, 0.60] },
    { id: 'expansion', code: '06', label: 'Expansion', months: 'Sep–Dec', accent: '#0052FF', activeRange: [0.60, 0.75] },
    { id: 'boss-fight', code: '07', label: 'Boss Fight', months: 'DB Recovery', accent: '#1CFF6A', activeRange: [0.75, 0.84] },
    { id: 'workshop', code: '08', label: 'Workshop', months: 'Extras', accent: '#F4F1EA', activeRange: [0.84, 0.89] },
    { id: 'off-the-clock', code: '09', label: 'Off Clock', months: 'Life', accent: '#D9261C', activeRange: [0.89, 0.94] },
    { id: 'finale', code: '10', label: '2027', months: 'Next', accent: '#C8FF00', activeRange: [0.94, 1] },
  ] satisfies ChapterNavItem[],

  loadingChapter: {
    chapterNumber: '01',
    act: 'Act I — The warm-up',
    period: 'January – March 2026',
    title: 'JAN – MAR: LOADING...',
    subtitle: 'Every story has a beginning. Mine started with a little uncertainty.',
    story: [
      "The year didn't start with some massive breakthrough. It was more of a slow loading screen.",
      'A little coding here. A little experimenting there. Applications going out, interviews happening, and more opportunities being pursued.',
      'I was still figuring things out, trying to find my footing and looking for places where I could grow.',
      'Somewhere in those early months, I also started designing HealthBridge — an idea for a healthcare platform that would eventually become one of my biggest engineering journeys of the year.',
      'There was no big launch yet. No major victory to announce. Just ideas, attempts, applications, learning and a lot of figuring things out.',
      'Then March came, and SkilvoraX entered the picture.',
    ],
    annotations: [
      'Trying again...',
      'Application sent!',
      'Another interview?',
      'Back to building.',
      'Something is taking shape.',
    ],
    browserTabs: ['localhost:3000', 'ideas-draft.md', 'healthbridge-notes.md', 'interview-prep'],
    applications: [
      { id: 'app-1', title: 'Frontend Application', note: 'Submitted · Waiting to hear back', stamp: 'SENT!' },
      { id: 'app-2', title: 'Engineering Role Application', note: 'Resume tweaked · Follow-up ready', stamp: 'SENT!' },
      { id: 'app-3', title: 'Internship Opportunity', note: 'Portfolio link attached', stamp: 'SENT!' },
    ],
    notifications: [
      { id: 'cal-1', label: 'Calendar', message: 'Interview conversation scheduled' },
      { id: 'cal-2', label: 'Reminder', message: 'Review notes & practice questions' },
    ],
    healthBridgeNotes: {
      eyebrow: 'Early Concept Notes · Plain Text Draft',
      title: 'HealthBridge — First Notes',
      caption: '“Something is taking shape.”',
      disclaimer: 'No early screenshots or sketches saved — just the idea written out in plain text.',
      blocks: [
        {
          code: '01',
          heading: 'The Idea',
          body: 'A full-stack healthcare platform connecting patients, receptionists, and doctors in one shared system — starting on paper before a single production route existed.',
        },
        {
          code: '02',
          heading: 'Early Scope',
          items: [
            'Appointments & doctor availability',
            'Medical records & consultations',
            'Prescriptions, lab results & vitals',
            'Hospital-specific emergency requests',
          ],
        },
        {
          code: '03',
          heading: 'Questions I Was Asking',
          items: [
            'What should each role be allowed to see?',
            'How do bookings avoid conflicts?',
            'How should patients and providers message?',
          ],
        },
      ],
    },
    unlockedNotification: 'NEW OPPORTUNITY UNLOCKED: SKILVORAX',
  },

  birthdayChapter: {
    chapterNumber: '04',
    act: 'Interlude — Mid-year pause',
    dateLabel: 'JULY 12',
    title: 'JULY 12: OUT OF OFFICE',
    offlineBanner: 'DEVELOPER OFFLINE',
    story: [
      'Plot twist: I have a life outside the code editor.',
      'July 12 was my birthday.',
      'No coding. No debugging. No pull requests. No trying to figure out why something suddenly stopped working.',
      'Just me, another year older, and a well-deserved break from the developer life.',
      'For once, the only thing I needed to deploy was a little birthday celebration.',
    ],
    stickers: [
      { label: 'NO BUGS TODAY', bg: '#1CFF6A', text: '#0D0D0D', rotation: -5 },
      { label: 'AGE +1', bg: '#0052FF', text: '#F4F1EA', rotation: 4 },
      { label: 'NEW LEVEL UNLOCKED', bg: '#C8FF00', text: '#0D0D0D', rotation: -3 },
      { label: 'OFFLINE. TOUCHING GRASS.', bg: '#F4F1EA', text: '#0D0D0D', rotation: 5 },
    ],
    cakePrompt: 'Tap or click the candle to blow it out.',
    cakeBlownMessage: 'Wish deployed. Zero bugs scheduled for today.',
  },

  timelineMonths: ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'],

  skilvorax: {
    chapterNumber: '02',
    act: 'Act I — Learning to build',
    period: 'March – October 2026',
    title: 'SkilvoraX',
    theme: 'Learning to build for real users.',
    opening:
      'Before I started worrying about architecture, distributed systems and database migrations, I was learning what it meant to build software that other people would actually use.',
    story: [
      'From March to October 2026, I worked remotely as a Frontend Intern at SkilvoraX. That stretch changed how I looked at frontend work. Writing a component that looks fine on localhost is one thing; wiring it to a live backend service, inspecting responses in Postman, and chasing down weird payload shapes is where the real habits get formed.',
      'I worked across React, TypeScript, Next.js, Tailwind CSS, REST APIs, Postman, Git, and GitHub — shipping reusable components, cleaning up interface consistency, troubleshooting data-handling issues, and learning how teams actually ship changes together.',
    ],
    tools: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'REST APIs', 'Postman', 'Git & GitHub'],
    closing:
      'SkilvoraX ran right through October — so while the rest of this year kept stacking new stories on top, this internship stayed running in the background.',
    pdfPlatform: {
      title: 'Project 01 — The PDF Platform',
      narrative:
        'One of the products I worked on was a PDF platform. It was interesting because the work went beyond displaying documents. The platform needed to help people actually do things with them.',
      features: [
        {
          id: 'edit',
          label: 'Edit',
          title: 'Document Editing',
          summary: 'Adjusting text and page layout directly inside the browser workspace.',
          mockLines: [
            'Page 1 of 4  ·  Draft Agreement',
            '[Editable Block] Updated delivery schedule section',
            '[Annotation] Highlighted clause 2 for team review',
          ],
          actionLabel: 'Apply edit preview',
          resultNote: 'Edits reflected in active document buffer.',
          zDefault: 1,
        },
        {
          id: 'merge',
          label: 'Merge',
          title: 'PDF Merging',
          summary: 'Combining multiple uploaded files into one ordered output document.',
          mockLines: [
            'File A: proposal_cover.pdf (2 pages)',
            'File B: technical_appendix.pdf (6 pages)',
            'Queue order: A -> B  ·  Ready to combine',
          ],
          actionLabel: 'Simulate merge order',
          resultNote: '2 documents queued into a single 8-page output.',
          zDefault: 2,
        },
        {
          id: 'compress',
          label: 'Compress',
          title: 'PDF Compression',
          summary: 'Offering a lighter file export flow without destroying readability.',
          mockLines: [
            'Mode: Balanced web export',
            'Target: Preserve sharp text and clean diagrams',
            'Status: Compression profile selected',
          ],
          actionLabel: 'Preview export profile',
          resultNote: 'Balanced profile keeps text legible for sharing.',
          zDefault: 3,
        },
        {
          id: 'summary',
          label: 'AI Summary',
          title: 'AI Summarisation',
          summary: 'Turning long documents into structured takeaways inside the reading flow.',
          mockLines: [
            'Key sections detected across document',
            '• Purpose and scope outlined on page 1',
            '• Action items grouped for quick scanning',
          ],
          actionLabel: 'Show summary block',
          resultNote: 'Sample summary layout (no live AI call).',
          zDefault: 4,
        },
        {
          id: 'chat',
          label: 'Doc Chat',
          title: 'Document Chat',
          summary: 'Letting users ask follow-up questions grounded in the open document.',
          mockLines: [
            'Q: "Which section covers submission deadlines?"',
            'A: Refer to Section 3, page 2 (illustrative reply).',
            'Input: Ask a question about this file...',
          ],
          actionLabel: 'Cycle sample prompt',
          resultNote: 'Demonstrates the Q&A panel alongside the PDF.',
          zDefault: 5,
        },
      ] satisfies PdfWindowFeature[],
    },
    homeSpot: {
      title: 'Project 02 — HomeSpot',
      narrative:
        'Then there was HomeSpot — a property listing platform. This one introduced a different kind of interface challenge: different users needed different ways to interact with the same system.',
      cards: [
        {
          id: 'discovery',
          label: '01 / User',
          propertyTitle: 'Sample 3-Bed Terrace',
          areaLabel: 'Lekki Phase 1',
          roleView: 'Discovery',
          frontHeadline: 'Property Discovery',
          frontSub: 'Searching, filtering, and comparing homes without clutter.',
          backTitle: 'What the visitor needs',
          backPoints: [
            'Clean listing cards that scan quickly on mobile and desktop.',
            'Clear property details and location context.',
            'Fast paths back to search results when comparing options.',
          ],
          mockupTag: 'Sample listing',
        },
        {
          id: 'owner',
          label: '02 / Owner',
          propertyTitle: 'Sample Courtyard Duplex',
          areaLabel: 'Yaba Axis',
          roleView: 'Owner',
          frontHeadline: 'Owner Workspace',
          frontSub: 'Listing houses for sale and assigning trusted agents.',
          backTitle: 'Role-based owner view',
          backPoints: [
            'Create and manage property listings owned by the account.',
            'Assign specific agents to handle enquiries and viewings.',
            'Different controls than public visitors — same underlying record.',
          ],
          mockupTag: 'Sample listing',
        },
        {
          id: 'agent',
          label: '03 / Agent',
          propertyTitle: 'Sample Waterfront Flat',
          areaLabel: 'Victoria Island',
          roleView: 'Agent',
          frontHeadline: 'Agent Console',
          frontSub: 'Interacting strictly with assigned property listings.',
          backTitle: 'Role-based agent view',
          backPoints: [
            'Focused workspace showing only properties assigned by owners.',
            'Actionable status updates without exposing owner-only controls.',
            'Taught me to think in permissions before styling buttons.',
          ],
          mockupTag: 'Sample listing',
        },
      ] satisfies HomeSpotCard[],
    },
  },

  gitinsight: {
    chapterNumber: '03',
    act: 'Act I → II — Building something that grew',
    period: 'April – Present (Ongoing)',
    title: 'GitInsight AI',
    theme: 'Building something that grew beyond its original idea.',
    opening:
      'Somewhere around April, I started building GitInsight AI. At first, I wanted a tool that could analyse a GitHub repository and help developers understand what was happening inside their codebase.',
    continuation: [
      'Then it started growing. And growing.',
      'And suddenly, I wasn’t just analysing repositories anymore. I was thinking about how developers could understand the quality of their software and improve as engineers.',
    ],
    stack: ['Next.js', 'TypeScript', 'MongoDB', 'Gemini', 'GitHub OAuth'],
    screenshots: {
      landing: '/assets/aistudio/gitinsight-ai-livid.vercel.app__307c67d9.png',
      dashboard: '/assets/aistudio/gitinsight-ai-livid.vercel.app_dashboard_e907be91.png',
      compare: '/assets/aistudio/gitinsight-ai-livid.vercel.app_chat_6a79250323ce4a129fe41ba0_repoUrl_https_3A_2F_2Fgithub.com_2FBejide-123_2FHealthBridge-Backend_35167dcc.png',
    },
    productDecision: {
      headline: 'Then testers started hitting invalid URL errors.',
      body: 'The original flow relied on entering repository URLs. That created unnecessary friction. So I changed the experience: instead of asking people to paste repository links, I introduced a GitHub repository dashboard where they could authenticate and select a repository directly.',
      before: ['Paste repository URL', 'Typo / invalid URL error', 'Friction & drop-off'],
      after: ['Connect GitHub OAuth', 'Browse your repositories', 'Select & analyse'],
    },
    analyzers: [
      {
        id: 'security',
        name: 'Security',
        shortDesc: 'Checks auth handling, exposed patterns, validation gaps, and risky code habits.',
        examines: ['Input validation boundaries', 'Auth middleware coverage', 'Hardcoded secrets or weak crypto patterns'],
        illustrativeExample: 'Illustrative check: spotting an unvalidated request body reaching a database query.',
        accentColor: '#FF551A',
      },
      {
        id: 'architecture',
        name: 'Architecture',
        shortDesc: 'Evaluates module boundaries, coupling, file sizes, and separation of concerns.',
        examines: ['Layer separation (routes / services / data)', 'Oversized multi-purpose files', 'Dependency direction & cohesion'],
        illustrativeExample: 'Illustrative check: business logic living directly inside a route handler.',
        accentColor: '#0052FF',
      },
      {
        id: 'testing',
        name: 'Testing',
        shortDesc: 'Looks for test harnesses, meaningful coverage signals, and critical-path checks.',
        examines: ['Presence of unit/integration tests', 'Edge-case assertions', 'Testability of core modules'],
        illustrativeExample: 'Illustrative check: a booking workflow shipped with zero automated assertions.',
        accentColor: '#FFD83B',
      },
      {
        id: 'completeness',
        name: 'Completeness',
        shortDesc: 'Measures documentation, core project wiring, and whether flows feel finished.',
        examines: ['README setup clarity', 'Empty stubs or unfinished routes', 'Environment example files'],
        illustrativeExample: 'Illustrative check: required env variables missing from documentation.',
        accentColor: '#1CFF6A',
      },
      {
        id: 'readiness',
        name: 'Readiness',
        shortDesc: 'Assesses operational hygiene for deploying and running the project reliably.',
        examines: ['Error handling consistency', 'Health checks & startup scripts', 'Production config separation'],
        illustrativeExample: 'Illustrative check: silent catch blocks hiding runtime failures.',
        accentColor: '#F4F1EA',
      },
      {
        id: 'maintainability',
        name: 'Maintainability',
        shortDesc: 'Examines readability, naming consistency, typing discipline, and duplication.',
        examines: ['TypeScript strictness signals', 'Repeated helper logic', 'Function clarity and structure'],
        illustrativeExample: 'Illustrative check: identical date-formatting logic copied into four files.',
        accentColor: '#C8FF00',
      },
    ] satisfies GitInsightAnalyzer[],
    prWorkflow: [
      'Pin the pull request’s base commit.',
      'Pin the pull request’s head commit.',
      'Read changed files and diffs.',
      'Run all six analyzers against the base version.',
      'Run all six analyzers against the head version.',
      'Compare the results.',
      'Identify resolved issues.',
      'Identify newly introduced issues.',
      'Identify worsened issues.',
      'Identify improved issues.',
      'Identify issues that remain unchanged.',
      'Calculate the score change.',
      'Produce a review verdict.',
      'Suggest fixes.',
    ],
    courtroomScenarios: [
      {
        id: 'needs-work',
        label: 'Mixed PR (Needs Work)',
        prTitle: 'feat: add webhook retry queue & clean up auth middleware',
        branch: 'feat/webhook-retries -> main',
        baseCommit: 'a1b2c3d',
        headCommit: 'e4f5g6h',
        verdict: 'NEEDS WORK',
        scoreBase: 61,
        scoreHead: 66,
        issues: [
          {
            id: 'i1',
            analyzer: 'Security',
            title: 'Weak token comparison in middleware',
            detail: 'Replaced loose equality with constant-time check.',
            outcome: 'RESOLVED',
            fixHint: 'No further action needed; keep test coverage.',
          },
          {
            id: 'i2',
            analyzer: 'Architecture',
            title: 'Retry handler mixed into route file',
            detail: 'New queue logic added directly to HTTP controller.',
            outcome: 'INTRODUCED',
            fixHint: 'Extract queue worker logic into a dedicated service module.',
          },
          {
            id: 'i3',
            analyzer: 'Maintainability',
            title: 'Error wrapper duplication',
            detail: 'Consolidated three repeated try/catch shapes into one helper.',
            outcome: 'IMPROVED',
            fixHint: 'Consider reusing the same helper in webhook routes.',
          },
          {
            id: 'i4',
            analyzer: 'Readiness',
            title: 'Silent failure branch on timeout',
            detail: 'Catch block now swallows retry count errors.',
            outcome: 'WORSENED',
            fixHint: 'Log structured error context and return an explicit retry status.',
          },
          {
            id: 'i5',
            analyzer: 'Testing',
            title: 'Missing integration test for edge timeout',
            detail: 'Pre-existing gap still untouched by this pull request.',
            outcome: 'STILL HERE',
            fixHint: 'Add an integration check simulating a failed delivery attempt.',
          },
        ],
        suggestedFixes: [
          'Move retry loop out of the route handler into a testable service.',
          'Surface retry failure errors instead of swallowing them in the catch block.',
          'Add a sample test covering maximum retry exhaustion.',
        ],
      },
      {
        id: 'approved',
        label: 'Clean PR (Approved)',
        prTitle: 'refactor: validate booking payload & add unit assertions',
        branch: 'fix/booking-validation -> main',
        baseCommit: '9f8e7d6',
        headCommit: '5c4b3a2',
        verdict: 'APPROVED',
        scoreBase: 64,
        scoreHead: 76,
        issues: [
          {
            id: 'a1',
            analyzer: 'Security',
            title: 'Unvalidated date range input',
            detail: 'Added explicit schema check before service execution.',
            outcome: 'RESOLVED',
            fixHint: 'Covered by boundary tests.',
          },
          {
            id: 'a2',
            analyzer: 'Testing',
            title: 'Booking validation assertions',
            detail: 'Added focused unit checks for invalid and overlapping slots.',
            outcome: 'IMPROVED',
            fixHint: 'Great baseline; expand later for concurrency cases.',
          },
          {
            id: 'a3',
            analyzer: 'Completeness',
            title: 'Missing sample env note',
            detail: 'Unrelated pre-existing doc note left unchanged.',
            outcome: 'STILL HERE',
            fixHint: 'Can be addressed in a separate documentation PR.',
          },
        ],
        suggestedFixes: [
          'Safe to merge. Follow up later with a documentation update for env examples.',
        ],
      },
      {
        id: 'blocked',
        label: 'Risky PR (Blocked)',
        prTitle: 'chore: quick bypass for local dev callback route',
        branch: 'temp/dev-bypass -> main',
        baseCommit: '77aa11b',
        headCommit: '99cc44d',
        verdict: 'BLOCKED',
        scoreBase: 68,
        scoreHead: 52,
        issues: [
          {
            id: 'b1',
            analyzer: 'Security',
            title: 'Auth guard skipped without env gate',
            detail: 'Callback endpoint accepts unsigned requests in all environments.',
            outcome: 'INTRODUCED',
            fixHint: 'Restore mandatory verification or guard strictly behind local dev config.',
          },
          {
            id: 'b2',
            analyzer: 'Readiness',
            title: 'Hardcoded fallback secret reference',
            detail: 'Fallback literal introduced when env variable is absent.',
            outcome: 'INTRODUCED',
            fixHint: 'Fail fast on startup if required configuration is missing.',
          },
          {
            id: 'b3',
            analyzer: 'Architecture',
            title: 'Mixed debug logging inside controller',
            detail: 'Increased noise around session creation.',
            outcome: 'WORSENED',
            fixHint: 'Remove temporary console output before merging.',
          },
        ],
        suggestedFixes: [
          'Do not merge: restore auth verification on the callback route.',
          'Remove hardcoded fallback literal and validate env variables at boot.',
          'Strip temporary debug logs.',
        ],
      },
    ] satisfies CourtroomScenario[],
  },

  dsa: {
    chapterNumber: '05',
    act: 'Act II — Learning to think',
    period: 'August 2026',
    title: 'The DSA Era',
    theme: 'Learning to think differently.',
    language: 'Python',
    opening:
      'August was when I started taking Data Structures and Algorithms seriously. I had built interfaces. I had worked with APIs. I had built applications. But solving algorithmic problems required a different kind of thinking.',
    progression: [
      { name: 'Arrays & hashing', note: 'Warming up with fundamentals', status: 'Explored' },
      { name: 'Two pointers', note: 'Tracking boundaries carefully', status: 'Practiced' },
      { name: 'Hash maps', note: 'Trading memory for clarity', status: 'Practiced' },
      { name: 'Sliding window', note: 'Expand, shrink, if vs while', status: 'Humbled by' },
      { name: 'Prefix sums', note: 'Precomputing running totals', status: 'Explored' },
      { name: "Kadane's algorithm", note: 'Local vs global best', status: 'Explored' },
      { name: 'Strings', note: 'Character frequencies & windows', status: 'Practiced' },
      { name: 'Medium problems', note: 'Where habits actually get tested', status: 'Practiced' },
    ] satisfies DsaTopic[],
    challengeHeadline: 'Sliding window humbled me.',
    challengeBody:
      'I understood the general idea, but knowing when to expand the window, when to shrink it, and whether to use if or while was another story.',
    problems: ['LeetCode 1456', 'LeetCode 209', 'LeetCode 3', 'LeetCode 424'],
    enemy: 'Turning an approach into code.',
    milestone: 'I started asking for hints instead of complete solutions.',
    conclusion: 'I started learning how to think through problems instead of just looking for answers.',
    windowArray: [2, 3, 1, 2, 4, 3, 1, 5],
    windowTarget: 7,
  },

  expansion: {
    chapterNumber: '06',
    act: 'Act II → III — More moving parts',
    period: 'September – December 2026',
    title: 'The Expansion',
    theme: 'More ambitious systems. More unexpected experiments.',
    opening:
      'By the second half of the year, I was building things that demanded more than just getting the interface right. Real-time interactions. Database relationships. Authentication. Multiple user roles. Applications with moving parts. And somewhere in between, I also tried making music.',
    noLies: {
      title: 'No Lies!',
      narrative:
        'Then came No Lies! I wanted to build something fun — something friends could play together even when they weren’t in the same place. It became a multiplayer anonymous-voting party game.',
      stack: ['React', 'Express', 'Socket.IO', 'PostgreSQL', 'Prisma'],
      highlights: [
        'Multiplayer rooms',
        'Anonymous participation',
        'Real-time interactions & voting',
        'Twelve game modes',
        'Deployed application & playtested with real players',
      ],
      question:
        'Who is most likely to disappear from the group chat and return three weeks later?',
      players: [
        { id: 'tunde', name: 'Tunde', initials: 'TD', color: '#FFD83B', demoVotes: 4, alibi: '"My notifications were off... for 21 days."' },
        { id: 'amaka', name: 'Amaka', initials: 'AM', color: '#C8FF00', demoVotes: 2, alibi: '"I definitely saw the message in my head."' },
        { id: 'chidi', name: 'Chidi', initials: 'CH', color: '#FF551A', demoVotes: 1, alibi: '"I only reply with stickers now."' },
        { id: 'sade', name: 'Sade', initials: 'SD', color: '#F4F1EA', demoVotes: 3, alibi: '"Wait, there was a new group chat?"' },
      ] satisfies NoLiesPlayer[],
    },
    healthBridge: {
      title: 'HealthBridge',
      narrative:
        'HealthBridge started becoming a much bigger engineering challenge. The idea was a full-stack healthcare platform, but the complexity was in everything that had to work together.',
      frontend: ['Next.js'],
      backend: ['Express', 'TypeScript', 'Prisma', 'PostgreSQL', 'REST APIs', 'Socket.IO'],
      models: [
        'Patients',
        'Appointments',
        'Medical records',
        'Consultations',
        'Prescriptions',
        'Lab results',
        'Vitals',
        'Emergency requests',
      ],
      authItems: [
        'JWT authentication',
        'Role-based access',
        'Token refresh',
        'Logout',
        'Cookie sessions',
        'Email password reset',
      ],
      appointmentItems: [
        'Doctor discovery',
        'Availability checks',
        'Booking',
        'Cancellation',
        'Patient notifications',
      ],
      realtimeItems: [
        'Patient-provider messaging',
        'Message delivery receipts',
        'Read receipts',
        'Hospital-specific emergency alerts',
      ],
      milestone:
        'Presented HealthBridge at the UNILAG Tech Skills Marketplace Internship interview stage.',
      landingScreenshot: '/assets/aistudio/healthbridge-seven.vercel.app___1__0592ed9b.png',
      roles: [
        {
          id: 'patient',
          roleLabel: 'Patient',
          heading: 'Patient Portal (Demo View)',
          subtitle: 'Book consultations, inspect lab results, follow prescriptions, and trigger emergency requests.',
          primaryWorkflow: 'Doctor discovery → availability check → booking → notifications',
          highlights: [
            { label: 'Upcoming Consultation', detail: 'Cardiology · Illustrative Slot 2:30 PM', status: 'Confirmed' },
            { label: 'Lab Results', detail: 'Sample report ready for viewing', status: 'Ready' },
            { label: 'Emergency Alert', detail: 'Hospital-specific dispatch request', status: 'Available' },
          ],
          realtimeNote: 'Live messaging with delivery and read receipts.',
          screenshot: '/assets/aistudio/healthbridge-seven.vercel.app_patient-dashboard_722b11f4.png',
          screenshotCaption: 'Screenshot of the HealthBridge Patient Portal interface.',
        },
        {
          id: 'receptionist',
          roleLabel: 'Receptionist',
          heading: 'Hospital / Receptionist View (Demo View)',
          subtitle: 'Manage incoming queues, check-in workflows, scheduling coordination, and active hospital alerts.',
          primaryWorkflow: 'Check-in patient → assign queue → coordinate alerts',
          highlights: [
            { label: 'Queue Desk', detail: 'Sample patient check-ins ordered by wait', status: 'Active' },
            { label: 'Appointments', detail: 'Confirm bookings and handle cancellations', status: 'Open' },
            { label: 'Hospital Alerts', detail: 'Socket.IO emergency room notifications', status: 'Listening' },
          ],
          realtimeNote: 'Hospital-scoped alert channel keeps staff synchronized.',
          screenshot: '/assets/aistudio/healthbridge-seven.vercel.app_hospital-dashboard_c8e7b393.png',
          screenshotCaption: 'Screenshot of the HealthBridge Hospital / Receptionist interface.',
        },
        {
          id: 'doctor',
          roleLabel: 'Doctor',
          heading: 'Doctor Consultation View (Demo View)',
          subtitle: 'Review patient medical records, record vitals, log consultations, and issue prescriptions.',
          primaryWorkflow: 'Open record → review vitals → consultation notes → prescription',
          highlights: [
            { label: 'Consultation Queue', detail: 'Illustrative daily follow-ups and new visits', status: 'In session' },
            { label: 'Medical Records', detail: 'Structured history, vitals, and lab results', status: 'Linked' },
            { label: 'Prescriptions', detail: 'Role-protected creation attached to consultation', status: 'RBAC gated' },
          ],
          realtimeNote: 'Direct patient-provider thread with read receipts.',
        },
      ] satisfies HealthBridgeRoleView[],
    },
    musicSideQuest: {
      headline: '147 SAMPLES. ZERO FULL BEATS.',
      intro: 'Not everything I tried to build this year involved software. I decided to experiment with Afrobeats and Amapiano production using Waveform Free and Vital.',
      punchline:
        'I downloaded 147 samples expecting complete beats I could manipulate. Instead, I got individual instrument sounds.',
      verdictLine: 'You wanted full beats. You downloaded the ingredients.',
      folders: [
        { id: 'kick', label: 'Kick', folderCount: '24 files', note: 'Single thumps. Just boom.', reaction: 'Great! Now only 40 other layers to arrange.' },
        { id: 'perc', label: 'Percussion', folderCount: '38 files', note: 'Shakers, rims, and one lonely log drum hit.', reaction: 'Still not a song. Very rhythmic though.' },
        { id: 'keys', label: 'Keys', folderCount: '29 files', note: 'Four-bar chords waiting for a melody.', reaction: 'Sounds promising for 1.8 seconds.' },
        { id: 'synth', label: 'Synth', folderCount: '31 files', note: 'One-shots loaded into Vital.', reaction: 'You wanted full beats. You downloaded the ingredients.' },
        { id: 'guitar', label: 'Guitar', folderCount: '24 files', note: 'Isolated Afrobeats plucks.', reaction: 'Clean tone. Zero chorus.' },
        { id: 'secret', label: 'final_beat_v9.wav', folderCount: '1 file', note: 'Wait — a complete track?', reaction: 'Nice try. It is a 0.4-second cowbell.', isSecret: true },
      ] satisfies SampleIngredient[],
    },
    bigShift: {
      intro: 'Somewhere along the way, my interests started changing. I still enjoyed frontend development. But I was becoming increasingly curious about what happened underneath the interface.',
      questions: [
        'How do services communicate?',
        'How does a database maintain consistency?',
        'What happens when systems fail?',
        'How do financial applications move money safely?',
      ],
      closing: 'I started wanting to understand the whole system, not just the part users could see.',
      steps: [
        'I build websites',
        'I build applications',
        'I want to understand systems',
        'Backend. Distributed systems. Fintech.',
      ],
    },
  },

  bossFight: {
    chapterNumber: '07',
    act: 'Act III — The turning point',
    period: 'Production Incident',
    title: 'The Boss Fight',
    subtitle: 'HealthBridge: Database Recovery',
    opening:
      'Every developer has a moment when the problem stops being about writing more code. For me, that moment was HealthBridge’s database migration history.',
    situation: [
      'My local Prisma migration history had drifted from the migration history in production.',
      'Production used Neon PostgreSQL and contained real data. A database reset was not an option.',
      'I needed to recover the migration history without destroying existing data.',
    ],
    stages: [
      {
        id: 's1',
        code: '01',
        title: 'INVESTIGATION',
        explanation: 'Inspected local and production Prisma migration histories to pinpoint exact drift.',
        lines: [
          '[illustrative log] Comparing local migration directory vs Neon PostgreSQL history',
          '[warn] Drift detected — reset disabled because real production data exists',
        ],
        status: 'DRIFT MAPPED',
        tone: 'warn',
      },
      {
        id: 's2',
        code: '02',
        title: 'CHECKSUM COMPARISON',
        explanation: 'Compared migration checksums to confirm what had actually been applied versus modified.',
        lines: [
          '[illustrative log] Auditing migration checksum alignment',
          '[info] Five legacy migration records identified for archival',
        ],
        status: 'CHECKSUMS COMPARED',
        tone: 'warn',
      },
      {
        id: 's3',
        code: '03',
        title: 'BACKUP VERIFIED',
        explanation: 'Backed up production before touching a single migration record.',
        lines: [
          '[illustrative log] Creating safety backup of production database',
          '[ok] Backup verified before recovery changes begin',
        ],
        status: 'BACKUP SECURED',
        tone: 'ok',
      },
      {
        id: 's4',
        code: '04',
        title: 'LEGACY HISTORY ARCHIVED',
        explanation: 'Archived five legacy migration records cleanly rather than deleting history blindly.',
        lines: [
          '[illustrative log] Moving five legacy migration entries to archive',
          '[ok] Production table rows untouched',
        ],
        status: '5 RECORDS ARCHIVED',
        tone: 'ok',
      },
      {
        id: 's5',
        code: '05',
        title: 'BASELINE CREATED',
        explanation: 'Established a clean baseline aligned with the real production schema.',
        lines: [
          '[illustrative log] Generating clean baseline state matching live tables',
          '[ok] Baseline synchronized without destructive reset',
        ],
        status: 'BASELINE READY',
        tone: 'ok',
      },
      {
        id: 's6',
        code: '06',
        title: 'MIGRATION CHAIN REBUILT',
        explanation: 'Rebuilt the chain, then applied the profile migration and appointment/consultation foundation migrations.',
        lines: [
          '[illustrative log] Rebuilding forward migration chain',
          '[illustrative log] Applying profile migration',
          '[illustrative log] Applying appointment and consultation foundation migrations',
        ],
        status: 'CHAIN REBUILT',
        tone: 'ok',
      },
      {
        id: 's7',
        code: '07',
        title: 'SCHEMA VERIFIED',
        explanation: 'Verified the schema matches expectations with existing production data intact.',
        lines: [
          '[illustrative log] Validating tables, relations, and migration state',
          '[ok] Schema alignment verified · No data lost',
        ],
        status: 'SCHEMA VERIFIED',
        tone: 'ok',
      },
      {
        id: 's8',
        code: '08',
        title: 'TESTS PASSED',
        explanation: 'Ran the appointment foundation test suite to confirm application behaviour end-to-end.',
        lines: [
          '[illustrative log] Running appointment foundation tests',
          '[done] 15/15 TESTS PASSED',
          '[done] PRODUCTION DATA PRESERVED',
          '[done] RECOVERY COMPLETE',
        ],
        status: '15/15 PASSED',
        tone: 'done',
      },
    ] satisfies RecoveryStage[],
    outcome: ['15/15 TESTS PASSED', 'PRODUCTION DATA PRESERVED', 'RECOVERY COMPLETE'],
    conclusion: [
      'Backend engineering isn’t just writing APIs.',
      'Sometimes it’s understanding what already exists, protecting what matters, and fixing the system without breaking everything else.',
    ],
  },

  workshop: {
    chapterNumber: '08',
    title: 'Also in the Workshop',
    subtitle: 'Experiments, side builds, scoped ideas, and concepts. Honest statuses only.',
    items: [
      {
        id: 'w1',
        title: 'React / Supabase Blog',
        description: 'A blog built using React and Supabase.',
        status: 'BUILT',
        group: 'Built or explored',
        stackNote: 'React · Supabase',
      },
      {
        id: 'w2',
        title: 'Redux Toolkit / Supabase Support Ticketing System',
        description: 'A support ticketing application built using Redux Toolkit and Supabase.',
        status: 'EXPLORED',
        group: 'Built or explored',
        stackNote: 'Redux Toolkit · Supabase',
      },
      {
        id: 'w3',
        title: 'PowerWatch',
        description: 'A crowdsourced power outage tracking PWA.',
        status: 'IN PROGRESS',
        group: 'In progress',
        stackNote: 'PWA · Real-world problem',
      },
      {
        id: 'w4',
        title: 'Operon',
        description: 'An AI personal operations system.',
        status: 'IN PROGRESS',
        group: 'In progress',
        stackNote: 'In active exploration',
      },
      {
        id: 'w5',
        title: 'School Results Portal',
        description: 'A school results management portal.',
        status: 'IN PROGRESS',
        group: 'In progress',
        stackNote: 'Academic workflow system',
      },
      {
        id: 'w6',
        title: 'AI Interview Prep Platform',
        description: 'An interview preparation platform that has been scoped.',
        status: 'SCOPED',
        group: 'Scoped or conceptual',
        stackNote: 'Planning stage',
      },
      {
        id: 'w7',
        title: 'DevLog',
        description: 'A developer logging concept.',
        status: 'CONCEPT',
        group: 'Scoped or conceptual',
        stackNote: 'Early idea',
      },
      {
        id: 'w8',
        title: '3D Avatar Wardrobe App',
        description: 'A concept for customising 3D avatars with clothing.',
        status: 'CONCEPT',
        group: 'Scoped or conceptual',
        stackNote: 'Visual experiment idea',
      },
      {
        id: 'w9',
        title: 'Animated Portfolio',
        description: 'A portfolio experience with motion and interactive design.',
        status: 'CONCEPT',
        group: 'Scoped or conceptual',
        stackNote: 'Creative frontend idea',
      },
    ] satisfies WorkshopItem[],
  },

  offTheClock: {
    chapterNumber: '09',
    title: 'Off the Clock',
    subtitle: 'Stepping away from the terminal. The things that kept me human in 2026.',
    football: {
      team: 'Arsenal',
      headline: 'ARSENAL WON THE LEAGUE',
      seasonTag: 'CHAMPIONS · 2025/26',
      celebrationImage: '/assets/aistudio/image_d68956c5.png',
      celebrationAlt: 'Arsenal players celebrating lifting the Premier League trophy together',
      note: 'Favourite football moment of the year: watching Arsenal lift the league trophy.',
      players: [
        { name: 'Martin Ødegaard', title: 'Captain Fantastic', easterEgg: 'Secret note: still the cleanest left foot in North London.' },
        { name: 'Leandro Trossard', title: 'Mr Clutch', easterEgg: '' },
        { name: 'Lionel Messi', title: 'The GOAT', easterEgg: '' },
      ],
    },
    anime: [
      { title: "Kuroko's Basketball", rating: '10/10', note: 'Peak pacing and team chemistry.' },
      { title: 'Classroom of the Elite', rating: '10/10', note: 'Pure mind-games energy.' },
      { title: 'Bleach', rating: '9/10', note: 'Style, atmosphere, and iconic arcs.' },
      { title: 'Death Note', rating: '8/10', note: 'Still sharp on every rewatch.' },
    ] satisfies AnimeRating[],
    music: [
      { name: 'Twenty One Pilots', note: 'Heavy rotation while building and debugging.' },
      { name: 'Tems', note: 'Instant calm after a long session.' },
    ],
  },

  finale: {
    chapterNumber: '10',
    title: '2027 Is Loading',
    opening:
      '2026 was a year of trying things, building things, breaking things and discovering what I actually wanted to get better at. But I don’t want the next year to be just another collection of experiments. I want depth.',
    destination: 'Backend and Distributed Systems Engineer — Fintech',
    destinationDisclaimer: 'The direction I am working towards — not a title I claim today.',
    eventsConfession: {
      label: 'Honest Confession',
      headline: '0 Events. 0 Hackathons. 😅',
      body: 'Also, full transparency: I attended 0 tech events and 0 hackathons this year. Hoping to do better next year—step away from the screen more often and attend more social events in 2027.',
    },
    levels: [
      {
        id: 'l1',
        code: 'LEVEL 01',
        title: 'Backend Foundations',
        timeframe: 'Goal — Start First',
        sequenceNote: 'Java and Spring Boot come first. Go comes afterwards.',
        objectives: [
          'Build strong fundamentals in Java and Spring Boot first.',
          'Transition to Go afterwards once core backend patterns feel natural.',
        ],
        technologies: ['Java', 'Spring Boot', 'Go (afterwards)'],
        plannedProjects: ['Core REST services and clean layered backend apps in Java/Spring Boot'],
        whyItMatters: 'Strong language and framework depth turns APIs from quick scripts into dependable systems.',
      },
      {
        id: 'l2',
        code: 'LEVEL 02',
        title: 'Systems and Infrastructure',
        timeframe: 'Goal — Deepen Stack',
        objectives: [
          'Understand databases, caching, event streaming, and deployment pipelines beyond happy paths.',
          'Learn how systems are observed, scaled, and kept reliable under failure.',
        ],
        technologies: ['PostgreSQL (in depth)', 'Redis', 'Kafka', 'Docker', 'AWS', 'Kubernetes', 'Terraform', 'Observability'],
        plannedProjects: ['Containerised services with telemetry, caching, and message queues'],
        whyItMatters: 'After HealthBridge’s database recovery, knowing what runs beneath the app became non-negotiable.',
      },
      {
        id: 'l3',
        code: 'LEVEL 03',
        title: 'Engineering Depth',
        timeframe: 'Goal — Ongoing Habit',
        objectives: [
          'Keep up consistent DSA and LeetCode practice.',
          'Study system design and distributed systems fundamentals.',
        ],
        technologies: ['DSA / LeetCode', 'System Design', 'Distributed Systems'],
        plannedProjects: ['Architecture breakdowns and consistent problem-solving logs'],
        whyItMatters: 'Thinking clearly about trade-offs matters as much as shipping code quickly.',
      },
      {
        id: 'l4',
        code: 'LEVEL 04',
        title: 'Fintech',
        timeframe: 'Planned Learning Projects',
        objectives: [
          'Learn how financial systems model money safely and maintain consistency.',
          'Explore payment integrations, ledgers, and wallet architecture in sandbox environments.',
        ],
        technologies: ['Paystack Sandbox', 'Flutterwave Sandbox', 'Double-entry Ledger', 'Solana Payments'],
        plannedProjects: [
          'MiniBank — a double-entry ledger project',
          'A mobile wallet',
          'Paystack & Flutterwave sandbox integrations',
          'Distributed financial infrastructure experiments',
          'A Solana payments application',
        ],
        whyItMatters: 'Fintech combines everything that fascinates me: correctness, consistency, security, and real-world impact.',
      },
      {
        id: 'l5',
        code: 'LEVEL 05',
        title: 'Professional Milestone',
        timeframe: 'March 2027 (Planned)',
        objectives: [
          'Begin SIWES placement starting March 2027.',
          'Apply growing backend and systems fundamentals on production engineering teams.',
        ],
        technologies: ['Team Engineering', 'Production Systems', 'Mentorship'],
        plannedProjects: ['SIWES Industrial Placement'],
        whyItMatters: 'Real systems, real reviews, and real engineering accountability.',
      },
    ] satisfies RoadmapLevel[],
    finalLines: ['2026 was for experimenting.', '2027 is for depth.'],
    thanks: 'Thanks for spending a little time inside my year.',
    shareCard: {
      title: 'THE 2026 ARCHIVE',
      author: 'FIYIN',
      points: [
        'Built products.',
        'Explored new technologies.',
        'Started taking DSA seriously.',
        'Faced a real database recovery challenge.',
        'Discovered a deeper interest in backend engineering.',
        'Looking towards distributed systems and fintech.',
      ],
      footer: '2026: EXPERIMENTING → 2027: DEPTH',
    },
  },
};
