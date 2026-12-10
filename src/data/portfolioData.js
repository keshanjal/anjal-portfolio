export const portfolioData = {
  profile: {
    name: 'Anjal Kesarwani',
    initials: 'AK',
    role: 'SDET •  Automation Engineer • Backend & AI Testing',
    subheadline:
      'SDET with 1.5 years of experience automating REST APIs, UI automation, validating MongoDB persistence, and testing Web/Android releases—backed by 750+ solved DSA problems and full-stack RAG/LLM systems.',
    aboutHook:
      'Bringing 1.5 years of SDET experience across UI & API automation, MongoDB validation, and RAG/LLM testing, along with 750+ solved DSA problems. I’d love to connect and explore how I can support your team’s release quality.',
    location: 'Prayagraj, Uttar Pradesh, India',
    availability: 'Open to SDET, Automation & AI Testing Roles • Immediate Joiner',
    footerEyebrow: 'OPEN TO SDET, AUTOMATION & AI Testing Roles • IMMEDIATE JOINER',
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
      label: 'SDET Experience',
      value: '1 Yr 5 Mos',
      detail: 'API, Backend & Mobile Testing',
    },
    {
      label: 'Applied AI Systems',
      value: '2 Live',
      detail: 'RAG Pipelines, LLMs & Extensions',
    },
    {
      label: 'DSA Problems Solved',
      value: '750+',
      detail: 'C++ & Python across 4 platforms',
    },
    {
      label: 'CodeChef Global Peak',
      value: 'Rank 58',
      detail: '3-Star Coder (1602 Rating)',
    },
  ],

  pillars: [
    {
      id: '01',
      title: 'API & Contract Validation',
      description:
        'Designing structured REST API test suites in Postman (JS scripts) and Python to validate status codes, auth headers, payloads, and edge-case error handling.',
      tags: ['Postman JS', 'REST APIs', 'Schema Checks', 'Auth Flows'],
    },
    {
      id: '02',
      title: 'Database Consistency (MongoDB & SQL)',
      description:
        'Verifying end-to-end data integrity from API request to database persistence—checking MongoDB document schemas, state transitions, and PostgreSQL records.',
      tags: ['MongoDB', 'PostgreSQL', 'State Integrity', 'pgvector'],
    },
    {
      id: '03',
      title: 'Consumer App Release Ownership',
      description:
        'Safeguarding sprint releases across Android and Web builds through functional, regression, boundary, and negative testing alongside Logcat/ADB debugging.',
      tags: ['Android & Web', 'ADB / Logcat', 'Regression', 'Bug Triage'],
    },
    {
      id: '04',
      title: 'AI Systems & Problem Solving',
      description:
        'Building and evaluating RAG pipelines and LLM integrations backed by 750+ solved DSA problems for strong algorithmic and backend debugging rigor.',
      tags: ['RAG & LLMs', 'FastAPI', 'Eval Testing', '750+ DSA'],
    },
  ],

  experience: [
    {
      company: 'Speed Radio',
      role: 'SDET',
      period: 'July 2025 – Nov 2026 • Immediate Joiner',
      location: 'Remote / India',
      type: 'Full-Time',
      domainContext:
        'Audio-first social and streaming platform supporting creator audio uploads, discovery feeds, playback states, and user engagement workflows.',
      highlights: [
        'Executed end-to-end functional, regression, smoke, boundary, and negative testing across Android and Web builds to safeguard sprint releases.',
        'Built and automated REST API test suites in Postman using JavaScript pre-request and assertion scripts to validate endpoints, authentication flows, payloads, and status codes.',
        'Performed API-to-MongoDB data validation and consistency checks, verifying document schemas, nested fields, and database state updates across audio upload, feed, and user-action workflows.',
        'Contributed to foundational Android UI automation scripts using Appium for core authentication and user journeys while inspecting runtime logs and analytics tags via ADB and Logcat.',
      ],
      tags: [
        'REST APIs',
        'Postman JS',
        'MongoDB',
        'API Automation',
        'Android & Web',
        'ADB / Logcat',
        'Regression',
        'Appium',
      ],
    },
  ],

  projects: [
    {
      title: 'Company Knowledge Bot (RAG-Based AI Chatbot)',
      badge: 'RAG • Vector Search • FastAPI',
      description:
        'End-to-end Retrieval-Augmented Generation (RAG) platform enabling employees to query internal company PDFs with grounded, context-aware LLM responses and role-based access control.',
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
        'JWT',
        'Ollama',
      ],
      qaNotes: [
        'Validated retrieval grounding and hallucination boundaries by testing out-of-context queries, ambiguous prompts, and conflicting PDF chunks.',
        'Tested multi-tier RBAC security (Admin, Manager, Employee) alongside JWT token expiration and unauthorized endpoint access across FastAPI routes.',
        'Verified ingestion edge cases including corrupted/empty PDFs, large file uploads, and vector search response latency under concurrent queries.',
      ],
      highlights: [
        'Engineered an end-to-end document ingestion pipeline: PDF parsing, recursive text chunking, dense vector embeddings, and pgvector similarity search.',
        'Built secure JWT authentication and multi-tier RBAC (Admin, Manager, Employee) with user management and hierarchical access control.',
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
      title: 'Article AI Intelligence',
      badge: 'LLM Inference • Chrome Extension',
      description:
        'Full-stack AI summarization web app and browser extension delivering low-latency multilingual article summaries with automated web scraping resilience.',
      githubUrl: 'https://github.com/keshanjal/Article-Intelligence',
      liveUrl: '',
      caseStudyLabel: 'Browser & Web AI',
      primaryTabLabel: 'Testing & Edge Cases',
      secondaryTabLabel: 'Architecture',
      techStack: [
        'React',
        'Python (FastAPI)',
        'Groq API',
        'Jina AI',
        'Chrome Extension',
        'CI/CD',
        'Vercel',
        'Render',
      ],
      qaNotes: [
        'Tested Chrome extension DOM extraction resilience and cross-browser behavior across dynamic layouts, paywalls, and bot-protected pages.',
        'Validated API fallback and error handling for Groq inference rate limits, network timeouts, and malformed URLs without frontend crashes.',
        'Evaluated summary accuracy, formatting consistency, and multilingual output quality across long-form technical articles.',
      ],
      highlights: [
        'Integrated Groq API for ultra-fast multilingual LLM inference and Jina AI reader pipelines to extract clean markdown past bot-blockers and CAPTCHAs.',
        'Deployed a cross-platform monorepo with automated CI/CD pipelines across Vercel (frontend) and Render (FastAPI backend).',
      ],
      architectureFlow: [
        {
          step: '01 • Client Trigger',
          component: 'Chrome Extension Context Menu / React Web App',
          detail:
            'Captures active tab URL or user-pasted article link and dispatches an authenticated JSON request to the backend.',
        },
        {
          step: '02 • Content Extraction',
          component: 'FastAPI + Jina AI Reader Pipeline',
          detail:
            'Strips boilerplate ads/navigation into clean markdown while handling paywall blocks, redirects, and non-UTF8 characters.',
        },
        {
          step: '03 • Low-Latency Inference',
          component: 'Groq API LLM Orchestrator',
          detail:
            'Processes structured summarization and translation prompts with retry/timeout guards for upstream rate limits.',
        },
        {
          step: '04 • CI/CD Delivery',
          component: 'Vercel Frontend + Render Backend',
          detail:
            'Automated GitHub monorepo deployments serve structured bullet takeaways back to the extension popup and web dashboard.',
        },
      ],
    },
    {
      title: 'VisionGuard AI (Visual Regression Platform)',
      badge: 'Computer Vision • Visual QA • FastAPI',
      description:
        'Automated visual regression and UI defect detection platform combining OpenCV Structural Similarity (SSIM), zero-shot CLIP triage, and a drop-in CI/CD SDK to catch layout shifts and render crashes.',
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
        'Validated sub-pixel anti-aliasing and Gaussian blur tolerance using calibrated SSIM thresholds (< 0.70 local cutoff) and 3x3 morphological opening to eliminate false positives on unchanged builds.',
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
    {
      title: 'API & MongoDB Data Consistency Suite',
      badge: 'SDET Case Study • Postman • MongoDB',
      description:
        'End-to-end API contract and database persistence validation framework built for Speed Radio to guarantee zero state drift between REST endpoints and MongoDB collections.',
      githubUrl: '',
      liveUrl: '',
      caseStudyLabel: 'Production Case Study',
      primaryTabLabel: 'Validation Flow',
      secondaryTabLabel: 'Edge Cases',
      techStack: [
        'Postman JS',
        'REST APIs',
        'MongoDB',
        'JSON Schema',
        'ADB / Logcat',
        'Regression',
      ],
      qaNotes: [
        'Chained Postman pre-request and post-response scripts to automate auth token injection, dynamic payload generation, and HTTP status/schema checks.',
        'Cross-verified API mutations directly against MongoDB documents across audio uploads, playlist updates, likes, and follower state transitions.',
        'Correlated Android client analytics events in Logcat with backend API logs to catch silent drop-offs during release sign-offs.',
      ],
      highlights: [
        'Validated duplicate and rapid-fire write requests (double-taps, retry storms) to prevent orphaned MongoDB records or skewed engagement counters.',
        'Executed negative and boundary payload testing—missing auth headers, invalid ObjectIDs, oversized metadata, and expired session tokens.',
        'Eliminated UI-to-database state mismatches where Android/Web clients displayed optimistic updates despite backend validation failures.',
      ],
      architectureFlow: [
        {
          step: '01 • Auth & Request Chaining',
          component: 'Postman Collection Runner + JS Pre-Request Scripts',
          detail:
            'Authenticates test user sessions, dynamically populates request variables, and executes sequential workflow endpoints.',
        },
        {
          step: '02 • Contract & Schema Assertion',
          component: 'Postman Test Scripts (Status, Headers & JSON Body)',
          detail:
            'Asserts HTTP status codes, response latency bounds, required keys, and strict data types on every API response.',
        },
        {
          step: '03 • MongoDB Persistence Audit',
          component: 'MongoDB Document & Collection Verification',
          detail:
            'Queries target collections post-request to confirm nested fields, timestamps, relational IDs, and state flags updated accurately.',
        },
        {
          step: '04 • Client & Logcat Reconciliation',
          component: 'Android / Web UI + ADB Logcat Verification',
          detail:
            'Confirms client UI rendering and analytics event payloads match persisted database state across smoke and regression cycles.',
        },
      ],
    },
  ],

  skillCategories: [
    {
      title: 'API & Database Validation',
      badge: 'DATA & API',
      subtitle:
        'Validating REST API contracts and end-to-end data persistence across NoSQL and SQL stores.',
      skills: [
        { name: 'REST APIs', primary: true },
        { name: 'Postman JS', primary: true },
        { name: 'MongoDB', primary: true },
        { name: 'PostgreSQL', primary: false },
        { name: 'Schema Validation', primary: false },
      ],
    },
    {
      title: 'Test Automation & Mobile',
      badge: 'AUTOMATION',
      subtitle:
        'Owning sprint release quality across Android and Web with structured testing and automation.',
      skills: [
        { name: 'Functional & Regression', primary: true },
        { name: 'Boundary & Negative', primary: true },
        { name: 'Bug Triage', primary: false },
        { name: 'ADB & Logcat', primary: false },
        { name: 'Appium', primary: false },
        { name: 'PyTest', primary: false },
      ],
    },
    {
      title: 'Backend & AI Systems',
      badge: 'AI & BACKEND',
      subtitle:
        'Building and evaluating FastAPI services, RAG retrieval pipelines, and LLM integrations.',
      skills: [
        { name: 'Python', primary: true },
        { name: 'FastAPI', primary: true },
        { name: 'RAG & pgvector', primary: false },
        { name: 'SQLAlchemy & Alembic', primary: false },
        { name: 'JWT & RBAC', primary: false },
        { name: 'LangChain', primary: false },
        { name: 'Groq & Ollama', primary: false },
      ],
    },
    {
      title: 'Core CS & Dev Tooling',
      badge: 'FOUNDATION',
      subtitle:
        'Algorithmic problem solving and modern version-control and deployment workflows.',
      skills: [
        { name: 'C++ (750+ DSA)', primary: true },
        { name: 'Git & GitHub', primary: true },
        { name: 'JavaScript', primary: false },
        { name: 'CI/CD (Vercel & Render)', primary: false },
        { name: 'Linux / CLI', primary: false },
      ],
    },
  ],

  achievements: [
    {
      title: 'Competitive Programming',
      detail:
        'Solved 750+ Data Structures & Algorithms problems across CodeChef, LeetCode, CodeForces, and GeeksforGeeks.',
    },
    {
      title: 'Global Contest Rankings',
      detail:
        'Achieved Global Rank 58, 71, and 140 in official CodeChef Contests (Peak Rating: 1602, 3-Star Coder).',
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