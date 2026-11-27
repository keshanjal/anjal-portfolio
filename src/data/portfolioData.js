export const portfolioData = {
  profile: {
    name: 'Anjal Kesarwani',
    initials: 'AK',
    role: 'QA Engineer & SDET – REST API Automation (Postman/Python) • Functional & Mobile QA • AI/LLM Evaluation',
    subheadline:
      'QA & Automation Engineer with ~1.5 years of experience in end-to-end Web and Android testing, REST API validation, and Postman test scripting. Backed by 750+ solved DSA problems and hands-on experience building and validating RAG and LLM applications with Python and FastAPI—bringing strong API, backend, and AI quality engineering to every release.',
    aboutHook:
      'With ~1.5 years of QA experience across Android, Web, and REST API automation—backed by 750+ DSA problems and hands-on RAG/LLM project validation—I help engineering teams ship reliable, bug-free releases from day one.',
    location: 'Prayagraj, Uttar Pradesh, India',
    availability: 'Open to SDET, QA Automation & AI QA • Immediate Joiner',
    footerEyebrow: 'OPEN TO SDET, API AUTOMATION & AI QA ROLES • IMMEDIATE JOINER',
    email: 'anjal.kesarwani2003@gmail.com',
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
      value: '~1.5 Yrs',
      detail: 'Web, Android & REST API QA',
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

  experience: [
    {
      company: 'Speed Radio',
      role: 'QA Engineer / SDET',
      period: 'July 2025 – Nov 2026 • Immediate Joiner',
      location: 'Remote / India',
      type: 'Full-Time',
      highlights: [
        'Executed end-to-end functional, regression, smoke, boundary, and negative testing across Android and Web applications to safeguard production release quality.',
        'Built and executed automated REST API test collections in Postman using JavaScript pre-request and assertion scripts to validate status codes, response schemas, authentication flows, and chained API workflows.',
        'Contributed to foundational Android UI automation scripts using Appium for core user journeys alongside manual release validation.',
        'Owned end-to-end defect lifecycle tracking, structured test case design, root-cause reproduction, and release sign-off across sprints.',
      ],
      tags: [
        'REST APIs',
        'Postman (JS Scripts)',
        'API Automation',
        'Android & Web QA',
        'Regression Testing',
        'Bug Lifecycle',
        'Appium (Basic)',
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
        'RAG',
      ],
      highlights: [
        'Engineered an end-to-end document ingestion pipeline: PDF parsing, recursive text chunking, dense vector embeddings, and pgvector similarity search.',
        'Built secure JWT authentication and multi-tier RBAC (Admin, Manager, Employee) with user management and hierarchical access control.',
      ],
      qaNotes: [
        'Validated retrieval grounding and hallucination boundaries by testing out-of-context queries, ambiguous prompts, and conflicting PDF chunks.',
        'Tested multi-tier RBAC security (Admin, Manager, Employee) alongside JWT token expiration and unauthorized endpoint access across FastAPI routes.',
        'Verified ingestion edge cases including corrupted/empty PDFs, large file uploads, and vector search response latency under concurrent queries.',
      ],
    },
    {
      title: 'Article AI Intelligence',
      badge: 'LLM Inference • Chrome Extension',
      description:
        'Full-stack AI summarization web app and browser extension delivering low-latency multilingual article summaries with automated web scraping resilience.',
      githubUrl: 'https://github.com/keshanjal/Article-Intelligence',
      liveUrl: '',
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
      highlights: [
        'Integrated Groq API for ultra-fast multilingual LLM inference and Jina AI reader pipelines to extract clean markdown past bot-blockers and CAPTCHAs.',
        'Deployed a cross-platform monorepo with automated CI/CD pipelines across Vercel (frontend) and Render (FastAPI backend).',
      ],
      qaNotes: [
        'Tested Chrome extension DOM extraction resilience and cross-browser behavior across dynamic layouts, paywalls, and bot-protected pages.',
        'Validated API fallback and error handling for Groq inference rate limits, network timeouts, and malformed URLs without frontend crashes.',
        'Evaluated summary accuracy, formatting consistency, and multilingual output quality across long-form technical articles.',
      ],
    },
  ],

  skillCategories: [
    {
      title: 'Test Automation & QA',
      badge: 'QA CORE',
      skills: [
        'API Testing & Automation',
        'Postman (JS Scripts & Newman)',
        'REST API Validation',
        'Functional & Regression Testing',
        'Boundary & Negative Analysis',
        'Test Case Design & Bug Lifecycle',
        'Cross-Platform QA (Web & Android)',
        'Appium (Foundational UI Automation)',
      ],
    },
    {
      title: 'Applied AI & LLM Evaluation',
      badge: 'AI & LLM QA',
      skills: [
        'Prompt & Retrieval Evaluation',
        'Hallucination & Edge-Case Testing',
        'RAG Architecture & Chunking',
        'LangChain',
        'Vector Embeddings',
        'pgvector',
        'Ollama (Local LLMs)',
        'Groq API',
        'Jina AI',
      ],
    },
    {
      title: 'Programming, Backend & Cloud',
      badge: 'TECH STACK',
      skills: [
        'Python',
        'C++ (750+ DSA)',
        'JavaScript',
        'SQL & PostgreSQL',
        'FastAPI',
        'REST APIs',
        'JWT Auth',
        'Git, GitHub & CI/CD Pipelines',
        'React.js',
        'Vercel & Render',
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
    period: 'Dec 2021 – Sept 2025',
  },
};