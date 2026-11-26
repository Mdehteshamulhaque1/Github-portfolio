// Single source of truth for every word on the site.
// Facts here come from public/resume.pdf and the two project READMEs.

export const profile = {
  name: import.meta.env.VITE_FULL_NAME || 'Ehteshamul Haque',
  location: import.meta.env.VITE_LOCATION || 'New Delhi, India',
  title: 'AI and backend engineer',
  photo: import.meta.env.VITE_PROFILE_PHOTO || '/profile-photo.jpg',
  email: import.meta.env.VITE_CONTACT_EMAIL || 'ehteshamulhaque736@gmail.com',
  github: import.meta.env.VITE_GITHUB_PROFILE || 'https://github.com/Mdehteshamulhaque1',
  linkedin: import.meta.env.VITE_LINKEDIN_PROFILE || 'https://www.linkedin.com/in/mdehteshamulhaque',
  twitter: import.meta.env.VITE_TWITTER_PROFILE || 'https://x.com/Mdehteshamulhq',
  leetcode: import.meta.env.VITE_LEETCODE_PROFILE || 'https://leetcode.com/u/Mdehteshamulhaque/',
  resumeFile: import.meta.env.VITE_RESUME_FILE || '/MD_Ehteshamul-1.pdf',
  availability: 'Open to work',
  headline:
    'I build AI-backed APIs that stay fast and safe under load: semantic caches and guardrails in front, clean data models behind, and tests and CI around all of it.',
  about: [
    'I am an AI and backend engineer and a 2026 B.Tech CSE graduate. I like the layer between a request and the database: how it is authenticated, throttled, cached, stored, and traced, and how to prove it works with numbers instead of adjectives.',
    'My two main projects show that from two sides. API Optimizer is about speed and cost: an AI answer gateway whose shared semantic cache answers repeat questions 3.3× faster at zero model cost, with Esone, a search app, running on top of it. AdmitOne is about trust: a multi-tenant visitor platform with signed, single-use QR passes and a full audit trail. Both are deployed on Render, Vercel, and Supabase and tested in CI, and the gateway also runs on Kubernetes with autoscaling.',
  ],
  facts: [
    { label: 'Based in', value: 'New Delhi, India' },
    { label: 'Education', value: 'B.Tech in Computer Science, I.K. Gujral Punjab Technical University, 2022 to 2026' },
    { label: 'Training', value: 'Python Developer Trainee, QSpiders, 2026' },
    { label: 'Looking for', value: 'Entry-level backend engineering roles, on site or remote' },
  ],
}

// Headline numbers under the hero map. Only measured or countable facts.
export const highlights = [
  { value: '4.2 → 1.3 s', label: 'median AI answer time on a cache hit, at ₹0 model cost' },
  { value: '24,682', label: 'real requests logged through API Optimizer' },
  { value: '528+', label: 'automated tests across both projects, run in CI' },
  { value: '0 of 37,349', label: 'requests failed at 150 rps on Kubernetes, autoscaled 2 → 4 pods' },
]

// Toolbox, grouped by the same layers as the platform map.
export const toolbox = [
  { layer: 'AI and models', items: ['Google Gemini', 'Embeddings', 'RAG with ChromaDB', 'Prompt engineering', 'Semantic caching', 'Guardrails and PII masking'] },
  { layer: 'Edge and auth', items: ['FastAPI', 'Django REST Framework', 'Flask', 'JWT and bcrypt', 'RBAC', 'Rate limiting'] },
  { layer: 'Process', items: ['Python', 'SQL', 'SQLAlchemy 2 (async)', 'Pydantic v2'] },
  { layer: 'Store', items: ['PostgreSQL', 'MySQL', 'Redis', 'Supabase', 'Alembic migrations'] },
  { layer: 'Ship and observe', items: ['Docker', 'Kubernetes (k3d)', 'GitHub Actions', 'Render and Vercel', 'pytest and k6', 'Prometheus'] },
]

/* ------------------------------------------------------------------
   Platform map: both projects on one diagram. Columns are layers;
   each project lights up its own route. row is the vertical slot.
   ------------------------------------------------------------------ */
