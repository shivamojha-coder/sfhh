import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

const features = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 6V2H8"/><path d="m8 18-4 4V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2Z"/><path d="M2 12h2"/><path d="M9 11v2"/><path d="M15 11v2"/><path d="M12 15v2"/></svg>
    ),
    title: "Multi-Agent Research Chat",
    description: "Converse with specialized AI agents — Summarizer, Fact-Checker, Critic, and Gap Finder — each grounded in your paper's content.",
    color: "indigo",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
    ),
    title: "Real-Time Citation Validation",
    description: "Every claim is cross-referenced against source text with confidence scores and evidence chains. No more blind trust.",
    color: "teal",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/></svg>
    ),
    title: "Workflow Visualization",
    description: "See the entire research analysis pipeline as an interactive DAG. Inspect each node, replay steps, and track reproducibility.",
    color: "violet",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M11 8v6"/><path d="M8 11h6"/></svg>
    ),
    title: "Research Gap Discovery",
    description: "Automatically identifies open problems, unexplored directions, and improvement opportunities with feasibility ratings.",
    color: "amber",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
    ),
    title: "Literature Review Generator",
    description: "Synthesize findings across multiple papers into coherent academic narratives with inline citations, ready for export.",
    color: "rose",
  },
];

const demoPapers = [
  {
    title: "Attention Is All You Need",
    authors: "Vaswani et al., 2017",
    category: "NLP / Deep Learning",
    tags: ["Transformer", "Self-Attention", "Seq2Seq"],
  },
  {
    title: "BERT: Pre-training of Deep Bidirectional Transformers",
    authors: "Devlin et al., 2018",
    category: "NLP / Pre-training",
    tags: ["Masked LM", "Fine-tuning", "NLU"],
  },
  {
    title: "Language Models are Few-Shot Learners",
    authors: "Brown et al., 2020",
    category: "Large Language Models",
    tags: ["GPT-3", "In-Context Learning", "Scaling"],
  },
  {
    title: "Training Language Models to Follow Instructions",
    authors: "Ouyang et al., 2022",
    category: "Alignment / RLHF",
    tags: ["InstructGPT", "RLHF", "Safety"],
  },
];

const colorMap: Record<string, string> = {
  indigo: "text-indigo-600 bg-indigo-50 border-indigo-100 dark:text-indigo-400 dark:bg-indigo-500/10 dark:border-indigo-500/20",
  teal: "text-teal-600 bg-teal-50 border-teal-100 dark:text-teal-400 dark:bg-teal-500/10 dark:border-teal-500/20",
  violet: "text-violet-600 bg-violet-50 border-violet-100 dark:text-violet-400 dark:bg-violet-500/10 dark:border-violet-500/20",
  amber: "text-amber-600 bg-amber-50 border-amber-100 dark:text-amber-400 dark:bg-amber-500/10 dark:border-amber-500/20",
  rose: "text-rose-600 bg-rose-50 border-rose-100 dark:text-rose-400 dark:bg-rose-500/10 dark:border-rose-500/20",
};

