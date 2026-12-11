export const portfolioData = {
  profile: {
    name: 'Anjal Kesarwani',
    initials: 'AK',
    role: 'Python Backend Developer • Applied AI, RAG & Automation Systems',
    subheadline:
      'Computer Science graduate (HBTU) with 1.5 years of SDET experience in API automation and MongoDB validation, building Python/FastAPI backends, RAG pipelines, and LLM applications—backed by 750+ solved DSA problems.',
    aboutHook:
      'Bringing 1.5 years of production backend, API, and automation experience alongside hands-on RAG, LLM, and computer vision systems built with Python and FastAPI. I’d love to connect and explore how I can contribute to your engineering team.',
    location: 'Prayagraj, Uttar Pradesh, India',
    availability: 'Open to Python Backend, AI/RAG & Automation Roles • Immediate Joiner',
    footerEyebrow: 'OPEN TO PYTHON BACKEND, AI/RAG & AUTOMATION ROLES • IMMEDIATE JOINER',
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
      label: 'Engineering Experience',
      value: '1 Yr 5 Mos',
      detail: 'Python APIs, Automation & QA',
    },
    {
      label: 'AI & Automation Systems',
      value: '3 Built',
      detail: 'RAG, LLM Apps & CV SDK',
    },
    {
      label: 'DSA Problems Solved',
      value: '750+',
      detail: 'Python & C++ across 4 platforms',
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
      title: 'Python & FastAPI Backend Engineering',
      description:
        'Designing modular REST APIs, async worker pipelines, JWT authentication, and multi-tier Role-Based Access Control (RBAC) with SQLAlchemy and Alembic.',
      tags: ['Python', 'FastAPI', 'REST APIs', 'JWT & RBAC'],
    },
    {
      id: '02',
      title: 'Applied GenAI & RAG Pipelines',
      description:
        'Building end-to-end Retrieval-Augmented Generation systems with PDF chunking, dense embeddings, pgvector similarity search, and grounded LLM inference.',
      tags: ['RAG & pgvector', 'LangChain', 'Groq & Ollama', 'LLM Grounding'],
    },
    {
      id: '03',
      title: 'Database Architecture & Integrity',
      description:
        'Structuring and auditing relational and document data models across PostgreSQL (pgvector), MongoDB, and SQLite to ensure zero state drift under concurrent traffic.',
      tags: ['PostgreSQL', 'MongoDB', 'pgvector', 'SQLAlchemy'],
    },
    {
      id: '04',
      title: 'Automation & Computer Vision Tooling',
      description:
        'Engineering automated API validation suites, CI/CD quality gates, and OpenCV/CLIP visual inspection SDKs backed by 750+ solved DSA problems.',
      tags: ['OpenCV & CLIP', 'API Automation', 'GitHub Actions', '750+ DSA'],
    },
  ],

  experience: [
    {
      company: 'Speed Radio',
      role: 'Software Development Engineer in Test (SDET)',
      period: 'July 2025 – Nov 2026 • Immediate Joiner',
      location: 'Remote / India',
      type: 'Full-Time',
      domainContext:
        'Audio-first social and streaming platform supporting creator audio uploads, discovery feeds, playback states, and user engagement workflows.',
      highlights: [
        'Automated REST API validation suites using Python and JavaScript scripts (Postman) to verify endpoints, authentication headers, request payloads, JSON schemas, and HTTP status codes across production releases.',
        'Performed end-to-end API-to-MongoDB data consistency checks, auditing document schemas, nested fields, and database state transitions across audio upload, discovery feed, and user-engagement workflows.',
        'Built mobile UI automation scripts for Android core user journeys using Appium, UIAutomator2, and WebdriverIO alongside structured regression suites.',
        'Executed functional, regression, smoke, boundary, and negative testing across Android and Web builds while debugging runtime crash logs and analytics events via ADB and Logcat.',
      ],
      tags: [
        'Python & JS',
        'REST APIs',
        'MongoDB',
        'API Automation',
        'JSON Schema',
        'Appium',
        'ADB / Logcat',
        'Android & Web',
      ],
    },
  ],

  projects: [
    {
      title: 'Article Intelligence',
      badge: 'FastAPI • Groq LLM • Chrome Extension',
      description:
        'Full-stack AI summarization web app and browser extension delivering low-latency multilingual article synthesis with automated web extraction resilience and CI/CD deployment.',
      githubUrl: 'https://github.com/keshanjal/Article-Intelligence',
      liveUrl: 'https://article-intelligence.vercel.app/',
      caseStudyLabel: 'Applied LLM App',
      primaryTabLabel: 'Engineering & Edge Cases',
      secondaryTabLabel: 'System Architecture',
      techStack: [
        'Python',
        'FastAPI',
        'React',
        'Groq API',
        'Jina AI',
        'Chrome Extension',
        'CI/CD',
        'Vercel & Render',
      ],
      qaNotes: [
        'Built resilient extraction fallbacks and DOM parsing across dynamic layouts, paywalls, redirects, and non-UTF8 web pages.',
        'Implemented graceful error handling, retry guards, and timeout controls for upstream Groq inference rate limits and malformed URLs.',
        'Evaluated structured prompt formatting and multilingual output consistency across long-form technical articles.',
      ],
      highlights: [
        'Integrated Groq API for low-latency multilingual LLM inference alongside Jina AI reader pipelines to extract clean markdown past boilerplate and bot-blockers.',
        'Architected and deployed a cross-platform monorepo (React web app + Chrome Extension + FastAPI backend) with automated CI/CD across Vercel and Render.',
      ],
      architectureFlow: [
        {
          step: '01 • Client Trigger',
          component: 'Chrome Extension Context Menu / React Web App',
          detail:
            'Captures active tab URL or user-pasted article link and dispatches an authenticated JSON request to the FastAPI backend.',
        },
        {
          step: '02 • Content Extraction',
          component: 'FastAPI + Jina AI Reader Pipeline',
          detail:
            'Strips boilerplate ads and navigation into clean markdown while handling paywall blocks, redirects, and encoding edge cases.',
        },
        {
          step: '03 • Low-Latency Inference',
          component: 'Groq API LLM Orchestrator',
          detail:
            'Processes structured summarization and translation prompts with retry and timeout guards for upstream rate limits.',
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
      title: 'Company Knowledge Bot (RAG-Based AI Chatbot)',
      badge: 'RAG • pgvector • FastAPI • RBAC',
      description:
        'End-to-end Retrieval-Augmented Generation (RAG) enterprise platform enabling teams to query internal PDF knowledge bases with grounded LLM responses and multi-tier role-based access control.',
      githubUrl: 'https://github.com/keshanjal/Company-RAG-Bot',
      liveUrl: '',
      caseStudyLabel: 'Enterprise RAG',
      primaryTabLabel: 'Engineering & Edge Cases',
      secondaryTabLabel: 'System Architecture',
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
        'Enforced strict retrieval grounding and tested hallucination boundaries against out-of-context queries, ambiguous prompts, and conflicting PDF chunks.',
        'Verified multi-tier RBAC isolation (Admin, Manager, Employee), JWT token expiration, and unauthorized endpoint access across FastAPI routes.',
        'Hardened document ingestion against corrupted/zero-byte PDFs, oversized uploads, and vector search latency under concurrent requests.',
      ],
      highlights: [
        'Engineered an end-to-end document ingestion pipeline: PDF text extraction, recursive chunking with overlap, dense vector embeddings, and pgvector cosine-similarity search.',
        'Built secure JWT authentication and hierarchical Role-Based Access Control (Admin, Manager, Employee) backed by PostgreSQL, SQLAlchemy, and Alembic migrations.',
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
      title: 'VisionGuard AI (Visual Regression Platform & SDK)',
      badge: 'Python SDK • OpenCV • CLIP • FastAPI',
      description:
        'Automated visual comparison and UI anomaly detection service combining OpenCV Structural Similarity (SSIM), zero-shot CLIP triage, and a drop-in CI/CD Python SDK.',
      githubUrl: 'https://github.com/keshanjal/visionguard-ai',
      liveUrl: '',
      caseStudyLabel: 'Computer Vision & SDK',
      primaryTabLabel: 'Engineering & Edge Cases',
      secondaryTabLabel: 'System Architecture',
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
        'Calibrated Gaussian SSIM thresholds (< 0.70 local cutoff) and 3x3 morphological opening to filter sub-pixel anti-aliasing noise while catching layout shifts.',
        'Implemented dynamic region masking (ignore_regions) and pixel standard-deviation blank-screen detection (np.std < 5.0) to isolate volatile UI zones.',
        'Built an isolated Pytest integration suite using temporary SQLite databases, in-memory ASGI transports, and mocked CLIP classifiers executing in under 10 seconds.',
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
      title: 'Python & Backend Engineering',
      badge: 'BACKEND & API',
      subtitle:
        'Architecting modular REST services, async concurrency, and secure role-based APIs.',
      skills: [
        { name: 'Python', primary: true },
        { name: 'FastAPI', primary: true },
        { name: 'REST APIs', primary: true },
        { name: 'SQLAlchemy & Alembic', primary: false },
        { name: 'JWT & RBAC', primary: false },
        { name: 'JSON Schema Validation', primary: false },
      ],
    },
    {
      title: 'Applied AI, RAG & Vision',
      badge: 'AI & ML',
      subtitle:
        'Building grounded LLM pipelines, vector retrieval engines, and computer vision tooling.',
      skills: [
        { name: 'RAG & pgvector', primary: true },
        { name: 'LangChain', primary: true },
        { name: 'Groq & Ollama', primary: true },
        { name: 'OpenCV & NumPy', primary: false },
        { name: 'Hugging Face CLIP', primary: false },
        { name: 'LLM Grounding & Eval', primary: false },
      ],
    },
    {
      title: 'Databases & Data Integrity',
      badge: 'DATABASES',
      subtitle:
        'Designing and validating relational, vector, and document persistence layers.',
      skills: [
        { name: 'PostgreSQL', primary: true },
        { name: 'pgvector', primary: true },
        { name: 'MongoDB', primary: true },
        { name: 'SQLite', primary: false },
        { name: 'Schema & State Audits', primary: false },
      ],
    },
    {
      title: 'Automation, DevOps & Core CS',
      badge: 'DEVOPS & CORE',
      subtitle:
        'Automated testing workflows, CI/CD pipelines, and algorithmic problem solving.',
      skills: [
        { name: 'C++ & C (750+ DSA)', primary: true },
        { name: 'Git & GitHub Actions', primary: true },
        { name: 'Postman (Python & JS)', primary: false },
        { name: 'Pytest', primary: false },
        { name: 'Appium & WebdriverIO', primary: false },
        { name: 'CI/CD (Vercel & Render)', primary: false },
      ],
    },
  ],

  achievements: [
    {
      title: 'Competitive Programming',
      detail:
        'Solved 750+ Data Structures & Algorithms problems in C++ and Python across CodeChef, LeetCode, CodeForces, and GeeksforGeeks.',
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