export const mapLayers = ['Sources', 'Edge', 'Process', 'Store', 'Serve']

export const mapNodes = [
  // API Optimizer
  { id: 'esone', label: 'Esone users', col: 0, row: 0 },
  { id: 'admin', label: 'Admin dashboard', col: 0, row: 1.5 },
  { id: 'gw', label: 'Auth + rate limits', col: 1, row: 0.75 },
  { id: 'cache', label: 'Exact + semantic cache', col: 2, row: 0 },
  { id: 'llm', label: 'Gemini + web fallback', col: 2, row: 1.25 },
  { id: 'redis', label: 'Redis', col: 3, row: 0 },
  { id: 'postgres', label: 'Supabase Postgres', col: 3, row: 1.25 },
  { id: 'answer', label: 'Answer, ₹0 on a hit', col: 4, row: 0 },
  { id: 'billing', label: 'Per-user billing', col: 4, row: 1 },
  { id: 'analytics', label: 'Latency analytics', col: 4, row: 1.75 },

  // AdmitOne
  { id: 'visitors', label: 'Visitors', col: 0, row: 2.75 },
  { id: 'staff', label: 'Staff, 3 roles', col: 0, row: 3.75 },
  { id: 'signup', label: 'Throttled sign-up', col: 1, row: 2.75 },
  { id: 'jwt', label: 'SimpleJWT + RBAC', col: 1, row: 3.75 },
  { id: 'lifecycle', label: 'Visit lifecycle', col: 2, row: 3.25 },
  { id: 'pg2', label: 'Supabase Postgres', col: 3, row: 2.75 },
  { id: 'audit', label: 'Audit log', col: 3, row: 3.75 },
  { id: 'qr', label: 'Signed QR pass', col: 4, row: 2.75 },
  { id: 'reports', label: 'Reports and CSV', col: 4, row: 3.75 },
]

