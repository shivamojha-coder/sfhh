# ReSearch AI — Complete Page & Feature Guide

> **13 Pages** | **Next.js 16 + FastAPI** | **Built for Phantasia 3.0 Hackathon**

---

## 🔀 Route Map

| # | Route | Page | Auth Required |
|---|-------|------|:---:|
| 1 | `/` | Landing Page | No |
| 2 | `/login` | Login | No |
| 3 | `/signup` | Signup | No |
| 4 | `/dashboard` | Dashboard (Library + Upload) | Optional |
| 5 | `/dashboard/compare` | Multi-Paper Comparison | Optional |
| 6 | `/dashboard/lit-review` | Literature Review Generator | Optional |
| 7 | `/dashboard/status` | Living Document Status | Optional |
| 8 | `/dashboard/settings` | User Settings | Optional |
| 9 | `/paper/:id` | Interactive Paper Viewer + AI Chat | Optional |
| 10 | `/workflow/:id` | Workflow DAG Visualization | Optional |

---

## 1. Landing Page — `/`

**File:** `frontend/src/app/page.tsx`

### Sections & Content

| Section | Content |
|---------|---------|
| **Navbar** | Sticky top bar — Logo, nav anchors (Problem, Features, How It Works, Demo Papers), "Sign in" link, "Get Started" button |
| **Hero** | Headline: *"Turn Research Papers into Reproducible Intelligence"*, subtitle, "Upload Paper" + "Try Demo Papers" CTAs, animated badge: *"Built for Phantasia 3.0 Hackathon"* |
| **Problem vs Solution** | Side-by-side cards — 5 pain points (red icons) vs 5 solutions (green icons) |
| **Key Capabilities** | 5 feature cards: Multi-Agent Research Chat, Real-Time Citation Validation, Workflow Visualization, Research Gap Discovery, Literature Review Generator |
| **How It Works** | 3-step pipeline: Upload Paper → AI Extracts & Analyzes → Interact with Insights |
| **Demo Papers** | 4 preloaded paper cards (Attention Is All You Need, BERT, GPT-3, InstructGPT) — each links to `/paper/demo-{n}` |
| **Target Users** | 3 persona cards: Undergraduate, PhD Researcher, Industry Professional |
| **Final CTA** | "Ready to Transform How You Read Research?" with signup button |
| **Footer** | 4-column layout — Product links, Resources, Team info |

**API Calls:** None (fully static)

---

## 2. Login Page — `/login`

**File:** `frontend/src/app/login/page.tsx`

### Features

- ReSearch AI logo + "Welcome back" heading
- **Email** input field (required, email type)
- **Password** input field (required, min 8 chars)
- Error display — red bordered banner with error message
- Loading state — button shows "Signing in…"
- On success → redirects to `/dashboard`
- Footer link → "Don't have an account? **Create one**" → `/signup`

**API Calls:** `POST /api/auth/login` — sends `{ email, password }`, receives JWT token + user object

---

## 3. Signup Page — `/signup`

**File:** `frontend/src/app/signup/page.tsx`

### Features

- ReSearch AI logo + "Create your account" heading
- **Full Name** input (optional)
- **Username** input (required, min 3 chars)
- **Email** input (required, email type)
- **Password** input (required, min 8 chars, helper text: "Minimum 8 characters")
- **Confirm Password** input (required, must match)
- Client-side validation: password match, length checks
- Error display + loading state ("Creating account…")
- On success → redirects to `/dashboard`
- Footer link → "Already have an account? **Sign in**" → `/login`

**API Calls:** `POST /api/auth/signup` — sends `{ email, username, password, full_name }`, receives JWT token + user object

---

## 4. Dashboard — `/dashboard`

**File:** `frontend/src/app/dashboard/page.tsx`

### Layout

Wrapped in Dashboard Layout sidebar (see below).

### Tabs

#### Tab 1: Library (default)

| Feature | Description |
|---------|-------------|
| Search bar | Filter papers by title, authors, tags |
| Stats row | Total papers count, Ready papers count |
| Paper grid | Cards showing: title, authors, status badge (Ready/Processing/Failed), tags, time ago, file size |
| Card actions | Fork icon, share icon |
| Click action | Navigate to `/paper/{id}` |
| Empty state | "No papers match your search" |

#### Tab 2: Upload

| Feature | Description |
|---------|-------------|
| Drag & drop zone | Accepts `.pdf` files up to 50MB, click or drag |
| File preview | Shows selected file name + size |
| Start Pipeline button | Sends PDF to backend |
| Processing pipeline | 5-stage progress tracker: Upload → Text Extraction → Chunking & Embedding → Vector Indexing → Ready |
| Progress bar | Animated blue bar showing completion % |
| Success state | "View Analysis & Chat" button → `/paper/{id}` |
| Error state | Red error message with details |

**API Calls:** `POST /api/upload` — FormData with PDF file. Returns `{ paper_id, workflow_id, message }`

---

