import React from 'react';

export const ProposalContent: React.FC = () => {
  return (
    <div className="space-y-40">
      {/* Hero Section */}
      <section id="hero" className="space-y-6 pt-10">
        <span className="inline-block px-4 py-1.5 bg-brand-teal/10 text-brand-teal text-xs font-bold rounded-full uppercase tracking-wider border border-brand-teal/20 font-sans">
          Proposal
        </span>
        <h1 className="text-6xl lg:text-9xl font-serif text-white tracking-tight leading-[0.95]">
          ABC AI <br /><span className="text-brand-coral italic">Accelerator</span>
        </h1>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4 text-brand-cloud/60 font-sans pt-4">
          <div className="flex items-center gap-3">
            <span className="w-12 h-[1px] bg-brand-coral"></span>
            <span>February 2026</span>
          </div>
          <div>Prepared for Malcolm Reason, ABC</div>
        </div>
      </section>

      {/* Executive Summary */}
      <section id="summary" className="scroll-mt-32 space-y-12">
        <h2 className="text-4xl font-serif text-white border-l-4 border-brand-teal pl-6">Executive Summary</h2>
        <div className="grid md:grid-cols-2 gap-12 text-lg text-brand-cloud/80 leading-relaxed font-sans font-light">
          <div className="space-y-6">
            <p>
              Rolling out a universal AI tool to <strong className="text-white font-bold">5,500 staff</strong> is as much a cultural challenge as it is a technical one. 
              Without structured enablement, ABC risks low adoption, inconsistent skills, and missed ROI on its significant AI investment.
            </p>
            <p>
              Our goal is to build genuine confidence, skill, and momentum across the organisation. 
              We've supported large-scale programs for <strong className="text-brand-teal font-medium">Coles (5,000+ staff)</strong> and <strong className="text-brand-teal font-medium">RACQ</strong>, 
              ensuring that AI becomes a daily utility rather than just another login.
            </p>
          </div>
          <div className="bg-brand-cloud rounded-[32px] p-8 text-brand-midnight relative overflow-hidden group shadow-2xl shadow-black/20">
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-brand-teal/10 rounded-full blur-3xl transition-all group-hover:bg-brand-teal/20"></div>
            <p className="relative z-10 text-xl font-serif italic text-brand-slate leading-snug">
              "The difference between a successful rollout and a stalled one comes down to structured enablement, internal champions, and leadership buy-in."
            </p>
            <div className="mt-8 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-brand-teal flex items-center justify-center font-bold text-white shadow-lg shadow-brand-teal/30">PF</div>
              <p className="text-sm font-sans font-bold text-brand-midnight uppercase tracking-wider leading-tight">
                Designed for ABC's scale and funding model
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Package */}
      <section id="core" className="scroll-mt-32 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <h2 className="text-4xl font-serif text-white">Core Package Inclusions</h2>
            <p className="text-brand-cloud/40 font-sans tracking-wide uppercase text-xs font-bold">April – June 2026 | Comprehensive Enablement</p>
          </div>
          <div className="text-left md:text-right">
            <p className="text-[10px] font-bold text-brand-coral uppercase tracking-[0.2em] mb-1">Total Investment</p>
            <p className="text-5xl font-serif text-white">$248,950 <span className="text-lg font-sans font-light opacity-40">excl. GST</span></p>
          </div>
        </div>


        <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-8">
          <PillarCard 
            number="01" 
            title="AI Platform Training" 
            desc="Take staff from beginner to power user across 5 modules. Designed to build confidence and capability progressively, covering everything from first login through to advanced use."
            bullets={[
              "10 live sessions total (5 modules x 2 runs each)",
              "Bi-weekly cadence (one module every fortnight)",
              "Tuesday (10am) and Thursday (2pm) options",
              "Unlimited registrations per session",
              "Recordings provided for ABC LMS hosting",
              "Attendance data provided for L&D reporting"
            ]}
          />
          <PillarCard 
            number="02" 
            title="Business Domain Masterclasses" 
            desc="Inspire practical AI adoption in key business areas with domain-specific use cases and emerging trends. Learn what you can do today, and where it's headed."
            bullets={[
              "5 x 60-minute live masterclasses",
              "Targeting specific ABC business domains",
              "Open registration for all staff",
              "2–3 ABC-specific workflows per session",
              "Topics co-designed with ABC L&D leads",
              "Permanent assets for ABC learning library"
            ]}
          />
          <PillarCard 
            number="03" 
            title="AI Champions Program (~50 staff)" 
            desc="Scale adoption through a dedicated group of 50 champions who build deep capability, showcase workflows, and drive peer engagement."
            bullets={[
              "50 Champions split into 2 cohorts of 25",
              "Fortnightly Showcase Sessions (60 mins each)",
              "Dedicated support channel monitored by Pathfindr",
              "Embedded in all training & masterclasses",
              "Capturing wins for the ABC Workflow Library",
              "Peer-led leadership across business units"
            ]}
          />
          <PillarCard 
            number="04" 
            title="Leadership Program" 
            desc="A dedicated, peer-led stream giving ABC's leaders a safe space to build AI confidence and lead their teams through adoption."
            bullets={[
              "3 runs of the 'Using AI as a Leader' session",
              "90-minute hands-on, interactive format",
              "Facilitated by Dawid for leadership-level peer safety",
              "Leadership Prompt Pack — curated for immediate use",
              "Focus on executive workflows & team championing",
              "Jargon-free, practical application focus"
            ]}
          />
          <PillarCard 
            number="05" 
            title="Program Outcomes & Momentum" 
            desc="Ensuring everything generated through the program is packaged and handed over so the momentum doesn't stop when Pathfindr does."
            bullets={[
              "Recordings of all 15 sessions (Training + Masterclasses)",
              "Full AI Workflow Library captured from Champions",
              "Platform usage analytics & adoption guidance",
              "Framework for independent measurement",
              "Branded internal training content assets"
            ]}
          />
          <div className="bg-brand-teal rounded-3xl p-8 text-white flex flex-col justify-center shadow-xl shadow-brand-teal/20 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative z-10">
              <p className="text-[10px] uppercase font-bold tracking-widest opacity-60 mb-2">Accelerator Strategy</p>
              <h4 className="font-serif text-3xl mb-4 leading-tight">Built for July Scale</h4>
              <p className="text-sm font-light opacity-90 leading-relaxed mb-6">
                Designed to work within current funding while setting up ABC for a self-sustaining AI culture.
              </p>
              <div className="h-[1px] w-full bg-white/20 mb-6"></div>
              <div className="space-y-2">
                <div className="flex items-center gap-3 text-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-coral"></span>
                  <span>50 Trained Champions</span>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-coral"></span>
                  <span>Permanent Learning Library</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Modules */}
      <section id="modules" className="scroll-mt-32 space-y-16">
        <div className="max-w-3xl">
          <h2 className="text-4xl font-serif text-white mb-6">AI Platform Training: <span className="text-brand-teal italic">The Curriculum</span></h2>
          <p className="text-xl text-brand-cloud/60 font-sans font-light leading-relaxed">
            Our 5-module training program is designed to take staff from initial curiosity to confident, daily application. Each session is practical, role-relevant, and tool-agnostic.
          </p>
        </div>

        <div className="space-y-0">
          <ModuleItem 
            number="01"
            title="Meet Your Digital Assistant"
            subtitle="Get comfortable with your AI tool and understand what it can do for you day-to-day."
            outcomes={[
              "Understand the core capabilities and limitations of your AI assistant",
              "Successfully complete your first real work task using the tool",
              "Build confidence navigating the interface and getting useful outputs"
            ]}
          />
          <ModuleItem 
            number="02"
            title="Prompt Your Way to Success"
            subtitle="Learn how to communicate with AI effectively so you get better results, faster."
            outcomes={[
              "Understand what makes a good prompt and why it matters",
              "Apply prompting techniques to your own role and common tasks",
              "Move from trial-and-error to intentional, structured prompting"
            ]}
          />
          <ModuleItem 
            number="03"
            title="Research & Workspace Mastery"
            subtitle="Use AI to find, synthesise, and organise information more efficiently."
            outcomes={[
              "Use your AI tool to research, summarise, and extract insights from documents",
              "Integrate AI into your existing workspace and workflows",
              "Save time on knowledge-heavy tasks like reports, briefings, and prep work"
            ]}
          />
          <ModuleItem 
            number="04"
            title="Building & Configuring Custom Assistants"
            subtitle="Create a personalised AI assistant tailored to your specific role or team needs."
            outcomes={[
              "Build and configure a custom assistant with a defined purpose and persona",
              "Set instructions, tone, and context so it works the way you need it to",
              "Understand when and how to use a custom assistant vs. the standard tool"
            ]}
          />
          <ModuleItem 
            number="05"
            title="Agents & Automation"
            subtitle="Take AI beyond chat — automate tasks and build workflows that run with minimal input."
            outcomes={[
              "Understand what AI agents are and how they differ from standard AI use",
              "Set up a basic automated workflow relevant to your work",
              "Identify opportunities in your role where agents could save significant time"
            ]}
          />
        </div>
      </section>

      {/* Detailed Masterclasses */}
      <section id="masterclasses" className="scroll-mt-32 space-y-16">
        <div className="max-w-3xl">
          <h2 className="text-4xl font-serif text-white mb-6">Business Domain Masterclasses: <span className="text-brand-coral italic">ABC Context</span></h2>
          <p className="text-xl text-brand-cloud/60 font-sans font-light leading-relaxed">
            Beyond tool training, we focus on high-impact application. These sessions are designed to show ABC staff exactly how AI transforms their specific day-to-day workflows.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <h3 className="text-2xl font-serif text-white border-b border-white/10 pb-4">Suggested Topics for ABC</h3>
            <div className="space-y-6">
              <TopicItem 
                title="AI for Journalism & Editorial"
                desc="Research, fact-checking, story angle generation, and summarising complex sources."
              />
              <TopicItem 
                title="AI for Communications & Content"
                desc="Drafting, editing, tone adaptation, and internal/public-facing communications."
              />
              <TopicItem 
                title="AI for Data & Audience Insights"
                desc="Analysing audience data, surfacing trends, and building reports faster."
              />
              <TopicItem 
                title="AI for Production Planning"
                desc="Workflow planning, briefing documents, and project coordination."
              />
              <TopicItem 
                title="AI for HR, L&D & People Teams"
                desc="Job descriptions, onboarding materials, and learning content creation."
              />
            </div>
          </div>

          <div className="space-y-12">
            <div className="bg-brand-cloud rounded-[32px] p-8 text-brand-midnight space-y-6">
              <h3 className="text-2xl font-serif">How Each Session Works</h3>
              <ul className="space-y-4">
                {[
                  "Pathfindr expert leads a 60-min session focused on that domain",
                  "Built around 2–3 ABC-specific workflows co-developed with ABC",
                  "Live demo of real, contextual workflows (not generic)",
                  "Interactive Q&A throughout the session",
                  "Recording provided to ABC for permanent use"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm font-sans text-brand-slate">
                    <span className="w-5 h-5 rounded-full bg-brand-teal/20 text-brand-teal flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5">{i+1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-white/10 rounded-[32px] p-8 space-y-6">
              <h3 className="text-2xl font-serif text-white">The Co-Design Process</h3>
              <p className="text-sm text-brand-cloud/60 font-sans leading-relaxed">
                Before each masterclass, we run a short scoping conversation with the relevant ABC team to ensure the demo feels native to your environment.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                  <p className="text-brand-teal font-bold text-xs mb-1">Step 1</p>
                  <p className="text-xs text-brand-cloud/80">Confirm 2–3 high-value workflows</p>
                </div>
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                  <p className="text-brand-teal font-bold text-xs mb-1">Step 2</p>
                  <p className="text-xs text-brand-cloud/80">Gather real ABC task examples</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Champions Program */}
      <section id="champions" className="scroll-mt-32 space-y-16">
        <div className="max-w-3xl">
          <h2 className="text-4xl font-serif text-white mb-6">AI Champions Program: <span className="text-brand-teal italic">Internal Leaders</span></h2>
          <p className="text-xl text-brand-cloud/60 font-sans font-light leading-relaxed">
            These are ABC's internal AI leaders — the people their colleagues turn to first. We split 50 selected staff into two cohorts of 25 for deep, dedicated support.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-12">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white/5 border border-white/10 p-8 rounded-[32px] space-y-4">
                <h3 className="text-2xl font-serif text-white">Selecting Your Champions</h3>
                <p className="text-sm text-brand-cloud/60 font-sans leading-relaxed">
                  ABC selects the 50 champions, with guidance from Pathfindr on what makes a good fit:
                </p>
                <ul className="space-y-3 pt-2">
                  {[
                    "Curious about AI and its potential",
                    "Respected by their peers and teams",
                    "Willing to experiment and share learnings"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-xs text-brand-cloud/80">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-teal"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white/5 border border-white/10 p-8 rounded-[32px] space-y-4">
                <h3 className="text-2xl font-serif text-white">Time Commitment</h3>
                <p className="text-sm text-brand-cloud/60 font-sans leading-relaxed">
                  Champions are fully embedded participants attending:
                </p>
                <ul className="space-y-3 pt-2">
                  {[
                    "5 platform sessions",
                    "All 5 business domain masterclasses",
                    "Fortnightly cohort showcase sessions"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-xs text-brand-cloud/80">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-coral"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-brand-cloud rounded-[48px] p-10 lg:p-16 text-brand-midnight relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-teal/5 rounded-full blur-[100px]"></div>
              <div className="relative z-10 space-y-8">
                <h3 className="text-3xl font-serif">What Champions Get</h3>
                <div className="grid md:grid-cols-2 gap-12">
                  <div className="space-y-4">
                    <h4 className="text-xl font-serif text-brand-teal">Fortnightly Showcase Sessions</h4>
                    <p className="text-sm text-brand-slate/80 font-sans leading-relaxed">
                      60-min live sessions where champions demo real work, raise blockers, and get live troubleshooting. Builds momentum and peer accountability.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-xl font-serif text-brand-teal">Dedicated Support Channel</h4>
                    <p className="text-sm text-brand-slate/80 font-sans leading-relaxed">
                      A direct channel monitored by Pathfindr throughout the program to answer queries and encourage interaction between sessions.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-brand-midnight border border-brand-teal/20 rounded-[40px] p-10 flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-teal/10 to-transparent opacity-50"></div>
            <div className="relative z-10 space-y-8">
              <div className="w-16 h-16 rounded-2xl bg-brand-teal flex items-center justify-center shadow-xl shadow-brand-teal/20">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div className="space-y-4">
                <p className="text-[10px] font-bold text-brand-teal uppercase tracking-widest">The Output</p>
                <h3 className="text-3xl font-serif text-white leading-tight">ABC's AI Workflow Library</h3>
                <p className="text-sm text-brand-cloud/60 font-sans leading-relaxed">
                  Throughout the program, we capture every workflow and use case shared. This is compiled and handed over to ABC as a permanent internal asset for L&D and internal comms.
                </p>
              </div>
              <div className="pt-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-teal/10 rounded-full border border-brand-teal/20 text-brand-teal text-[10px] font-bold uppercase tracking-widest">
                  Permanent Asset
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Leadership Program */}
      <section id="leadership" className="scroll-mt-32 space-y-16">
        <div className="max-w-3xl">
          <h2 className="text-4xl font-serif text-white mb-6">Leadership Program: <span className="text-brand-violet italic">Leading with Credibility</span></h2>
          <p className="text-xl text-brand-cloud/60 font-sans font-light leading-relaxed">
            A dedicated stream for ABC's leaders, giving them a safe, peer-focused space to build AI confidence and learn how to use it in their own work — so they can lead their teams through adoption with credibility.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-12">
            <div className="bg-white/5 border border-white/10 rounded-[48px] p-10 lg:p-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-brand-violet/10 rounded-full blur-[80px]"></div>
              <div className="relative z-10 space-y-8">
                <h3 className="text-3xl font-serif text-white">The Session: <span className="text-brand-violet italic">Using AI as a Leader</span></h3>
                <ul className="space-y-6">
                  {[
                    "A single 90-minute hands-on session facilitated by Dawid, run 3 times to accommodate different schedules.",
                    "Designed specifically for leadership-level workflows — practical, relevant, and jargon-free.",
                    "Interactive format with open Q&A throughout, so leaders can ask questions in a peer-safe environment.",
                    "Focuses on how leaders can apply AI directly to their own day-to-day work, not just how to talk about it."
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-4 text-sm font-sans text-brand-cloud/70 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-violet mt-2 flex-shrink-0"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-brand-cloud rounded-3xl p-8 text-brand-midnight">
                <h4 className="text-lg font-serif mb-2">Leadership Prompt Pack</h4>
                <p className="text-xs font-sans text-brand-slate/70 leading-relaxed">
                  A curated, ready-to-use resource they can apply immediately and share with their teams.
                </p>
              </div>
              <div className="bg-brand-violet rounded-3xl p-8 text-white">
                <h4 className="text-lg font-serif mb-2">Executive Workflows</h4>
                <p className="text-xs font-sans text-white/70 leading-relaxed">
                  Hands-on experience using AI in real executive workflows to drive efficiency.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-brand-midnight border border-white/10 rounded-[40px] p-10 space-y-10">
              <h3 className="text-2xl font-serif text-white">Format at a Glance</h3>
              <div className="grid grid-cols-2 gap-y-10 gap-x-8">
                <StatItem label="Sessions" value="3 runs" />
                <StatItem label="Duration" value="90 minutes" />
                <StatItem label="Attendance" value="Attend one only" />
                <StatItem label="Facilitator" value="Dawid" />
                <StatItem label="Style" value="Hands-on" />
                <StatItem label="Focus" value="Peer-focused" />
              </div>
            </div>

            <div className="p-8 bg-brand-teal/10 border border-brand-teal/20 rounded-[32px]">
              <p className="text-brand-cloud/80 text-sm font-sans font-light leading-relaxed italic">
                "Leaders don't need to be AI experts, but they do need to be AI-credible. This program gives them the tools to lead from the front."
              </p>
            </div>
          </div>
        </div>
      </section>



      {/* Program Outcomes & Ongoing Momentum */}
      <section id="after" className="scroll-mt-32 space-y-16">
        <div className="max-w-3xl">
          <h2 className="text-4xl font-serif text-white mb-6">Program Outcomes & <span className="text-brand-teal italic">Ongoing Momentum</span></h2>
          <p className="text-xl text-brand-cloud/60 font-sans font-light leading-relaxed">
            Everything generated through the program is packaged and handed over to ABC so the momentum doesn't stop when Pathfindr does.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-12">
            <div className="space-y-8">
              <h3 className="text-2xl font-serif text-white border-l-4 border-brand-teal pl-6">What ABC Walks Away With</h3>
              
              <div className="space-y-8">
                <div className="bg-white/5 border border-white/10 p-8 rounded-[32px] space-y-4">
                  <h4 className="text-xl font-serif text-white">Shared Training & Change Material</h4>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3 text-sm text-brand-cloud/60 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-teal mt-2 flex-shrink-0"></span>
                      <span>Recordings of all 10 platform training sessions and all 5 domain masterclasses — provided as raw assets for ABC to integrate into internal L&D and change management.</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-brand-cloud/60 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-teal mt-2 flex-shrink-0"></span>
                      <span>The full AI Workflow Library captured through the Champions Program, shared for ABC's L&D team to adapt into their own branded internal training content.</span>
                    </li>
                  </ul>
                </div>

              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-brand-cloud rounded-[48px] p-10 lg:p-12 text-brand-midnight space-y-8 shadow-2xl">
              <h3 className="text-3xl font-serif">Measuring Success & Adoption</h3>
              <p className="text-brand-slate/80 font-sans leading-relaxed">
                Pathfindr will support ABC in understanding not just what people are doing with AI, but how adoption is tracking at a platform level:
              </p>
              <ul className="space-y-6">
                {[
                  { title: "Adoption Benchmarks", desc: "Guidance on what good adoption looks like at different stages of the program." },
                  { title: "Analytics Advisory", desc: "Advice on how to use platform usage analytics (e.g. ChatGPT Enterprise, Copilot admin dashboards) to track engagement." },
                  { title: "Measurement Framework", desc: "A simple framework for ABC to continue measuring adoption independently after the program ends." }
                ].map((item, i) => (
                  <li key={i} className="space-y-1">
                    <p className="font-bold text-brand-teal text-sm uppercase tracking-wider">{item.title}</p>
                    <p className="text-sm text-brand-slate leading-relaxed">{item.desc}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-brand-teal/10 border border-brand-teal/20 rounded-3xl p-8 text-center backdrop-blur-sm">
                <p className="text-brand-cloud/80 text-sm font-sans font-light">
                  We'd welcome the opportunity to discuss ongoing support from July 2026 as your next tranche of funding is confirmed.
                </p>
            </div>
          </div>
        </div>
      </section>

      {/* Logistics & Delivery */}
      <section id="logistics" className="scroll-mt-32 space-y-12">
        <div className="bg-brand-midnight border border-white/10 rounded-[48px] p-12 lg:p-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-violet/10 rounded-full blur-[100px]"></div>
          
          <div className="relative z-10 space-y-16">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div className="space-y-4">
                <h2 className="text-4xl font-serif text-white">Delivery <span className="text-brand-violet italic">Logistics</span></h2>
                <p className="text-brand-cloud/60 font-sans text-lg max-w-2xl">
                  A structured 10-week rollout designed to fit comfortably within the 3-month program window, allowing for staff self-selection and maximum flexibility.
                </p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md">
                <p className="text-[10px] font-bold text-brand-teal uppercase tracking-widest mb-1">The Structure</p>
                <p className="text-2xl font-serif text-white">5 Modules <span className="text-brand-cloud/40 font-sans text-sm font-light">× 2 runs each</span></p>
                <p className="text-xs text-brand-cloud/60 mt-2 font-sans">10 sessions total over 10 weeks</p>
              </div>
            </div>

            {/* Schedule Table */}
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <p className="text-[10px] font-bold text-brand-cloud/40 uppercase tracking-widest">Indicative Schedule Only</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left font-sans border-collapse">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="py-4 px-6 text-[10px] font-bold text-brand-cloud/40 uppercase tracking-widest">Fortnight</th>
                      <th className="py-4 px-6 text-[10px] font-bold text-brand-cloud/40 uppercase tracking-widest">Module</th>
                      <th className="py-4 px-6 text-[10px] font-bold text-brand-cloud/40 uppercase tracking-widest text-brand-teal">Tuesday 10:00am</th>
                      <th className="py-4 px-6 text-[10px] font-bold text-brand-cloud/40 uppercase tracking-widest text-brand-coral">Thursday 2:00pm</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    {[
                      { fn: '1', mod: 'Module 1: Meet Your AI Assistant', t: 'Session 1A', th: 'Session 1B' },
                      { fn: '2', mod: 'Module 2: Prompt Your Way to Success', t: 'Session 2A', th: 'Session 2B' },
                      { fn: '3', mod: 'Module 3: Research & Workspace Mastery', t: 'Session 3A', th: 'Session 3B' },
                      { fn: '4', mod: 'Module 4: Building Custom Assistants', t: 'Session 4A', th: 'Session 4B' },
                      { fn: '5', mod: 'Module 5: Agents & Automation', t: 'Session 5A', th: 'Session 5B' },
                    ].map((row, i) => (
                      <tr key={i} className="border-b border-white/5 group hover:bg-white/[0.02] transition-colors">
                        <td className="py-6 px-6 text-brand-cloud/40 font-mono">FN {row.fn}</td>
                        <td className="py-6 px-6 text-white font-medium">{row.mod}</td>
                        <td className="py-6 px-6 text-brand-cloud/80 italic">{row.t}</td>
                        <td className="py-6 px-6 text-brand-cloud/80 italic">{row.th}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-12 pt-8 border-t border-white/10">
              <div className="space-y-4">
                <h4 className="text-xl font-serif text-white">Champions Touch Points</h4>
                <p className="text-sm text-brand-cloud/60 leading-relaxed font-sans">
                  Fortnightly 60-minute showcase sessions per cohort (5 sessions total per champion) occurring in the alternate weeks to platform training.
                </p>
              </div>
              <div className="space-y-4">
                <h4 className="text-xl font-serif text-white">Domain Masterclasses</h4>
                <p className="text-sm text-brand-cloud/60 leading-relaxed font-sans">
                  5 x 60-minute live sessions scheduled throughout the 10-week window, targeting specific business units with recordings provided as permanent assets.
                </p>
              </div>
              <div className="space-y-4">
                <h4 className="text-xl font-serif text-white">Leadership Sessions</h4>
                <p className="text-sm text-brand-cloud/60 leading-relaxed font-sans">
                  3 runs of the 90-minute "Using AI as a Leader" session, scheduled to ensure maximum availability for ABC's executive and leadership teams.
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 pt-8">
              <div className="space-y-2">
                <p className="text-[10px] font-bold text-brand-violet uppercase tracking-widest">Format</p>
                <p className="text-sm text-brand-cloud/80 leading-relaxed">Webinar-style, open registration. Staff self-select into either the Tuesday or Thursday run.</p>
              </div>
              <div className="space-y-2">
                <p className="text-[10px] font-bold text-brand-violet uppercase tracking-widest">Capacity</p>
                <p className="text-sm text-brand-cloud/80 leading-relaxed">Unlimited registrations. Registration-capped per session if required by platform limits.</p>
              </div>
              <div className="space-y-2">
                <p className="text-[10px] font-bold text-brand-violet uppercase tracking-widest">Delivery</p>
                <p className="text-sm text-brand-cloud/80 leading-relaxed">Facilitated live by Pathfindr experts, with dedicated time for interactive Q&A.</p>
              </div>
              <div className="space-y-2">
                <p className="text-[10px] font-bold text-brand-violet uppercase tracking-widest">Timeframe</p>
                <p className="text-sm text-brand-cloud/80 leading-relaxed">10 weeks of delivery within a 3-month window. Proposed start date: April 2026 (TBC).</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tool Agnostic */}
      <section id="approach" className="scroll-mt-32">
        <div className="bg-brand-cloud rounded-[48px] p-12 lg:p-20 flex flex-col lg:flex-row gap-16 items-center relative overflow-hidden shadow-2xl border border-white/10">
          <div className="flex-1 space-y-8 relative z-10 text-brand-midnight">
            <h2 className="text-5xl font-serif">Tool Agnostic <br /><span className="text-brand-teal italic">by Design</span></h2>
            <div className="space-y-4 text-xl font-sans font-light leading-relaxed text-brand-slate">
              <p>
                We understand ABC's universal toolset decision is still being finalised. Our <strong className="text-brand-teal">Platform Training</strong> methodology is built around 
                <strong> skills, workflows, and use cases</strong> rather than specific interfaces. 
              </p>
              <p className="opacity-80 text-lg">
                Whether ABC selects ChatGPT, Copilot, Gemini, or a combination, the platform training component adapts seamlessly. Content is tailored once your choice is confirmed.
              </p>
            </div>
          </div>
          <div className="lg:w-1/3 flex flex-wrap gap-4 justify-center relative z-10">
             <ToolBadge name="ChatGPT" />
             <ToolBadge name="Copilot" />
             <ToolBadge name="Gemini" />
          </div>
        </div>
      </section>



      {/* Next Steps */}
      <section id="next-steps" className="scroll-mt-32 bg-brand-cloud rounded-[64px] p-12 lg:p-24 text-center text-brand-midnight space-y-12 relative overflow-hidden shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-teal/5 to-brand-violet/5 pointer-events-none"></div>
        <h2 className="text-5xl lg:text-7xl font-serif tracking-tight relative z-10">Next <br /><span className="text-brand-teal italic">Steps.</span></h2>
        <div className="max-w-2xl mx-auto space-y-8 relative z-10">
          <p className="text-2xl text-brand-slate/80 font-sans font-light">To move forward with the ABC AI Accelerator, we suggest the following timeline:</p>
          <div className="grid md:grid-cols-3 gap-6 text-left">
            <div className="p-6 bg-white/50 rounded-2xl border border-brand-teal/20">
              <p className="text-brand-teal font-bold text-xs uppercase tracking-widest mb-2">Step 1</p>
              <p className="text-sm font-bold text-brand-midnight">Schedule a scoping call this week to align on domain topics.</p>
            </div>
            <div className="p-6 bg-white/50 rounded-2xl border border-brand-teal/20">
              <p className="text-brand-teal font-bold text-xs uppercase tracking-widest mb-2">Step 2</p>
              <p className="text-sm font-bold text-brand-midnight">Confirm program start dates and cohort selection by March 15th.</p>
            </div>
            <div className="p-6 bg-white/50 rounded-2xl border border-brand-teal/20">
              <p className="text-brand-teal font-bold text-xs uppercase tracking-widest mb-2">Step 3</p>
              <p className="text-sm font-bold text-brand-midnight">Sign and return the proposal by March 20th to secure delivery slots.</p>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap justify-center gap-6 pt-4 relative z-10">
          <ContactButton name="Laura Hatton" email="laura@pathfindr.ai" />
          <ContactButton name="Dawid Naude" email="dawid@pathfindr.ai" />
        </div>
      </section>
    </div>
  );
};

const PillarCard: React.FC<{ number: string, title: string, desc: string, bullets: string[] }> = ({ number, title, desc, bullets }) => (
  <div className="bg-brand-cloud rounded-3xl p-10 border border-white/10 hover:border-brand-teal/30 transition-all hover:shadow-2xl hover:shadow-brand-teal/5 group relative overflow-hidden flex flex-col h-full">
    <div className="absolute top-0 right-0 w-24 h-24 bg-brand-teal/5 rounded-full blur-2xl translate-x-12 -translate-y-12 transition-all group-hover:bg-brand-teal/10"></div>
    
    <span className="text-brand-teal font-sans font-bold text-xs tracking-[0.3em] mb-6 block group-hover:scale-110 transition-transform origin-left">{number}</span>
    
    <div className="mb-6">
      <h3 className="text-3xl font-serif text-brand-midnight mb-4 leading-tight">{title}</h3>
      <p className="text-brand-slate/80 text-base font-sans leading-relaxed">{desc}</p>
    </div>

    <div className="h-[1px] w-12 bg-brand-teal/30 mb-6"></div>

    <ul className="space-y-4 mt-auto">
      {bullets.map((bullet, idx) => (
        <li key={idx} className="flex items-start gap-4 text-sm text-brand-slate/70 font-sans leading-snug">
          <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-brand-coral mt-1.5"></span>
          <span>{bullet}</span>
        </li>
      ))}
    </ul>
  </div>
);

const ModuleItem: React.FC<{ number: string, title: string, subtitle: string, outcomes: string[] }> = ({ number, title, subtitle, outcomes }) => (
  <div className="relative pl-12 lg:pl-20 pb-16 border-l border-white/10 last:pb-0 group">
    {/* Connector Dot */}
    <div className="absolute left-[-5px] top-0 w-2.5 h-2.5 rounded-full bg-brand-teal shadow-[0_0_15px_rgba(0,166,128,0.5)] group-hover:scale-150 transition-transform"></div>
    
    {/* Module Number */}
    <div className="absolute left-[-60px] lg:left-[-80px] top-[-10px] text-5xl lg:text-7xl font-serif text-white/5 italic select-none group-hover:text-brand-teal/10 transition-colors">
      {number}
    </div>
    
    <div className="space-y-6">
      <div className="space-y-2">
        <h3 className="text-3xl lg:text-4xl font-serif text-white leading-tight group-hover:text-brand-teal transition-colors">{title}</h3>
        <p className="text-brand-coral font-sans text-sm font-bold uppercase tracking-[0.2em]">{subtitle}</p>
      </div>
      
      <div className="bg-white/5 rounded-2xl p-6 lg:p-8 border border-white/5 group-hover:border-brand-teal/20 transition-all">
        <p className="text-[10px] font-bold text-brand-cloud/30 uppercase tracking-[0.3em] mb-6">Learning Outcomes</p>
        <ul className="grid md:grid-cols-2 gap-x-12 gap-y-4">
          {outcomes.map((outcome, idx) => (
            <li key={idx} className="flex items-start gap-3 text-brand-cloud/70 text-sm font-sans leading-relaxed">
              <span className="w-1 h-1 rounded-full bg-brand-teal mt-2 flex-shrink-0"></span>
              <span>{outcome}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
);

const OutcomeCard: React.FC<{ title: string, desc: string }> = ({ title, desc }) => (
  <div className="bg-white/5 border border-white/10 p-8 rounded-[32px] space-y-4 hover:bg-white/10 transition-colors">
    <h3 className="text-2xl font-serif text-white">{title}</h3>
    <p className="text-brand-cloud/60 text-sm font-sans font-light leading-relaxed">{desc}</p>
  </div>
);

const ToolBadge: React.FC<{ name: string }> = ({ name }) => (
  <div className="bg-brand-midnight/5 border border-brand-midnight/10 px-8 py-4 rounded-[20px] font-serif text-xl text-brand-midnight shadow-sm hover:bg-brand-teal hover:text-white transition-all cursor-default">
    {name}
  </div>
);

const TopicItem: React.FC<{ title: string, desc: string }> = ({ title, desc }) => (
  <div className="group">
    <h4 className="text-lg font-serif text-white group-hover:text-brand-coral transition-colors mb-1">{title}</h4>
    <p className="text-sm text-brand-cloud/40 font-sans leading-relaxed">{desc}</p>
  </div>
);

const StatItem: React.FC<{ label: string, value: string }> = ({ label, value }) => (
  <div className="space-y-1">
    <p className="text-[10px] font-bold text-brand-cloud/30 uppercase tracking-widest">{label}</p>
    <p className="text-xl font-serif text-white">{value}</p>
  </div>
);

const ContactButton: React.FC<{ name: string, email: string }> = ({ name, email }) => (
  <a 
    href={`mailto:${email}`}
    className="bg-brand-teal px-8 py-4 rounded-2xl text-white font-sans font-bold hover:bg-brand-teal/90 transition-all flex flex-col items-center gap-0.5 shadow-xl shadow-brand-teal/30 hover:shadow-2xl active:scale-[0.98]"
  >
    <span className="text-lg">{name}</span>
    <span className="text-[10px] font-normal opacity-70 tracking-widest uppercase">{email}</span>
  </a>
);