export const projects = [
  {
    id: 'api-optimizer',
    name: 'API Optimizer',
    kind: 'AI answer gateway with a shared semantic cache',
    period: '2026, sole developer',
    summary:
      'A FastAPI gateway that sits in front of AI apps. It caches answers, rate-limits by tier, routes model calls with fallback, masks personal data, bills each user, and shows it all on a Next.js dashboard. Esone, a search app, is the live proof: every question it gets goes through the gateway.',
    status: 'Live demo',
    stack: ['FastAPI', 'Redis', 'PostgreSQL', 'SQLAlchemy 2', 'Google Gemini', 'ChromaDB', 'Next.js 14', 'Docker', 'Kubernetes', 'k6', 'GitHub Actions'],
    links: [
      { label: 'Try Esone', href: 'https://test-api-cyan-seven.vercel.app/', primary: true },
      { label: 'Admin dashboard', href: 'https://api-latency-reducer.vercel.app/' },
      { label: 'Gateway source', href: 'https://github.com/Mdehteshamulhaque1/API-Latency-reducer', github: true },
      { label: 'Esone source', href: 'https://github.com/Mdehteshamulhaque1/Test.API', github: true },
    ],
    linkNote: 'Free Render servers sleep, so the first request can take up to a minute.',
    edges: [
      ['esone', 'gw'],
      ['admin', 'gw'],
      ['gw', 'cache'],
      ['cache', 'redis'],
      ['redis', 'answer'],
      ['gw', 'llm', 'miss'],
      ['llm', 'postgres'],
      ['postgres', 'billing'],
      ['postgres', 'analytics'],
    ],
    outcomes: [
      'Repeat questions answered in 1.3 s instead of 4.2 s, at ₹0 model cost',
      'On Kubernetes: 37,349 of 37,349 requests at 150 rps, p95 11.9 ms, autoscaled 2 → 4 pods',
      '288 automated tests, 64 API routes, 12 database migrations',
    ],
    problem:
      'AI apps pay for the same answer again and again and make users wait 4 to 10 seconds for it. They have no defence against bots, provider outages, or users pasting phone numbers into prompts, and nobody can say which user cost how much.',
    approach:
      'Put one gateway in front of the model. Every question passes rate limits, then an exact cache, then a semantic cache. Only a true miss reaches Gemini, under a Redis lock so duplicate questions wait for one answer. Fresh answers are stored, billed to the user, and logged for the dashboard.',
    hardParts: [
      'A semantic cache that never reuses a wrong answer: “population in 2010” must not match “2020”',
      'A cache stampede: 100 people asking the same new question should cause one model call, not 100',
      'Per-user analytics without personal data: telemetry carries only an ID like esone:7',
    ],
    features: [
      'Rule-based Redis response cache',
      'Shared semantic answer cache',
      'Token-bucket rate limits in a Redis Lua script: 60, 300, 1,000 a minute',
      'JWT with a Redis revocation denylist',
      'Admin, operator, and viewer roles',
      'LLM gateway: retries, fallback model, circuit breaker',
      'Guardrails: prompt-injection blocking, PII masking',
      'RAG knowledge base on ChromaDB',
      'Assistant grounded on measured metrics',
      'p50, p95, p99 latency via SQL window functions',
      'JSON logs with a correlation ID on every line',
      'Per-user token billing in rupees',
      'Monitoring another service: telemetry ingest or reverse proxy',
      'Kubernetes: Ingress, autoscaling, health probes',
    ],
    stages: [
      { name: 'Exact cache', detail: 'The question’s hash is looked up in Redis. A hit returns in milliseconds at ₹0.' },
      { name: 'Semantic cache', detail: 'Embedding match at 0.92 similarity, with a lexical fallback. Numbers, dates, and words like “today” must agree.' },
      { name: 'Model', detail: 'Under a Redis lock, Gemini answers from its own knowledge or says UNKNOWN. A fallback model covers outages.' },
      { name: 'Web', detail: 'On UNKNOWN: Wikipedia, then DuckDuckGo and Wikidata, then Brave or Google, trusted domains first.' },
      { name: 'Store and bill', detail: 'Cached for 2 hours (10 minutes if time-sensitive, never if it holds PII). Tokens, latency, and cost are logged; only fresh answers are billed.' },
    ],
    data: [
      'PostgreSQL on Supabase, versioned by 12 Alembic migrations: users, api_logs, answer_logs, ai_request_logs, guardrail_events, cache_rules, end_users, documents',
      'Redis holds cached answers, rate-limit buckets, stampede locks, and the last hour of questions. If it goes down, the gateway fails open',
      'ChromaDB stores document vectors for the RAG knowledge base',
      'Prometheus metrics at /metrics; a 13-page Next.js dashboard reads the rest',
    ],
    apis: [
      { method: 'POST', path: '/api/v1/answers', detail: 'Answer a question through the cache pipeline' },
      { method: 'GET', path: '/api/v1/answers/stats', detail: 'Hit rate, latency, and cost; optional ?end_user=' },
      { method: 'POST', path: '/api/v1/ingest/requests', detail: 'Batched request telemetry from Esone' },
      { method: 'POST', path: '/api/v1/knowledge-base/ask', detail: 'Grounded answer from uploaded documents' },
      { method: 'GET', path: '/metrics', detail: 'Prometheus metrics' },
    ],
    deploy: [
      { part: 'Gateway API', host: 'Render', tech: 'FastAPI in a non-root Docker image, Redis on Render Key Value' },
      { part: 'Admin dashboard', host: 'Vercel', tech: 'Next.js 14, TypeScript, Tailwind, Recharts' },
      { part: 'Esone API', host: 'Render', tech: 'FastAPI with JWT and its own Supabase database' },
      { part: 'Esone web', host: 'Vercel', tech: 'Jinja2 and TypeScript, built to static HTML' },
      { part: 'Gateway cluster', host: 'Kubernetes (k3d)', tech: 'Traefik Ingress, 2 to 4 autoscaled pods, PostgreSQL 16 on a 1 Gi volume, Redis 7' },
    ],
    kubernetes: {
      intro:
        'The gateway also runs on a local Kubernetes cluster (k3d) with PostgreSQL, Redis, a Traefik Ingress, and a Horizontal Pod Autoscaler. It all runs on one laptop, with no cloud account.',
      topology: [
        { name: 'Browser or k6', detail: 'localhost:8085' },
        { name: 'Traefik Ingress', detail: 'routes / to the gateway' },
        { name: 'Gateway pods', detail: '2 to 4, autoscaled at 50% CPU' },
        { name: 'PostgreSQL 16', detail: '1 Gi persistent volume' },
        { name: 'Redis 7', detail: 'cache and rate limits' },
      ],
      test:
        'k6 for 5.5 minutes, ramping to 150 requests a second and holding for 3 minutes, against /api/v1/health. Each request checks the database and Redis and writes one analytics row. Laptop numbers, not production ones.',
      runs: {
        columns: ['Run 1: DB pool 5 + 2', 'Run 2: DB pool 10 + 5'],
        rows: [
          { label: 'Requests completed', values: ['30,474 of 37,349', '37,349 of 37,349'] },
          { label: 'Failed requests', values: ['56, plus uncaught DB failures', '0'] },
          { label: 'Database healthy check', values: ['not checked', '100%'] },
          { label: 'p95 latency', values: ['17.9 ms', '11.9 ms'] },
          { label: 'Max latency', values: ['30.5 s', '0.22 s'] },
          { label: 'Pool timeout errors', values: ['hundreds', '0'] },
          { label: 'Autoscaling', values: ['2 → 4 pods', '2 → 4 → 2 pods'] },
        ],
      },
      story:
        'Run 1 passed the k6 thresholds, but the logs showed the connection pool running out: each request used the database twice, so 7 connections per pod could not keep up at 150 requests a second and some waited 30 seconds. The health endpoint also returned 200 when its database check failed, so I made the test assert “database: healthy”. Raising the pool size in the ConfigMap, with no code change, fixed it.',
      decisions: [
        'Secrets (passwords, JWT key, DB URL) are created with kubectl and never committed; other settings live in a ConfigMap.',
        'Readiness checks /api/v1/health; liveness only checks the port, so a short database outage does not restart every gateway pod. Deleting the Postgres pod left the gateways at 0 restarts, and the data survived on the volume.',
        'Rolling updates bring up one pod at a time, so the migration that runs at startup never runs twice at once.',
        'Pool math: (10 + 5 overflow) × 4 pods = 60 connections, under PostgreSQL’s limit of 100.',
      ],
      screenshots: [
        { src: '/hpa-scaling.png', alt: 'kubectl output listing two gateway pods, Postgres, Redis, the Traefik Ingress, the autoscaler at 2 replicas, and a bound 1 Gi volume', caption: 'Cluster overview: pods, services, Ingress, autoscaler, volume' },
        { src: '/hpa-events.png', alt: 'Autoscaler events: new size 3 and 4 because CPU was above target, then back to 2 when all metrics were below target', caption: 'Autoscaler events: 2 → 3 → 4 → 2 pods' },
        { src: '/k6-summary.png', alt: 'k6 summary: 37,349 requests, 0% failed, p95 11.92 ms, all checks passed', caption: 'k6 run 2: 0 failures, p95 11.92 ms' },
        { src: '/health-ingress.png', alt: 'Browser showing the health endpoint through the Ingress: status, database and Redis all healthy', caption: 'Health through the Ingress: database and Redis healthy' },
      ],
    },
    benchmark: {
      title: 'Measured, uncached versus cached',
      beforeLabel: 'Uncached',
      afterLabel: 'Cached',
      note: 'Answer time: medians of 70 real answers in the production database. Latency and throughput: k6, 10 virtual users for 30 seconds against an endpoint that simulates a 150 ms upstream call.',
      metrics: [
        { label: 'Answer time', unit: 's', before: 4.2, after: 1.3, better: 'lower', delta: '3.3× faster' },
        { label: 'Average latency', unit: 'ms', before: 183, after: 7.5, better: 'lower', delta: '24× faster' },
        { label: 'Throughput', unit: 'rps', before: 35, after: 91, better: 'higher', delta: '2.6× more' },
      ],
    },
    writeup: [
      {
        heading: 'Numbers must agree',
        text: 'Two questions share an answer only if they are semantically close and every number, date, and word like “today” matches. “Population in 2010” never gets the 2020 answer.',
      },
      {
        heading: 'One call per new question',
        text: 'When many people ask the same new question at once, a Redis lock lets one request call the model while the rest wait and read its cached answer.',
      },
      {
        heading: 'Fail open',
        text: 'If Redis goes down, caching and rate limits step aside instead of failing. The app gets slower, but it keeps answering.',
      },
      {
        heading: 'IDs, not identities',
        text: 'Esone’s telemetry carries only an ID such as esone:7, never a name or email, yet the dashboard can still show one user’s activity and charges.',
      },
      {
        heading: 'Real questions, not noise',
        text: 'Of 60 logged requests, only 17 were real questions; the rest were logins and page loads. The dashboard got a separate Real queries section for the ones that matter.',
      },
      {
        heading: 'CORS outermost',
        text: 'CORS wraps every other middleware, so even a 429 rate-limit response reaches the browser with the right headers and a readable “try again in X s”.',
      },
    ],
  },
  {
    id: 'admitone',
    name: 'AdmitOne',
    kind: 'Multi-tenant visitor and gate access platform',
    period: 'Jul to Oct 2026',
    summary:
      'Digitizes visitor registration, host approval, and QR check-in for organizations. Every visit moves through a controlled lifecycle, and every action lands in an audit log.',
    status: 'Live demo',
    stack: ['Django REST Framework', 'PostgreSQL', 'SimpleJWT', 'Supabase', 'Render', 'React + TypeScript'],
    links: [
      { label: 'Open live demo', href: 'https://securegate-frontend.vercel.app/', primary: true },
      { label: 'Source', href: 'https://github.com/Mdehteshamulhaque1/Secure_Gate', github: true },
    ],
    edges: [
      ['visitors', 'signup'],
      ['staff', 'jwt'],
      ['signup', 'lifecycle'],
      ['jwt', 'lifecycle'],
      ['lifecycle', 'pg2'],
      ['lifecycle', 'audit'],
      ['pg2', 'qr'],
      ['audit', 'reports'],
    ],
    outcomes: [
      'Signed QR passes: single use, 120-minute expiry',
      '3-role RBAC with organization-scoped data',
      '240+ automated tests; deployed on Render and Supabase',
    ],
    problem:
      'Paper visitor books and verbal approvals leave no reliable record of who came in, who let them in, or when they left, and a printed pass is easy to copy.',
    approach:
      'Model each visit as a state machine: register, approve, issue QR, verify, check in, check out, audit. A pass is issued only after approval, signed on the server, and marked used in the same transaction that checks the visitor in.',
    hardParts: [
      'Stopping one QR pass from being used twice under concurrent scans',
      'Scoping every query to the acting user’s organization',
      'Locking out brute-force logins (5 failures, 15 minutes) without locking out staff',
    ],
    stages: [
      { name: 'Register', detail: 'Pre-registration or walk-in. Public sign-up is throttled to 10 per minute per IP.' },
      { name: 'Approve', detail: 'A host or admin approves or rejects the pending visit.' },
      { name: 'Issue', detail: 'HMAC-SHA256 signs the visit, organization, and token. The pass expires in 120 minutes.' },
      { name: 'Verify', detail: 'Security scans the pass: signature, unused, unexpired, and the visit in the right state.' },
      { name: 'Check in and out', detail: 'The pass is marked used in the same transaction as the state change, then audited.' },
    ],
    data: [
      'PostgreSQL on Supabase: organizations own buildings, visitors, visits, blacklists, and audit logs',
      'Each visit has one QR pass that stores the signed token, expiry, and usage state',
      'The audit log records action, entity, actor, IP, and timestamp',
      'Argon2 password hashing; rotated refresh tokens are blacklisted',
    ],
    apis: [
      { method: 'POST', path: '/api/visits/register/', detail: 'Pre-register a visitor and a visit' },
      { method: 'POST', path: '/api/visits/{id}/approve/', detail: 'Approve the visit and issue a signed QR' },
      { method: 'POST', path: '/api/visits/{id}/checkin/', detail: 'Check in by QR, single use' },
      { method: 'POST', path: '/api/visits/{id}/checkout/', detail: 'Check out and close the visit' },
      { method: 'GET', path: '/api/reports/export/?period=weekly', detail: 'CSV export for a period' },
    ],
    writeup: [
      {
        heading: 'Why sign the pass',
        text: 'The QR holds only a token and an HMAC signature. Without the server’s key a forged or edited pass fails verification, and a copied pass fails because it is already marked used.',
      },
      {
        heading: 'One tenant never sees another',
        text: 'Querysets, host lists, and building lists are scoped to the user’s organization, and the visit action service checks the actor’s organization again before any state change.',
      },
      {
        heading: 'Hardened and shipped',
        text: 'API throttles (100 an hour anonymous, 1,000 authenticated), HSTS, CSP, and a CORS allowlist. 240+ tests run in GitHub Actions; the API runs on Render, the database on Supabase, and the React app on Vercel.',
      },
    ],
  },
]