## 5. Dashboard Layout (Sidebar)

**File:** `frontend/src/app/dashboard/layout.tsx`

### Sidebar Navigation (w-64, fixed left)

| Nav Item | Route | Icon |
|----------|-------|------|
| Library | `/dashboard` | Library |
| Workflows | `/dashboard#workflows` | GitBranch |
| Compare Papers | `/dashboard/compare` | GitCompare |
| Lit Review | `/dashboard/lit-review` | BookOpenCheck |
| Status | `/dashboard/status` | ShieldCheck |
| Settings | `/dashboard/settings` | Settings |

### User Navigation (bottom of sidebar)

| State | Display |
|-------|---------|
| Loading | Skeleton pulse animation |
| Not logged in | Blue "Sign in" button → `/login` |
| Logged in | Avatar (first letter), display name, email, red "Sign out" button |

---

## 6. Compare Papers — `/dashboard/compare`

**File:** `frontend/src/app/dashboard/compare/page.tsx`

### Features

| Feature | Description |
|---------|-------------|
| Paper slots | 3 dropdown selectors to choose papers |
| Remove paper | X button per slot to deselect |
| Run Analysis | Button (requires ≥2 papers selected) |
| Loading state | Animated spinner + "Cross-Referencing Methodologies" message |
| Results table | Comparison across 5 aspects as rows, papers as columns |
| Aspects compared | Objective, Dataset, Method, Results, Limitations |
| Export | "Export CSV" button |
| Empty state | "Select at least two papers from the dropdowns above to begin comparison" |

**API Calls:** `POST /api/compare` — sends `{ paper_ids: string[] }` (currently uses mock data with simulated delay)

---

## 7. Literature Review — `/dashboard/lit-review`

**File:** `frontend/src/app/dashboard/lit-review/page.tsx`

### Layout: Split Panel (1/3 left, 2/3 right)

#### Left Panel — Inputs

| Feature | Description |
|---------|-------------|
| Topic textarea | Research question or topic input |
| Paper selection | Checkboxes for available papers (3 mock papers) |
| Generate button | Requires topic + ≥1 paper selected |

#### Right Panel — Output

| State | Display |
|-------|---------|
| Empty | "Awaiting Synthesis Context" placeholder |
| Loading | Skeleton lines + "Processing Document Indices" |
| Generated | Academic-styled white card with serif font, inline citations highlighted in emerald green, "Copy" + "Export Word" buttons |

**API Calls:** `POST /api/lit-review` — sends `{ paper_ids, topic }` (currently uses mock data)

---

## 8. Living Document Status — `/dashboard/status`

**File:** `frontend/src/app/dashboard/status/page.tsx`

### Features

| Feature | Description |
|---------|-------------|
| Summary cards | 4 stat cards: Monitored Papers, Clean Status, Corrections Found, Retractions |
| Search bar | Filter papers by name |
| Paper list | 4 monitored papers as expandable accordion rows |
| Status badges | CLEAN (green), CONCERN (yellow), RETRACTED (red) with shield icons |
| Expanded details | Total citations (with weekly delta), retraction status, corrections count |
| Correction history | Timestamped list of corrections (if any) |
| Event timeline | Recent events with timestamps |
| Actions | "Re-check Now" button, "View on Retraction Watch" link |
| Last checked | Time display per paper + monitoring bell icon |

**API Calls:** None (mock monitoring data)

---

## 9. User Settings — `/dashboard/settings`

**File:** `frontend/src/app/dashboard/settings/page.tsx`

### Setting Groups

| Group | Controls |
|-------|----------|
| **Profile** | Display Name input, Email input, Researcher Role selector (Undergraduate / PhD / Postdoc / Professor / Industry) |
| **AI Preferences** | Technical Depth (Beginner / Intermediate / Expert), Auto-Summarize on Upload toggle |
| **Citation Format** | APA 7th / MLA 9th / Chicago / IEEE / BibTeX radio selectors |
| **Appearance** | Dark / Light theme toggle switch |
| **Notifications** | Email Notifications toggle, Retraction Alerts toggle |
| **Save** | "Save Settings" button → shows "Saved!" feedback for 2 seconds |

**Note:** Settings stored locally (client-side) for hackathon demo.

**API Calls:** None (localStorage only)

---

## 10. Interactive Paper Viewer — `/paper/:id`

**File:** `frontend/src/app/paper/[id]/page.tsx`

### Top Navigation Bar

- Back arrow → `/dashboard`
- Breadcrumb: Library / Paper Title (dynamic from ID)
- "98% Validated" green badge
- "View Pipeline" button → `/workflow/{id}`
- User avatar icon

### Split Layout (55% PDF / 45% AI Console)

#### Left: PDF Viewer

| Feature | Description |
|---------|-------------|
| Toolbar | Zoom in/out, page navigation (Page X of Y), download, print buttons |
| PDF render | Simulated display of "Attention Is All You Need" paper content |
| Citation highlights | Blue highlighted inline citations (clickable) |
| Annotation highlights | Yellow highlighted annotated passages |
| Figure placeholder | Gray placeholder for Figure 1 |

