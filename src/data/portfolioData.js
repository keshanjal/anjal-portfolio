export const portfolioData = {
  profile: {
    name: 'Anjal Kesarwani',
    initials: 'AK',
    role: 'QA Engineer • SDET • API, Dataflow & Performance Testing',
    subheadline:
      'QA Engineer / SDET with 1.5 years of experience testing frontend and backend systems, RESTful APIs, dataflow and report consistency, MongoDB persistence, and JMeter load/stress performance—paired with PostgreSQL-backed full-stack & AI projects and 790+ solved C++ DSA problems.',
    aboutHook:
      'Bringing 1.5 years of QA Engineer / SDET experience across frontend/backend testing, RESTful API automation, MongoDB validation, and JMeter load testing—plus independently built PostgreSQL, RAG, and visual QA systems backed by 790+ C++ DSA problems. Open to QA Engineer, SDET, and AI Testing roles (remote or relocating to Bengaluru).',
    location: 'Prayagraj, Uttar Pradesh, India',
    availability:
      'Open to QA Engineer, SDET & AI Testing Roles • Immediate Joiner (Remote / Relocation)',
    footerEyebrow:
      'OPEN TO QA ENGINEER, SDET & AI TESTING ROLES • IMMEDIATE JOINER',
    email: 'anjalkesarwaniinfo@gmail.com',
    phone: '+91-7860090051',
    resumePath: '/Anjal_Resume.pdf',
    socials: {
      linkedin: 'https://www.linkedin.com/in/anjal-kesarwani-685508221/',
      github: 'https://github.com/keshanjal',
      codolio: 'https://codolio.com/profile/anjal2003',
    },
  },

  metrics: [
    {
      label: 'QA / SDET Experience',
      value: '1.5 Years',
      detail: 'API, Backend, Dataflow & Mobile, Web QA',
    },
    {
      label: 'Shipped AI & Dev Apps',
      value: '2 Live',
      detail: 'TokenTrim & Article AI • 4 GitHub Repos',
    },
    {
      label: 'DSA Problems Solved',
      value: '790+',
      detail: 'C++ across 4 coding platforms',
    },
    {
      label: 'CodeChef Global Peak',
      value: 'Rank 58',
      detail: 'Peak Rating 1556 (Ranks 58, 71, 140)',
    },
  ],

  pillars: [
    {
      id: '01',
      title: 'RESTful API & Performance Testing',
      description:
        'Creating and maintaining automated API test scripts (Python, Postman JS, Newman CLI) to validate request/response cycles, auth, JSON Schemas, and edge cases—plus Apache JMeter load, stress, and scalability tests (100+ concurrent requests).',
      tags: ['RESTful APIs', 'Postman JS', 'Newman CLI', 'JMeter'],
    },
    {
      id: '02',
      title: 'Database & Report Consistency',
      description:
        'Validating end-to-end dataflow, accuracy, and integrity across API-to-MongoDB (NoSQL) persistence in production QA and relational PostgreSQL/SQL schemas in independently built apps, including export and report consistency checks.',
      tags: ['MongoDB', 'PostgreSQL / SQL', 'Dataflow', 'Report Consistency'],
    },
    {
      id: '03',
      title: 'Frontend, Backend & Release QA',
      description:
        'Designing test plans and executing manual, functional, UI, smoke, and regression suites across Web, Android, iOS, and CMS builds against design specifications—isolating issues with Logcat, ADB, Charles Proxy, and BrowserStack.',
      tags: ['Test Plans', 'Frontend & Backend', 'Jira / OpenProject', 'Regression'],
    },
    {
      id: '04',
      title: 'AI Systems, CI/CD & Problem Solving',
      description:
        'Building and testing PostgreSQL-backed RAG, visual QA, and LLM apps with Vitest/Pytest in GitHub Actions CI/CD pipelines—backed by 790+ solved C++ DSA problems and AI-assisted testing (ChatGPT, Gemini).',
      tags: ['CI/CD (GitHub Actions)', 'RAG & LLMs', 'Vitest / Pytest', '790+ DSA'],
    },
  ],

  experience: [
    {
      company: 'Speed Radio',
      role: 'SDET',
      period: 'Jul 2025 – Nov 2026 • Concluded (Company Shutdown)',
      location: 'Remote / India',
      type: 'Full-Time',
      domainContext:
        'Audio-first social and streaming platform supporting creator audio uploads, discovery feeds, playback states, CMS workflows, and user engagement.',
      highlights: [
        'Designed and executed test plans and test cases across the STLC for frontend and backend components (Web, Android, iOS, and CMS) against design specifications and functional requirements—covering manual, functional, UI, smoke, regression, boundary, and negative testing.',
        'Created, maintained, and enhanced automated RESTful API test scripts with CLI/HTML reports (Python, Postman JS, Newman CLI) validating request/response cycles, Google OAuth 2.0/token lifecycles, contracts, JSON Schemas, and edge cases.',
        'Validated dataflow, accuracy, and database integrity across API-to-MongoDB (NoSQL) persistence, nested document schemas, state transitions, and GA4/Firebase Analytics payloads.',
        'Executed Apache JMeter load, stress, and scalability tests (100+ concurrent requests); maintained basic Appium, UIAutomator2, and WebdriverIO smoke scripts and isolated failures via ADB, Logcat, Charles Proxy, and BrowserStack (incl. Monkey testing).',
        'Applied AI-assisted testing (ChatGPT, Gemini) to expand edge-case scenarios and test data, driving broader testing coverage and defect tracking in Jira and OpenProject.',
      ],
      tags: [
        'Test Plans',
        'RESTful APIs',
        'Postman JS',
        'Newman CLI',
        'MongoDB',
        'JMeter',
        'Appium',
        'WebdriverIO',
        'Logcat / ADB',
        'Charles Proxy',
        'Jira',
      ],
    },
    {
      company: 'Lumakol',
      role: 'SDET',
      period: 'Sep 2026 – Dec 2026',
      location: 'Remote / India',
      type: 'Part-Time',
      domainContext:
        'SaaS calling CRM platform with Web and Android dialer, lead queues, WhatsApp messaging, automation flows, data exports, and billing caps.',
      highlights: [
        'Tested frontend and backend Web/Android CRM workflows (dialer, leads, chat, automation, WhatsApp, and billing caps) using curl and Postman against functional requirements.',
        'Verified export and report consistency alongside MongoDB backend validation to confirm generated outputs reflected accurate, up-to-date underlying records.',
        'Identified, documented, and tracked defects (HTTP 500s, missing recordings, sync/push issues) in bug tracking tools (Jira, OpenProject), collaborating with developers for prompt resolution, retesting, and sign-off.',
      ],
      tags: [
        'Frontend & Backend',
        'CRM Testing',
        'MongoDB',
        'Report Consistency',
        'curl & Postman',
        'Jira',
        'OpenProject',
        'Bug Triage',
      ],
    },
  ],

  projects: [
    {
      title: 'API & MongoDB Data Consistency Suite',
      badge: 'SDET Case Study • Dataflow • MongoDB',
      description:
        'End-to-end RESTful API contract and database persistence validation suite built at Speed Radio to verify dataflow across systems and catch state drift between API responses, MongoDB collections, and client UI.',
      githubUrl: '',
      liveUrl: '',
      caseStudyLabel: 'Production Case Study',
      primaryTabLabel: 'Validation Flow',
      secondaryTabLabel: 'Edge Cases',
      techStack: [
        'Python',
        'Postman JS',
        'Newman CLI',
        'RESTful APIs',
        'MongoDB (NoSQL)',
        'JSON Schema',
        'Apache JMeter',
        'ADB / Logcat',
      ],
      qaNotes: [
        'Chained Postman pre-request/test scripts and Python/Newman CLI runs to automate auth token injection, request/response cycle validation, and HTTP status/JSON Schema checks.',
        'Cross-verified API mutations directly against MongoDB documents across audio uploads, playlist updates, likes, and follower state transitions.',
        'Correlated Android client GA4/Firebase analytics events in Logcat and Charles Proxy with backend logs to catch silent drop-offs before release sign-offs.',
      ],
      highlights: [
        'Validated duplicate and rapid-fire write requests (double-taps, retry storms) and 100+ concurrent JMeter requests to catch orphaned MongoDB records or skewed engagement counters.',
        'Executed negative and boundary payload testing—missing auth headers, invalid ObjectIDs, oversized metadata, HTTP 422s, and expired session tokens.',
        'Caught UI-to-database state mismatches where Android/Web clients displayed optimistic updates despite backend validation failures.',
      ],
      architectureFlow: [
        {
          step: '01 • Auth & Request Chaining',
          component: 'Postman Runner + JS Pre-Request / Newman CLI',
          detail:
            'Authenticates test sessions, populates dynamic request variables, and executes sequential workflow endpoints with CLI/HTML reports.',
        },
        {
          step: '02 • Contract & Schema Assertion',
          component: 'Postman / Python Test Scripts (Status, Headers & JSON)',
          detail:
            'Asserts HTTP status codes, response latency bounds, required fields, and strict JSON Schema data types across request/response cycles.',
        },
        {
          step: '03 • MongoDB Persistence Audit',
          component: 'MongoDB Document & State Verification',
          detail:
            'Queries target collections post-request to confirm nested fields, timestamps, relational IDs, and state flags updated consistently.',
        },
        {
          step: '04 • Client & Load Reconciliation',
          component: 'Android / Web UI + Logcat + Charles Proxy + JMeter',
          detail:
            'Confirms client UI rendering and analytics payloads match persisted database state under smoke, regression, and 100+ concurrent-request load runs.',
        },
      ],
    },
    {
      title: 'TokenTrim (LLM Cost Optimizer)',
      badge: 'PostgreSQL • Report Consistency • CI/CD',
      description:
        'No-login LLM cost optimizer covering 18 models across 6 providers via a deterministic 5-lever engine, backed by PostgreSQL (Supabase), Redis rate limiting, Vitest CI tests, and PII-stripped shareable reports.',
      githubUrl: 'https://github.com/keshanjal/tokentrim',
      liveUrl: 'https://tokentrim-eight.vercel.app/',
      caseStudyLabel: 'Full-Stack & Data Integrity',
      primaryTabLabel: 'Testing & Edge Cases',
      secondaryTabLabel: 'Architecture',
      techStack: [
        'Next.js 16',
        'TypeScript',
        'Tailwind CSS v4',
        'PostgreSQL (Supabase)',
        'Upstash Redis',
        'Resend',
        'Zod',
        'Recharts',
        'Vitest',
        'GitHub Actions',
      ],
      qaNotes: [
        'Verified the deterministic 5-lever optimization engine (downgrade, caching, batching, routing, committed capacity) with 10 passing automated CI/CD unit tests in Vitest.',
        'Tested strict Zod input validation, malformed CSV imports, and rate/spend caps (10 req/hr, $5/day) to keep APIs reliable under abuse or load spikes.',
        'Validated shareable report consistency (/r/[slug]) and emailed exports against persisted PostgreSQL (Supabase) records, checking PII stripping across generated outputs.',
      ],
      highlights: [
        'Built natural-language workload intake with Groq-to-Gemini failover, Redis caching/rate limits, and deterministic cost calculations across 18 models and 6 providers.',
        'Added CSV import, Recharts savings breakdowns, dynamic OG cards, and emailed PII-stripped shareable reports backed by PostgreSQL (Supabase).',
      ],
      architectureFlow: [
        {
          step: '01 • Intake & Validation',
          component: 'Next.js 16 UI + Zod Schemas + CSV Importer',
          detail:
            'Validates structured workload inputs and CSV uploads before routing requests through Upstash Redis rate limits (10 req/hr).',
        },
        {
          step: '02 • Failover & Spend Guards',
          component: 'Groq API → Gemini Failover ($5/day Cap)',
          detail:
            'Parses natural-language workload specs with automatic provider failover and enforced daily spend caps.',
        },
        {
          step: '03 • Optimization & Persistence',
          component: '5-Lever Cost Engine + PostgreSQL (Supabase)',
          detail:
            'Computes model savings across 18 models/6 providers and persists validated calculation records in Supabase PostgreSQL.',
        },
        {
          step: '04 • Reports & CI Verification',
          component: 'Shareable /r/[slug] + Resend + Vitest CI',
          detail:
            'Serves PII-stripped shareable/emailed reports and charts verified by 10 automated Vitest checks in GitHub Actions.',
        },
      ],
    },
    {
      title: 'Article AI Intelligence',
      badge: 'PostgreSQL • Alembic • Data Pipeline',
      description:
        'Multilingual (21 languages) AI research web app and Chrome extension ingesting articles, PDFs, YouTube transcripts, and podcasts (Whisper) with strict JSON Schema pipelines, [P#] citations, and PostgreSQL persistence.',
      githubUrl: 'https://github.com/keshanjal/Article-Intelligence',
      liveUrl: 'https://article-intelligence.vercel.app/',
      caseStudyLabel: 'Pipeline & Schema QA',
      primaryTabLabel: 'Testing & Edge Cases',
      secondaryTabLabel: 'Architecture',
      techStack: [
        'Python',
        'FastAPI',
        'React',
        'PostgreSQL',
        'Alembic',
        'Pydantic',
        'Groq API',
        'Jina AI',
        'Chrome Extension',
        'Vercel / Render',
      ],
      qaNotes: [
        'Tested Chrome extension DOM extraction resilience across dynamic layouts, paywalls, bot-protected pages, malformed URLs, and multi-source ingestion (PDFs, transcripts, audio).',
        'Validated strict Pydantic/JSON Schema pipelines, [P#] paragraph-level citation grounding, and versioned Alembic migrations in PostgreSQL for relational data integrity.',
        'Verified Groq inference failover/error handling for rate limits, timeouts, and multilingual output consistency across 21 languages.',
      ],
      highlights: [
        'Built multi-source ingestion (articles via Jina AI, PDFs, YouTube transcripts, and Whisper podcast transcription) serving 6 adaptive analysis lenses, live Q&A, and cross-document synthesis.',
        'Implemented SHA-256 caching, strict JSON Schema outputs with [P#] citation grounding, and PostgreSQL/Alembic persistence deployed across Vercel and Render.',
      ],
      architectureFlow: [
        {
          step: '01 • Multi-Source Ingestion',
          component: 'Chrome Extension / React App + FastAPI',
          detail:
            'Captures article URLs, PDFs, YouTube transcripts, or audio files while validating formats and rejecting malformed inputs.',
        },
        {
          step: '02 • Parsing & Hashing',
          component: 'Jina AI Reader + Whisper + SHA-256 Cache',
          detail:
            'Extracts clean paragraph-indexed markdown/transcripts and checks SHA-256 hashes to reuse cached results without duplicate inference.',
        },
        {
          step: '03 • Strict Schema Extraction',
          component: 'Groq API + Pydantic JSON Schema Validation',
          detail:
            'Produces structured 21-language insights across 6 analysis lenses with [P#] citation grounding and timeout/rate-limit handling.',
        },
        {
          step: '04 • Relational Persistence',
          component: 'PostgreSQL + Alembic Migrations',
          detail:
            'Persists structured records, citations, and live Q&A context with versioned schema migrations deployed on Vercel and Render.',
        },
      ],
    },
    {
      title: 'Company Knowledge Bot (RAG-Based AI Chatbot)',
      badge: 'PostgreSQL • pgvector • Data Pipeline',
      description:
        'End-to-end Retrieval-Augmented Generation (RAG) platform enabling role-scoped PDF querying via PostgreSQL/pgvector similarity search, grounded local LLM responses (Ollama), and JWT/RBAC controls.',
      githubUrl: 'https://github.com/keshanjal/Company-RAG-Bot',
      liveUrl: '',
      caseStudyLabel: 'Enterprise RAG',
      primaryTabLabel: 'Testing & Edge Cases',
      secondaryTabLabel: 'Architecture',
      techStack: [
        'Python',
        'FastAPI',
        'React',
        'PostgreSQL',
        'pgvector',
        'SQLAlchemy',
        'Alembic',
        'JWT / RBAC',
        'Ollama',
      ],
      qaNotes: [
        'Validated retrieval grounding and hallucination boundaries by testing out-of-context queries, ambiguous prompts, and conflicting PDF chunks.',
        'Tested multi-tier RBAC security (Admin, Manager, Employee) alongside JWT token expiration and unauthorized endpoint access across FastAPI routes.',
        'Verified data pipeline edge cases including corrupted/empty PDFs, large uploads, and pgvector query latency under concurrent requests.',
      ],
      highlights: [
        'Engineered an end-to-end document data pipeline: PDF parsing, recursive chunking, dense vector embeddings, and PostgreSQL/pgvector cosine-similarity search.',
        'Built secure JWT authentication and multi-tier RBAC (Admin, Manager, Employee) with SQLAlchemy/Alembic schema management and Ollama local inference.',
      ],
      architectureFlow: [
        {
          step: '01 • Ingestion & Chunking',
          component: 'FastAPI Upload Route + PDF Parser',
          detail:
            'Extracts text from uploaded PDFs, splits content using recursive chunking with overlap, and rejects malformed or zero-byte files.',
        },
        {
          step: '02 • Vector Indexing',
          component: 'Embeddings + PostgreSQL (pgvector)',
          detail:
            'Generates dense vector embeddings and persists chunks with role-level metadata tags via SQLAlchemy and Alembic migrations.',
        },
        {
          step: '03 • RBAC-Scoped Retrieval',
          component: 'JWT Middleware + Cosine Similarity Search',
          detail:
            'Decodes JWT role claims (Admin / Manager / Employee) before querying top-k matching chunks so restricted documents stay isolated.',
        },
        {
          step: '04 • Grounded Generation',
          component: 'Ollama Local LLM + React Chat UI',
          detail:
            'Injects retrieved context into a strict system prompt to return grounded answers and fallback responses when context is absent.',
        },
      ],
    },
    {
      title: 'VisionGuard AI (Visual Regression Platform)',
      badge: 'Frontend Visual QA • Pytest • CI/CD',
      description:
        'Automated frontend visual regression and UI defect detection platform combining OpenCV Structural Similarity (SSIM), zero-shot CLIP triage, and a drop-in CI/CD SDK to catch layout shifts and render crashes.',
      githubUrl: 'https://github.com/keshanjal/visionguard-ai',
      liveUrl: '',
      caseStudyLabel: 'Visual QA & CV',
      primaryTabLabel: 'Testing & Edge Cases',
      secondaryTabLabel: 'Architecture',
      techStack: [
        'Python',
        'FastAPI',
        'OpenCV',
        'NumPy',
        'Hugging Face CLIP',
        'SQLite',
        'SQLAlchemy',
        'Pytest',
        'GitHub Actions',
      ],
      qaNotes: [
        'Validated sub-pixel anti-aliasing and Gaussian blur tolerance using calibrated SSIM thresholds (< 0.70 local cutoff) and 3x3 morphological opening to reduce false positives on unchanged builds.',
        'Verified dynamic region masking (ignore_regions) and pixel standard-deviation blank-screen checks (np.std < 5.0), neutralizing volatile UI zones while flagging overlapping buttons and white render crashes.',
        'Engineered an isolated Pytest integration suite using temporary SQLite databases, in-memory ASGI transports, and mocked CLIP classifiers to verify end-to-end SDK assertions in under 10 seconds.',
      ],
      highlights: [
        'Built an async FastAPI engine offloading CPU-bound OpenCV contour detection and Hugging Face CLIP semantic classification via run_in_threadpool for non-blocking concurrency.',
        'Designed a zero-dependency /review web workbench featuring drag-to-draw ignore mask coordinate scaling, 3-pane red/blue annotated diff rendering, and an onion-skin opacity slider.',
      ],
      architectureFlow: [
        {
          step: '01 • Capture & Dispatch',
          component: 'Python SDK (assert_visual_match) + /review UI',
          detail:
            'Sends candidate PNG screenshot, screen_name, viewport, and optional ignore_regions JSON coordinates to FastAPI multipart endpoints.',
        },
        {
          step: '02 • Baseline & Mask Resolution',
          component: 'SQLite + SQLAlchemy Registry',
          detail:
            'Fetches the approved golden baseline and saved default masks (with automatic branch fallback to main) and merges runtime ignore coordinates.',
        },
        {
          step: '03 • CV Masking & SSIM Diffing',
          component: 'OpenCV + NumPy + CLIP Classifier',
          detail:
            'Neutralizes masked regions, checks pixel variance for blank screens, computes Gaussian SSIM + morphological contour boxes, and runs CLIP semantic triage.',
        },
        {
          step: '04 • Verdict & CI Artifact',
          component: 'JSON Response + Annotated Diff PNG',
          detail:
            'Returns SSIM score, bounding boxes, and annotated Base64 diff image; on regression, the SDK saves DIFF_<viewport>_<screen>.png and fails the CI check.',
        },
      ],
    },
  ],

  skillCategories: [
    {
      title: 'Databases, Dataflow & APIs',
      badge: 'DATA & API',
      subtitle:
        'Validating RESTful API contracts, request/response cycles, dataflow consistency, and database persistence.',
      skills: [
        { name: 'RESTful APIs', primary: true },
        { name: 'Postman (JS) & Newman', primary: true },
        { name: 'MongoDB (NoSQL)', primary: true },
        { name: 'PostgreSQL / SQL', primary: true },
        { name: 'Apache JMeter', primary: true },
        { name: 'JSON Schema & Pydantic', primary: false },
        { name: 'Data & Report Consistency', primary: false },
      ],
    },
    {
      title: 'QA, Automation & Debugging',
      badge: 'TEST & QA',
      subtitle:
        'Owning test plans, release quality, bug tracking, and root-cause isolation across frontend and backend.',
      skills: [
        { name: 'Test Plans & STLC', primary: true },
        { name: 'Frontend & Backend QA', primary: true },
        { name: 'Load & Stress Testing', primary: true },
        { name: 'Functional & Regression', primary: false },
        { name: 'AI-Assisted Testing', primary: false },
        { name: 'Vitest & Pytest', primary: false },
        { name: 'Appium / UIAutomator2 / WDIO', primary: false },
        { name: 'ADB, Logcat & Charles Proxy', primary: false },
        { name: 'BrowserStack & curl', primary: false },
      ],
    },
    {
      title: 'Backend & Applied AI',
      badge: 'AI & BACKEND',
      subtitle:
        'Independently building PostgreSQL-backed services, data pipelines, RAG systems, and LLM integrations.',
      skills: [
        { name: 'Python', primary: true },
        { name: 'FastAPI', primary: true },
        { name: 'Next.js, React & TypeScript', primary: false },
        { name: 'SQLAlchemy & Alembic', primary: false },
        { name: 'pgvector, RAG & Data Pipelines', primary: false },
        { name: 'Upstash Redis, Zod & JWT/RBAC', primary: false },
        { name: 'Groq, Gemini & Ollama', primary: false },
      ],
    },
    {
      title: 'Bug Tracking, DevOps & Core CS',
      badge: 'TOOLING & CS',
      subtitle:
        'Cross-functional defect tracking, version control, CI/CD pipelines, and algorithmic fundamentals.',
      skills: [
        { name: 'Jira & OpenProject', primary: true },
        { name: 'Git & GitHub', primary: true },
        { name: 'GitHub Actions (CI/CD)', primary: false },
        { name: 'C++ (790+ DSA)', primary: true },
        { name: 'JavaScript', primary: false },
        { name: 'GA4 & Firebase Analytics', primary: false },
        { name: 'Vercel & Render', primary: false },
      ],
    },
  ],

  achievements: [
    {
      title: 'Competitive Programming',
      detail:
        'Solved 790+ Data Structures & Algorithms problems in C++ across CodeChef, LeetCode, Codeforces, and GeeksforGeeks.',
    },
    {
      title: 'Global Contest Rankings',
      detail:
        'Achieved Global Rank 58, 71, and 140 in official CodeChef contests (Peak Rating: 1556).',
    },
    {
      title: 'LeetCode Consistency Milestone',
      detail:
        'Earned the 50-Day Badge demonstrating sustained daily problem-solving discipline.',
    },
  ],

  education: {
    institution: 'Harcourt Butler Technical University (HBTU)',
    location: 'Kanpur, India',
    degree: 'Bachelor of Technology in Computer Science & Engineering',
    cgpa: '8.0 / 10',
    period: '2021 – 2025',
  },
};