export const experience = [
  {
    company: 'Test Yantra Software Solutions (QSpiders)',
    role: 'Python Developer Trainee',
    location: 'New Delhi, India',
    period: 'Mar 2026 to Sep 2026',
    summary: 'Six months of industry training in Python, SQL, and Git, assessed through graded assignments and two shipped projects.',
    work: [
      'Covered Python in depth: OOP, decorators, generators, exception handling, file handling, and multi-threading.',
      'Wrote SQL across 15+ assignments: joins, sub-queries, views, normalization, DDL, DML, DCL, and TCL.',
      'Built two projects, a Flask web application and an AI-powered reel generator, with HTML, CSS, JavaScript, and Bootstrap.',
      'Practiced Django: MVT architecture, models, form validation, CRUD, authentication, and sessions.',
      'Worked with 5+ peers on Git feature branches to deliver tasks on schedule.',
    ],
    tools: ['Python', 'SQL', 'Flask', 'Django', 'Git'],
  },
]

export const recognition = [
  {
    title: 'AMD AI Premier League, IIT Delhi',
    meta: 'Track 1',
    detail: 'Built an LLM-based question-answering agent with prompt engineering, competing among 170+ teams from across India.',
  },
  {
    title: '100+ LeetCode problems',
    meta: 'Python',
    detail: 'Data structures, algorithms, and problem solving.',
  },
  {
    title: 'Certifications',
    meta: 'QSpiders, LinkedIn Learning, NIIT',
    detail: 'Python and SQL Professional Course; AI in Fintech Essential Training; Cyber Awareness; AI Basics.',
  },
]