export default function Home() {
  return (
    <div className="bg-white dark:bg-slate-950 text-gray-900 dark:text-gray-100 font-sans min-h-screen antialiased overflow-x-hidden">
      {/* Navbar */}
      <header className="sticky top-0 z-50 w-full bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border-b border-gray-100 dark:border-slate-800">
        <div className="container mx-auto fluid-px h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex items-center justify-center size-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-200 dark:shadow-indigo-900/50">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M10 2v7.31"/><path d="M14 9.3V1.99"/><path d="M8.5 2h7"/><path d="M14 9.3a6.5 6.5 0 1 1-4 0"/><line x1="5.52" x2="18.48" y1="16" y2="16"/></svg>
            </div>
            <h2 className="text-lg font-bold tracking-tight text-gray-900 dark:text-white">ReSearch AI</h2>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <a className="text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors" href="#problem">Problem</a>
            <a className="text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors" href="#features">Features</a>
            <a className="text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors" href="#workflow">How It Works</a>
            <a className="text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors" href="#demo">Demo Papers</a>
          </nav>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link className="hidden sm:flex text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors" href="/login">Sign in</Link>
            <Link href="/signup">
              <Button className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-semibold rounded-xl shadow-md shadow-indigo-200/50 dark:shadow-indigo-900/30 transition-all px-5">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* ===== SECTION 1: Hero ===== */}
        <section className="relative pt-20 pb-16 md:pt-28 md:pb-24 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-100/60 dark:bg-indigo-900/30 rounded-full blur-[120px]"></div>
            <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-violet-100/50 dark:bg-violet-900/20 rounded-full blur-[100px]"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-r from-indigo-50 to-violet-50 dark:from-indigo-950/50 dark:to-violet-950/50 rounded-full blur-[80px] opacity-60"></div>
          </div>

          <div className="container mx-auto fluid-px relative z-10 flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 text-xs font-semibold mb-8 border border-indigo-100 dark:border-indigo-500/20 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-600"></span>
              </span>
              Built for Phantasia 3.0 Hackathon
            </div>

            <h1 className="fluid-h1 font-extrabold tracking-tight mb-6 max-w-4xl">
              Turn Research Papers into{" "}
              <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 bg-clip-text text-transparent">Reproducible Intelligence</span>
            </h1>

            <p className="text-gray-500 dark:text-gray-400 fluid-text max-w-2xl mb-4 leading-relaxed">
              Upload any scientific paper and interact with it through AI agents that summarize, validate, critique, and discover new research directions.
            </p>

            <div className="flex items-center gap-4 text-xs text-gray-400 dark:text-gray-500 mb-10">
              <span>No sign-up required for demo</span>
              <span className="text-gray-300 dark:text-gray-600">|</span>
              <span>Supports academic PDFs up to 50MB</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full justify-center">
              <Link href="/signup">
                <Button className="h-12 px-8 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-semibold text-base transition-all shadow-lg shadow-indigo-200/50 dark:shadow-indigo-900/30 hover:shadow-xl hover:shadow-indigo-300/40 dark:hover:shadow-indigo-900/40 flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>
                  Upload Paper
                </Button>
              </Link>
              <Link href="#demo">
                <Button variant="outline" className="h-12 px-8 rounded-xl border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-gray-50 dark:hover:bg-slate-800 text-gray-700 dark:text-gray-300 font-semibold text-base transition-all shadow-sm flex items-center justify-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 2v7.31"/><path d="M14 9.3V1.99"/><path d="M8.5 2h7"/><path d="M14 9.3a6.5 6.5 0 1 1-4 0"/><line x1="5.52" x2="18.48" y1="16" y2="16"/></svg>
                  Try Demo Papers
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* ===== SECTION 2: Problem to Solution ===== */}
        <section className="py-20 bg-gray-50/80 dark:bg-slate-900/50" id="problem">
          <div className="container mx-auto fluid-px">
            <div className="grid md:grid-cols-2 gap-8 items-stretch max-w-5xl mx-auto">
              <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-red-100 dark:border-red-500/20 shadow-sm">
                <div className="flex items-center gap-2.5 mb-6">
                  <div className="size-9 rounded-xl bg-red-50 dark:bg-red-500/10 flex items-center justify-center text-red-500">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>
                  </div>
                  <h3 className="text-red-600 font-bold text-sm uppercase tracking-wider">The Problem</h3>
                </div>
                <p className="fluid-h3 font-bold text-gray-900 dark:text-white mb-4">Research is slow, fragmented, and difficult to verify.</p>
                <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                  <li className="flex items-start gap-2"><span className="text-red-400 mt-0.5 font-bold">&#x2717;</span> Cognitive overload — papers are dense and time-consuming</li>
                  <li className="flex items-start gap-2"><span className="text-red-400 mt-0.5 font-bold">&#x2717;</span> Verification difficulty — claims rarely checked against sources</li>
                  <li className="flex items-start gap-2"><span className="text-red-400 mt-0.5 font-bold">&#x2717;</span> Irreproducibility crisis — methods often unclear or incomplete</li>
                  <li className="flex items-start gap-2"><span className="text-red-400 mt-0.5 font-bold">&#x2717;</span> Fragmented tooling — reading, analysis, citations all separate</li>
                  <li className="flex items-start gap-2"><span className="text-red-400 mt-0.5 font-bold">&#x2717;</span> Static documents — PDFs cannot be interacted with</li>
                </ul>
              </div>

              <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-emerald-100 dark:border-emerald-500/20 shadow-sm">
                <div className="flex items-center gap-2.5 mb-6">
                  <div className="size-9 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                  </div>
                  <h3 className="text-emerald-600 font-bold text-sm uppercase tracking-wider">The Solution</h3>
                </div>
                <p className="fluid-h3 font-bold text-gray-900 dark:text-white mb-4">ReSearch transforms static PDFs into living, executable research workflows.</p>
                <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                  <li className="flex items-start gap-2"><span className="text-emerald-500 mt-0.5 font-bold">&#x2713;</span> Queried conversationally with multi-agent AI</li>
                  <li className="flex items-start gap-2"><span className="text-emerald-500 mt-0.5 font-bold">&#x2713;</span> Fact-checked in real time against source text</li>
                  <li className="flex items-start gap-2"><span className="text-emerald-500 mt-0.5 font-bold">&#x2713;</span> Explored through visual DAG workflows</li>
                  <li className="flex items-start gap-2"><span className="text-emerald-500 mt-0.5 font-bold">&#x2713;</span> Compared across multiple papers</li>
                  <li className="flex items-start gap-2"><span className="text-emerald-500 mt-0.5 font-bold">&#x2713;</span> Extended via suggested research directions</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ===== SECTION 3: Key Capabilities ===== */}
        <section className="py-20" id="features">
          <div className="container mx-auto fluid-px">
            <div className="text-center mb-14">
              <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider mb-2">Key Capabilities</p>
              <h2 className="fluid-h2 font-extrabold tracking-tight mb-4 text-gray-900 dark:text-white">Advanced Research Tools</h2>
              <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto fluid-text">We don&apos;t just read research. We reconstruct it — with agent-based analysis, grounded responses, and evidence-backed outputs.</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
              {features.map((f, i) => (
                <div
                  key={i}
                  className="group p-6 rounded-2xl border border-gray-100 dark:border-slate-800 bg-white dark:bg-slate-900 hover:shadow-lg hover:shadow-gray-100/80 dark:hover:shadow-slate-900/50 hover:border-gray-200 dark:hover:border-slate-700 transition-all duration-300"
                >
                  <div className={`size-12 rounded-xl border flex items-center justify-center mb-5 ${colorMap[f.color]}`}>
                    {f.icon}
                  </div>
                  <h3 className="text-base font-bold mb-2 text-gray-900 dark:text-white">{f.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{f.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== SECTION 4: How It Works ===== */}
        <section className="py-20 bg-gradient-to-b from-gray-50/50 to-white dark:from-slate-900/50 dark:to-slate-950" id="workflow">
          <div className="container mx-auto fluid-px">
            <div className="text-center mb-14">
              <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider mb-2">Workflow</p>
              <h2 className="fluid-h2 font-extrabold tracking-tight mb-4 text-gray-900 dark:text-white">How It Works</h2>
              <p className="text-gray-500 dark:text-gray-400">From raw PDF to validated insight in three simple steps</p>
            </div>

            <div className="relative max-w-4xl mx-auto">
              <div className="hidden md:block absolute top-12 left-[16.5%] w-[67%] h-0.5 bg-gradient-to-r from-indigo-200 via-violet-200 to-emerald-200 dark:from-indigo-800 dark:via-violet-800 dark:to-emerald-800 z-0"></div>

              <div className="grid md:grid-cols-3 gap-10 relative z-10">
                {[
                  {
                    step: "01",
                    title: "Upload Paper",
                    desc: "Drag-and-drop your scientific PDF. We accept papers up to 50MB.",
                    color: "indigo",
                    icon: (<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>),
                  },
                  {
                    step: "02",
                    title: "AI Extracts & Analyzes",
                    desc: "Text extraction, chunking, embedding generation, and vector indexing — all automated.",
                    color: "violet",
                    icon: (<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a4 4 0 0 0-4 4v1H6a2 2 0 0 0-2 2v2c0 .6.4 1 1 1h14c.6 0 1-.4 1-1V9a2 2 0 0 0-2-2h-2V6a4 4 0 0 0-4-4Z"/><path d="M9 22v-4"/><path d="M15 22v-4"/><path d="M5 12v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"/></svg>),
                  },
                  {
                    step: "03",
                    title: "Interact with Insights",
                    desc: "Ask questions, validate claims, discover gaps, and export reproducible workflows.",
                    color: "emerald",
                    icon: (<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>),
                  },
                ].map((s, i) => (
                  <div key={i} className="flex flex-col items-center text-center">
                    <div className={`size-24 rounded-2xl flex items-center justify-center mb-6 shadow-lg ${
                      s.color === 'indigo' ? 'bg-gradient-to-br from-indigo-500 to-indigo-600 text-white shadow-indigo-200/50' :
                      s.color === 'violet' ? 'bg-gradient-to-br from-violet-500 to-violet-600 text-white shadow-violet-200/50' :
                      'bg-gradient-to-br from-emerald-500 to-emerald-600 text-white shadow-emerald-200/50'
                    }`}>
                      {s.icon}
                    </div>
                    <p className="text-xs font-mono text-gray-400 dark:text-gray-500 mb-2 font-semibold">{s.step}</p>
                    <h3 className="text-lg font-bold mb-2 text-gray-900 dark:text-white">{s.title}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===== SECTION 5: Demo Papers ===== */}
        <section className="py-20" id="demo">
          <div className="container mx-auto fluid-px">
            <div className="text-center mb-14">
              <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider mb-2">Explore</p>
              <h2 className="fluid-h2 font-extrabold tracking-tight mb-4 text-gray-900 dark:text-white">Try Demo Papers</h2>
              <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">Preloaded datasets for instant exploration. No upload required — jump straight into analysis.</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto">
              {demoPapers.map((paper, i) => (
                <Link href={`/paper/demo-${i + 1}`} key={i}>
                  <div className="group h-full p-6 rounded-2xl border border-gray-100 dark:border-slate-800 bg-white dark:bg-slate-900 hover:shadow-xl hover:shadow-indigo-50/80 dark:hover:shadow-indigo-900/20 hover:border-indigo-100 dark:hover:border-indigo-500/30 transition-all duration-300 cursor-pointer">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="size-10 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-100 dark:border-indigo-500/20 flex items-center justify-center text-indigo-500">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-500/20 font-semibold">READY</span>
                    </div>
                    <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-2">{paper.title}</h3>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mb-4">{paper.authors}</p>
                    <p className="text-[11px] text-gray-400 dark:text-gray-500 mb-3">{paper.category}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {paper.tags.map((tag) => (
                        <span key={tag} className="text-[10px] px-2 py-0.5 rounded-md bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-slate-700 text-gray-500 dark:text-gray-400">{tag}</span>
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ===== SECTION 6: Target Users ===== */}
        <section className="py-20 bg-gray-50/80 dark:bg-slate-900/50">
          <div className="container mx-auto px-6">
            <div className="text-center mb-14">
              <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider mb-2">Audience</p>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 text-gray-900 dark:text-white">Built For Researchers</h2>
              <p className="text-gray-500 dark:text-gray-400">Whether you&apos;re an undergrad, PhD candidate, or industry professional</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {[
                { emoji: "🎓", role: "Undergraduate Student", needs: "Simplified explanations, understanding basics, preparing assignments", focus: "Summarizer agent, role-aware depth control" },
                { emoji: "🧪", role: "PhD Researcher", needs: "Deep technical insights, methodology gaps, literature reviews", focus: "Critic agent, gap finder, comparison engine" },
                { emoji: "🏭", role: "Industry Professional", needs: "Practical implications, feasibility analysis, application potential", focus: "Fact checker, workflow export, reproducibility" },
              ].map((persona, i) => (
                <div key={i} className="p-7 rounded-2xl border border-gray-100 dark:border-slate-800 bg-white dark:bg-slate-900 text-center shadow-sm hover:shadow-md transition-shadow duration-300">
                  <div className="text-4xl mb-4">{persona.emoji}</div>
                  <h3 className="text-lg font-bold mb-2 text-gray-900 dark:text-white">{persona.role}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{persona.needs}</p>
                  <div className="pt-4 border-t border-gray-100 dark:border-slate-800">
                    <p className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">{persona.focus}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== SECTION 7: CTA ===== */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700"></div>
          <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'radial-gradient(circle at 25% 50%, white 1px, transparent 1px)', backgroundSize: '48px 48px'}}></div>
          <div className="container mx-auto px-6 text-center relative z-10">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-6 max-w-3xl mx-auto text-white">
              Ready to Transform How You Read Research?
            </h2>
            <p className="text-indigo-100 text-lg mb-10 max-w-xl mx-auto">
              Start with a demo paper or upload your own. Create a free account to begin.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/signup">
                <Button className="h-14 px-10 rounded-xl bg-white hover:bg-gray-50 text-indigo-700 font-bold text-lg transition-all shadow-xl shadow-black/10 hover:shadow-2xl">
                  Start Researching
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* ===== Footer ===== */}
      <footer className="border-t border-gray-100 dark:border-slate-800 bg-gray-50 dark:bg-slate-900 py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="size-7 rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600 text-white flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M10 2v7.31"/><path d="M14 9.3V1.99"/><path d="M8.5 2h7"/><path d="M14 9.3a6.5 6.5 0 1 1-4 0"/><line x1="5.52" x2="18.48" y1="16" y2="16"/></svg>
                </div>
                <span className="font-bold text-sm text-gray-900 dark:text-white">ReSearch AI</span>
              </div>
              <p className="text-xs text-gray-400 dark:text-gray-500 leading-relaxed">
                AI-powered research reproducibility platform. Built for Phantasia 3.0 Hackathon.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">Product</h4>
              <ul className="space-y-2 text-sm text-gray-400 dark:text-gray-500">
                <li><a href="#features" className="hover:text-indigo-600 transition-colors">Features</a></li>
                <li><a href="#demo" className="hover:text-indigo-600 transition-colors">Demo Papers</a></li>
                <li><Link href="/dashboard" className="hover:text-indigo-600 transition-colors">Dashboard</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">Resources</h4>
              <ul className="space-y-2 text-sm text-gray-400 dark:text-gray-500">
                <li><a href="#workflow" className="hover:text-indigo-600 transition-colors">How It Works</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">API Documentation</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">GitHub Repository</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">Team</h4>
              <ul className="space-y-2 text-sm text-gray-400 dark:text-gray-500">
                <li><a href="#" className="hover:text-indigo-600 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-10 pt-6 border-t border-gray-200 dark:border-slate-700 text-center text-xs text-gray-400 dark:text-gray-500">
            &copy; 2026 ReSearch AI. Built with Next.js, FastAPI, LangChain, and Pinecone.
          </div>
        </div>
      </footer>
    </div>
  );
}