#### Right: AI Console — 4 Tabs

##### Tab 1: Chat

| Feature | Description |
|---------|-------------|
| Agent selector | Dropdown: Auto Router / Summarizer / Fact-Checker / Critic / Gap Finder |
| Message stream | Alternating user/agent messages with agent labels and verification blocks |
| Page references | Clickable "See page X" links within responses |
| Tag chips | Topic tags on agent responses |
| Message input | Textarea with Enter-to-send, "Ask anything…" placeholder |

##### Tab 2: Citations

| Feature | Description |
|---------|-------------|
| Citation cards | 4 mock claims with validation status |
| Per card | Claim text, evidence quote, page reference, confidence score (color-coded bar), Verified/Unverified badge |
| Retraction flag | Warning icon if retraction notice exists |

##### Tab 3: Gaps

| Feature | Description |
|---------|-------------|
| Gap cards | 5 research gap cards |
| Per card | Title, description paragraph, relevance badge (High = red, Medium = yellow), feasibility rating, suggested research direction |

##### Tab 4: Workflow

| Feature | Description |
|---------|-------------|
| Pipeline steps | 7 stages: PDF Upload → Text Extraction → Chunking → Embedding → Summarization → Citation Check → Ready |
| Per step | Status indicator (✓/spinner/pending), timing, detail text |
| Full View button | Links to `/workflow/{id}` |

**API Calls:** `POST /api/query` (mock — simulates agent response with `setTimeout`)

---

## 11. Workflow DAG Viewer — `/workflow/:id`

**File:** `frontend/src/app/workflow/[id]/page.tsx`

### Features

| Feature | Description |
|---------|-------------|
| **Top bar** | Logo, "Papers" + "Workflows" nav links |
| **DAG Canvas** | Interactive React Flow graph with zoom, pan, fit-to-view |
| **Nodes (5)** | PDF Upload (green, completed) → Extract & Embed (blue, processing) → Summarizer Agent (purple, pending) + Citation Agent (purple, pending) → Validation (yellow, pending) |
| **Edges** | Animated edge between Upload→Process, static dashed edges for pending connections |
| **MiniMap** | Color-coded mini map of nodes (bottom-right) |
| **Grid background** | Subtle dot grid |
| **Overlay toolbar** | "Back to Paper" link (dynamic), paper title, workflow status (Running / 2m ago / ID), "Run Workflow" button + options |
| **Node click sidebar** | 360px right panel showing: node icon, node ID, status badge, duration, live logs (timestamped INFO/DEBUG entries), "View Raw Output" button, closable with X |

**Key Library:** `@xyflow/react` (React Flow)

**API Calls:** `GET /api/workflow/{paper_id}` (mock — uses hardcoded demo data)

---

## 🔐 Authentication System

### Backend Endpoints (FastAPI)

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/auth/signup` | POST | Register new user (email, username, password, full_name) → returns JWT |
| `/api/auth/login` | POST | Authenticate (email, password) → returns JWT |
| `/api/auth/me` | GET | Get current user profile (requires Bearer token) |

### Security

- **Password hashing**: bcrypt (direct, not passlib)
- **Token**: JWT HS256, 24-hour expiry
- **Storage**: SQLite `users` table (email unique + indexed, username unique + indexed)
- **Frontend**: Token persisted in localStorage, validated on mount via `/api/auth/me`

---

## 📡 Backend API Endpoints (FastAPI)

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/` | GET | Health check |
| `/api/auth/signup` | POST | User registration |
| `/api/auth/login` | POST | User authentication |
| `/api/auth/me` | GET | Current user profile |
| `/api/upload` | POST | Upload PDF paper (multipart) |
| `/api/papers` | GET | List all papers |
| `/api/papers/{paper_id}` | GET | Get single paper |
| `/api/workflow/{paper_id}` | GET | Get workflow for paper |
| `/api/query` | POST | RAG query with agent routing |
| `/api/compare` | POST | Compare multiple papers |
| `/api/lit-review` | POST | Generate literature review |
| `/api/gap-find` | POST | Find research gaps |
| `/api/validate` | POST | Validate a claim |

---

## 🧩 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 16.1.6, React 19, TypeScript, Tailwind CSS 4 |
| UI Components | shadcn/ui (new-york), Lucide React icons |
| Graphs | @xyflow/react (React Flow) |
| Animation | Framer Motion |
| State | Zustand, React Context (auth) |
| Backend | FastAPI, Uvicorn |
| Database | SQLAlchemy + SQLite |
| AI | LangChain + OpenAI GPT-4 Turbo |
| Embeddings | OpenAI text-embedding-3-small (1536 dims) |
| Vector Store | Pinecone (Serverless) |
| PDF Processing | PyMuPDF (fitz) |
| Auth | bcrypt + python-jose (JWT) |