/* ------------------------------------------------------------------
   AI engineering. The model-facing layer of API Optimizer, written as
   a system rather than a list of libraries. Every number below is
   already measured in the case study above.
   ------------------------------------------------------------------ */
export const aiEngineering = {
  role: 'LLM systems · Retrieval · Guardrails',
  lede:
    'The AI work is not a wrapper around a model call. It is a gateway with a semantic cache, retrieval, guardrails, and a bill for every token — built and measured like any other backend system.',
  stats: [
    { value: '3.3×', label: 'faster on a repeat question' },
    { value: '₹0', label: 'model cost on a cache hit' },
    { value: '0.92', label: 'similarity gate, with number and date checks' },
    { value: '1 call', label: 'for 100 identical new questions' },
  ],
  stages: [
    {
      id: 'guard',
      n: '01',
      name: 'Guardrails',
      detail:
        'Prompt-injection patterns are rejected and personal data is masked before anything reaches a model. A question holding a phone number is never written to a cache.',
      tech: ['Injection blocking', 'PII masking'],
      example: '“call me on 98…” → masked before storage',
    },
    {
      id: 'exact',
      n: '02',
      name: 'Exact cache',
      detail:
        'A hash of the question is checked in Redis first. A hit returns in milliseconds at zero model cost. This is where the 4.2 s to 1.3 s median comes from.',
      tech: ['Redis', 'Question hash'],
      example: 'Repeat question → 1.3 s, ₹0',
    },
    {
      id: 'semantic',
      n: '03',
      name: 'Semantic cache',
      detail:
        'An embedding match at 0.92 similarity reuses an answer only when numbers, dates, and time words agree. A lexical fallback covers cases the embedding is unsure about.',
      tech: ['Embeddings', 'ChromaDB'],
      example: '“population in 2010” ≠ “population in 2020”',
    },
    {
      id: 'model',
      n: '04',
      name: 'Model',
      detail:
        'A true miss calls Gemini under a Redis lock, so a stampede of identical questions causes one call. Retries, a fallback model, and a circuit breaker cover outages.',
      tech: ['Google Gemini', 'Redis lock', 'Fallback'],
      example: '100 identical new questions → 1 call',
    },
    {
      id: 'web',
      n: '05',
      name: 'Web and RAG',
      detail:
        'On UNKNOWN, the gateway walks Wikipedia, then DuckDuckGo and Wikidata, then Brave or Google, trusted domains first. Uploaded documents answer through a ChromaDB knowledge base.',
      tech: ['Web fallback', 'RAG', 'ChromaDB'],
      example: 'UNKNOWN → sources → grounded answer',
    },
    {
      id: 'serve',
      n: '06',
      name: 'Serve and bill',
      detail:
        'Answers live for 2 hours, 10 minutes if time-sensitive, and never if they contain PII. Tokens, latency, and rupee cost are logged against an ID such as esone:7, never an identity.',
      tech: ['Per-user billing', 'Telemetry'],
      example: 'esone:7 → cost, p50 / p95 / p99',
    },
  ],
  capabilities: [
    {
      icon: 'Cpu',
      title: 'LLM gateway',
      body: 'One entry point for every model call: routing, retries, a fallback model, and a circuit breaker. Swapping providers later is a config change, not a rewrite.',
      tags: ['Routing', 'Resilience'],
      metric: '64 API routes',
    },
    {
      icon: 'Layers',
      title: 'Semantic caching',
      body: 'Exact and embedding caches in front of the model, with hard rules so numbers and dates can never be answered from a near-miss question.',
      tags: ['Redis', 'ChromaDB'],
      metric: '3.3× faster',
    },
    {
      icon: 'BookOpen',
      title: 'RAG knowledge base',
      body: 'Documents are embedded, stored, and retrieved to ground answers in measured facts instead of model recall. An assistant answers from the same numbers.',
      tags: ['Retrieval', 'Grounding'],
      metric: '8 data models',
    },
    {
      icon: 'Shield',
      title: 'Guardrails',
      body: 'Injection blocking, PII masking, and a cache policy that refuses to keep personal data. Safety is a step in the pipeline, not a hope.',
      tags: ['Privacy', 'Prompt safety'],
      metric: '0 PII cached',
    },
    {
      icon: 'Terminal',
      title: 'Prompt engineering',
      body: 'Prompts designed to say UNKNOWN when evidence is missing, validated against real questions and judged in competition with 170+ teams.',
      tags: ['Evaluation', 'AMD AI League'],
      metric: '170+ teams',
    },
    {
      icon: 'Activity',
      title: 'Evaluation',
      body: 'Latency percentiles, hit rate, token cost, and real-versus-noise telemetry are measured in production data and covered by automated tests.',
      tags: ['Observability', 'pytest'],
      metric: '288 tests',
    },
  ],
  trace: {
    note: 'Illustrative replay of the real pipeline in API Optimizer. Timings shown are the measured medians, not a live model call.',
    modes: [
      {
        id: 'hit',
        label: 'Repeat question',
        question: 'What was the median answer time after caching?',
        outcome: 'Cache hit · 1.3 s · ₹0 model cost',
        path: ['guard', 'exact', 'serve'],
        notes: {
          guard: 'Clean question, nothing personal to mask.',
          exact: 'Hash found in Redis. No model call.',
          serve: 'Stored answer returned, cost logged as ₹0.',
        },
      },
      {
        id: 'miss',
        label: 'New question',
        question: 'What is the Gemini token price today?',
        outcome: 'Model + web · 4.2 s · billed to esone:7',
        path: ['guard', 'exact', 'semantic', 'model', 'web', 'serve'],
        notes: {
          guard: 'Time word “today” is kept for the freshness check.',
          exact: 'No hash match.',
          semantic: 'No safe match: time-sensitive words must agree.',
          model: 'Redis lock taken. Gemini answers under the lock.',
          web: 'UNKNOWN triggers trusted-domain web fallback.',
          serve: 'Fresh answer cached for 10 minutes, then billed.',
        },
      },
    ],
  },
}
