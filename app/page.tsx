const featuredProject = {
  title: "Multi-agent in-vehicle AI assistant",
  context: "AI Engineering Intern, Jaguar Land Rover industry project",
  period: "May – Aug 2026",
  description:
    "A conversational assistant for automotive infotainment that understands compound requests and completes them through specialized AI agents.",
  highlights: [
    "Architected an orchestrator-worker system: a FastAPI orchestrator decomposes each query and routes sub-tasks to worker agents.",
    "Built worker agents for EV charging and POI navigation, vehicle telemetry, controls and multi-turn conversational memory.",
    "Used Gemini 2.5 Flash for intent classification, entity extraction and response synthesis, resolving multi-intent requests in a single reply.",
    "Presented progress and technical trade-offs to faculty and JLR stakeholders.",
  ],
  technologies: [
    "Python",
    "FastAPI",
    "Gemini 2.5 Flash",
    "Multi-agent orchestration",
    "Tool calling",
    "REST APIs",
  ],
};

const projects = [
  {
    title: "Flight performance analytics",
    context: "Data engineering, academic project",
    period: "Sep – Dec 2025",
    description:
      "A data warehouse and dashboards for flight delays by route and carrier.",
    highlights: [
      "Automated ETL into a star schema holding 7M+ records at 98.6% accuracy.",
      "Cut query time by over 65% (12s to under 4s) with targeted indexing.",
      "Served data through FastAPI endpoints to React dashboards.",
    ],
    technologies: ["Python", "SQL Server", "Pandas", "FastAPI", "React"],
  },
  {
    title: "DreamTale",
    context: "Generative AI, team project",
    period: "Jan – Mar 2026",
    description:
      "A cross-platform mobile app that generates personalized stories with the OpenAI API.",
    highlights: [
      "Owned the backend architecture and the PostgreSQL data model in Supabase.",
      "Implemented Row-Level Security and authentication so users only see their own data.",
    ],
    technologies: ["Supabase", "PostgreSQL", "Row-Level Security", "Flutter", "OpenAI API"],
  },
  {
    title: "Cloud-deployed blogging API",
    context: "Cloud backend, personal project",
    period: "Oct – Nov 2025",
    description:
      "A RESTful backend for a blogging platform, running live on Microsoft Azure.",
    highlights: [
      "Built full CRUD endpoints with Express.js on an indexed MongoDB schema.",
      "Deployed to Azure App Service with a MongoDB Atlas database.",
    ],
    technologies: ["Node.js", "Express.js", "MongoDB Atlas", "Azure App Service"],
  },
];

const experienceFocus = [
  {
    title: "Multi-agent architecture",
    text: "Designed an orchestrator-worker framework where a FastAPI orchestrator decomposes queries and routes them to specialized agents.",
  },
  {
    title: "LLM integration",
    text: "Integrated Google Gemini 2.5 Flash for intent classification, entity extraction and response synthesis across multi-intent requests.",
  },
  {
    title: "Reusable services",
    text: "Built independently testable services for navigation, telemetry, controls, memory and text-to-speech, and demoed them to JLR stakeholders.",
  },
];

const skills = {
  "Generative & agentic AI": [
    "LLMs",
    "Google Gemini",
    "OpenAI",
    "Azure OpenAI",
    "Multi-agent orchestration",
    "Tool calling",
    "RAG",
    "Prompt engineering",
  ],
  "AI frameworks & platforms": [
    "Microsoft Foundry",
    "LangChain",
    "LangGraph",
    "CrewAI",
    "AutoGen",
    "pgvector",
  ],
  "Backend & APIs": ["Python", "FastAPI", "REST APIs", "Django", "Node.js", "React"],
  "Data & databases": ["SQL", "PostgreSQL", "SQL Server", "MongoDB", "Pandas", "ETL"],
  "Cloud & DevOps": ["Microsoft Azure", "Docker", "GitHub Actions", "CI/CD", "Git"],
  "Ways of working": ["Agile / Scrum", "SDLC", "Unit & integration testing", "Stakeholder demos"],
};

const certifications = [
  {
    name: "Azure AI Apps and Agents Developer Associate",
    code: "AI-103",
    issuer: "Microsoft",
    featured: true,
  },
  { name: "Azure Fundamentals", code: "AZ-900", issuer: "Microsoft", featured: false },
  {
    name: "GitHub Actions: CI/CD Pipelines",
    code: "Course",
    issuer: "Microsoft Press",
    featured: false,
  },
];

const education = [
  {
    degree: "Master of Applied Computing",
    school: "University of Windsor, Ontario",
    period: "May 2025 – Aug 2026",
  },
  {
    degree: "Bachelor of Engineering in Computer Science",
    school: "Prince Dr. K. Vasudevan College of Engineering and Technology, Chennai",
    period: "Jun 2020 – Oct 2024",
  },
];

function Icon({ path }: { path: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 flex-none"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}

const icons = {
  pin: "M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  move: "M4 12h16m-5-5 5 5-5 5",
  badge: "M12 15a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm-3.5 2.5L7 22l5-2 5 2-1.5-4.5",
  spark: "M12 3v4m0 10v4M3 12h4m10 0h4M6.3 6.3l2.8 2.8m5.8 5.8 2.8 2.8m0-11.4-2.8 2.8m-5.8 5.8-2.8 2.8",
  nodes: "M6 6h.01M18 6h.01M12 18h.01M7.5 7.5l3.5 9m5.5-9-3.5 9M8 6h8",
  code: "m8 8-4 4 4 4m8-8 4 4-4 4m-6 3 4-14",
  check: "m5 12 4 4 10-10",
};

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-md border border-black/[0.06] bg-[#f7f7f4] px-2.5 py-1 text-xs font-medium text-[#5f5f5f]">
      {children}
    </span>
  );
}

function SectionHeading({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <h2 className="font-display text-4xl font-semibold tracking-[-0.03em] md:text-5xl">
        {title}
      </h2>
      {intro && <p className="max-w-sm text-sm leading-6 text-[#6b6b6b]">{intro}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f7f4] text-[#171717]">
      {/* ================= NAVIGATION ================= */}

      <nav className="fixed left-0 right-0 top-0 z-50" aria-label="Main">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 md:px-7">
          <a href="#home" className="font-display text-lg font-bold tracking-tight">
            Monisha Thandavamoorthy<span className="text-[#5b5bd6]">.</span>
          </a>

          <div className="hidden items-center gap-7 text-sm text-[#5f5f5f] md:flex">
            <a href="#about" className="hover:text-[#5b5bd6]">About</a>
            <a href="#projects" className="hover:text-[#5b5bd6]">Projects</a>
            <a href="#experience" className="hover:text-[#5b5bd6]">Experience</a>
            <a href="#skills" className="hover:text-[#5b5bd6]">Skills</a>
            <a href="#contact" className="hover:text-[#5b5bd6]">Contact</a>
          </div>

          <a
            href="mailto:monisha4710@gmail.com"
            className="rounded-full bg-[#171717] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5b5bd6]"
          >
            Email me
          </a>
        </div>
      </nav>

      {/* ================= HERO ================= */}

      <section id="home" className="relative flex min-h-screen items-center overflow-hidden px-6">
        <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-[#8b7cf6]/10 blur-[120px]" />
        <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-[#5b5bd6]/10 blur-[120px]" />

        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-16 pb-20 pt-36 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <div className="rise rise-1 mb-7 inline-flex items-center gap-2 rounded-full border border-black/[0.07] bg-white px-4 py-2 text-xs font-medium text-[#555555] shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="pulse absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>
              Open to AI Engineer and GenAI roles in Canada
            </div>

            <h1 className="rise rise-2 font-display max-w-3xl text-5xl font-bold leading-[1.02] tracking-[-0.045em] sm:text-6xl lg:text-[76px]">
              Hi, I&apos;m <span className="text-[#5b5bd6]">Monisha.</span>
              <span className="mt-2 block text-[#222222]">I build intelligent</span>
              <span className="block text-[#7a7a7a]">AI-powered systems.</span>
            </h1>

            <p className="rise rise-3 mt-8 max-w-[58ch] text-base leading-8 text-[#5f5f5f] md:text-lg">
              AI Engineer designing LLM-powered applications and multi-agent systems, from
              orchestration and tool calling to the APIs and data layers behind them, with
              Python, FastAPI, Gemini, OpenAI and Azure.
            </p>

            <div className="rise rise-4 mt-9 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="rounded-full bg-[#171717] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-black/10 hover:bg-[#5b5bd6]"
              >
                View projects
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-black/10 bg-white px-7 py-3.5 text-sm font-semibold text-[#333333] shadow-sm hover:border-[#5b5bd6]/40 hover:text-[#5b5bd6]"
              >
                Download resume
              </a>
            </div>

            <ul className="rise rise-5 mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-[#6b6b6b]">
              <li className="flex items-center gap-2">
                <Icon path={icons.pin} /> Windsor, Ontario
              </li>
              <li className="flex items-center gap-2">
                <Icon path={icons.move} /> Open to relocation
              </li>
              <li className="flex items-center gap-2">
                <Icon path={icons.badge} /> Microsoft Certified, AI-103
              </li>
            </ul>
          </div>

          {/* HERO PHOTO */}

          <div className="rise rise-3 flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute -inset-6 rounded-[3rem] bg-[#5b5bd6]/10 blur-3xl" />

              <div className="relative h-[470px] w-[350px] overflow-hidden rounded-[2.5rem] border border-black/[0.07] bg-white p-2 shadow-[0_30px_80px_rgba(0,0,0,0.12)] sm:h-[520px] sm:w-[390px]">
                <img
                  src="/profile.jpg"
                  alt="Portrait of Monisha Thandavamoorthy"
                  className="h-full w-full rounded-[2rem] object-cover object-top"
                />
              </div>

              <div className="absolute -bottom-6 left-3 rounded-2xl sm:-left-6 border border-black/[0.07] bg-white px-5 py-4 shadow-[0_15px_40px_rgba(0,0,0,0.1)]">
                <p className="text-xs text-[#8a8a8a]">Currently building with</p>
                <p className="font-display mt-1 text-sm font-bold text-[#5b5bd6]">
                  LLMs, agents and RAG
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= EXPERTISE STRIP ================= */}

      <section className="border-y border-black/[0.06] bg-white">
        <div className="mx-auto grid max-w-6xl md:grid-cols-3">
          {[
            {
              icon: icons.spark,
              title: "Generative AI",
              text: "LLM applications, RAG and prompt engineering with Gemini, OpenAI and Azure OpenAI.",
            },
            {
              icon: icons.nodes,
              title: "Agentic systems",
              text: "Orchestrator-worker agents, tool calling and conversational memory.",
            },
            {
              icon: icons.code,
              title: "Software engineering",
              text: "Python, FastAPI, REST APIs, SQL, Docker and CI/CD on Azure.",
            },
          ].map((item, i) => (
            <div
              key={item.title}
              className={`p-8 ${i < 2 ? "border-b border-black/[0.06] md:border-b-0 md:border-r" : ""}`}
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#5b5bd6]/10 text-[#5b5bd6]">
                <Icon path={item.icon} />
              </span>
              <h3 className="font-display mt-4 text-xl font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#6b6b6b]">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= ABOUT ================= */}

      <section id="about" className="border-b border-black/[0.06]">
        <div className="mx-auto max-w-6xl px-6 py-28">
          <div className="grid gap-16 md:grid-cols-[0.8fr_1.2fr]">
            <div>
              <h2 className="font-display text-4xl font-semibold leading-tight tracking-[-0.03em] md:text-5xl">
                Turning AI concepts into working software.
              </h2>

              <ul className="mt-10 space-y-3 text-sm text-[#444444]">
                {[
                  "Based in Windsor, Ontario",
                  "Eligible to work in Canada",
                  "Microsoft Certified, Azure AI Apps and Agents (AI-103)",
                ].map((fact) => (
                  <li key={fact} className="flex items-center gap-3">
                    <span className="text-[#5b5bd6]">
                      <Icon path={icons.check} />
                    </span>
                    {fact}
                  </li>
                ))}
              </ul>
                            <figure className="mt-10 max-w-xs">
                <img
                  src="/graduation.jpg"
                  alt="Monisha at her University of Windsor graduation"
                  className="aspect-[4/5] w-full rounded-3xl object-cover object-top shadow-[0_20px_50px_rgba(0,0,0,0.1)]"
                />
                <figcaption className="mt-3 text-sm text-[#8a8a8a]">
                  Graduation, University of Windsor
                </figcaption>
              </figure>
            </div>

            <div className="max-w-[62ch] space-y-6 text-base leading-8 text-[#5f5f5f]">
              <p>
                I&apos;m an AI Engineer who builds LLM-powered applications end to end:
                understanding the requirements, designing the architecture, and shipping
                tested, reusable services.
              </p>
              <p>
                On a Jaguar Land Rover industry project, I took ambiguous requirements and
                delivered a multi-agent in-vehicle assistant, with a FastAPI orchestrator,
                specialized worker agents and Google Gemini 2.5 Flash for language
                understanding.
              </p>
              <p>
                Alongside AI, I bring a solid data and backend foundation: ETL pipelines,
                SQL optimization and cloud deployment on Azure.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= PROJECTS ================= */}

      <section id="projects">
        <div className="mx-auto max-w-6xl px-6 py-28">
          <SectionHeading
            title="Selected projects"
            intro="AI, data engineering and backend work, with my role and results for each."
          />

          {/* Featured */}

          <article className="mt-14 rounded-[2rem] border border-black/[0.07] bg-white p-7 shadow-[0_20px_60px_rgba(0,0,0,0.05)] md:p-10">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <span className="inline-flex rounded-full bg-[#5b5bd6]/10 px-3 py-1 text-xs font-semibold text-[#5b5bd6]">
                  Featured project
                </span>
                <h3 className="font-display mt-5 text-3xl font-semibold tracking-[-0.03em]">
                  {featuredProject.title}
                </h3>
                <p className="mt-2 text-sm text-[#5b5bd6]">{featuredProject.context}</p>
                <p className="mt-1 text-sm text-[#8a8a8a]">{featuredProject.period}</p>
                <p className="mt-6 text-[15px] leading-7 text-[#5f5f5f]">
                  {featuredProject.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {featuredProject.technologies.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              </div>

              <ul className="space-y-4 lg:border-l lg:border-black/[0.06] lg:pl-10">
                {featuredProject.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-[15px] leading-7 text-[#444444]">
                    <span className="mt-1.5 text-[#5b5bd6]">
                      <Icon path={icons.check} />
                    </span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* Other projects */}

          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.title}
                className="flex flex-col rounded-3xl border border-black/[0.07] bg-white p-7"
              >
                <p className="text-xs text-[#8a8a8a]">{project.period}</p>
                <h3 className="font-display mt-3 text-xl font-semibold tracking-tight">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-[#5b5bd6]">{project.context}</p>
                <p className="mt-4 text-sm leading-6 text-[#5f5f5f]">{project.description}</p>

                <ul className="mt-4 space-y-2.5">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex gap-2.5 text-sm leading-6 text-[#444444]">
                      <span className="mt-[9px] h-1.5 w-1.5 flex-none rounded-full bg-[#5b5bd6]" />
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap gap-2 pt-6">
                  {project.technologies.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= EXPERIENCE ================= */}

      <section id="experience" className="bg-[#171717] text-white">
        <div className="mx-auto max-w-6xl px-6 py-28">
          <h2 className="font-display text-4xl font-semibold tracking-[-0.03em] md:text-5xl">
            Experience
          </h2>

          <div className="mt-14 rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 md:p-10">
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-baseline">
              <div>
                <h3 className="font-display text-2xl font-semibold">AI Engineering Intern</h3>
                <p className="mt-2 text-sm text-white/60">
                  Jaguar Land Rover industry project, University of Windsor
                </p>
              </div>
              <p className="text-sm text-white/50">May – Aug 2026, Windsor, Ontario</p>
            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {experienceFocus.map((item) => (
                <div key={item.title} className="border-t border-white/10 pt-6">
                  <h4 className="font-display font-semibold text-[#c4bfff]">{item.title}</h4>
                  <p className="mt-3 text-sm leading-6 text-white/60">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= SKILLS ================= */}

      <section id="skills">
        <div className="mx-auto max-w-6xl px-6 py-28">
          <SectionHeading title="Skills" intro="The tools I use to design, build and ship AI applications." />

          <div className="mt-14 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="border-t border-black/[0.08] pt-6">
                <h3 className="font-display text-lg font-semibold">{category}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg bg-white px-3 py-1.5 text-sm text-[#4f4f4f] ring-1 ring-black/[0.06]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= EDUCATION & CERTIFICATIONS ================= */}

      <section className="border-t border-black/[0.06] bg-white">
        <div className="mx-auto max-w-6xl px-6 py-28">
          <SectionHeading title="Certifications" />

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {certifications.map((cert) => (
              <div
                key={cert.name}
                className={`rounded-3xl p-8 ${
                  cert.featured
                    ? "bg-[#5b5bd6] text-white"
                    : "border border-black/[0.07] bg-[#f7f7f4]"
                }`}
              >
                <p
                  className={`font-display text-sm font-semibold ${
                    cert.featured ? "text-white/80" : "text-[#5b5bd6]"
                  }`}
                >
                  {cert.code}
                </p>
                <h3 className="font-display mt-4 text-lg font-semibold leading-snug">{cert.name}</h3>
                <p className={`mt-2 text-sm ${cert.featured ? "text-white/70" : "text-[#6b6b6b]"}`}>
                  {cert.issuer}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-24">
            <SectionHeading title="Education" />

            <div className="mt-10 divide-y divide-black/[0.07] border-y border-black/[0.07]">
              {education.map((ed) => (
                <div
                  key={ed.degree}
                  className="flex flex-col justify-between gap-2 py-6 md:flex-row md:items-baseline"
                >
                  <div>
                    <h3 className="font-display text-xl font-semibold">{ed.degree}</h3>
                    <p className="mt-1 text-sm text-[#6b6b6b]">{ed.school}</p>
                  </div>
                  <p className="text-sm text-[#8a8a8a]">{ed.period}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= CONTACT ================= */}

      <section id="contact" className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-[#5b5bd6] p-8 text-white md:p-14">
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

            <div className="relative">
              <h2 className="font-display max-w-3xl text-4xl font-semibold tracking-[-0.035em] md:text-6xl">
                Let&apos;s build something intelligent.
              </h2>

              <p className="mt-6 max-w-[56ch] text-base leading-7 text-white/75">
                I&apos;m open to AI Engineer, GenAI Developer and data roles across Canada,
                and happy to relocate. Email is the quickest way to reach me.
              </p>

              <a
                href="mailto:monisha4710@gmail.com"
                className="font-display mt-8 inline-block text-2xl font-semibold underline decoration-white/40 underline-offset-8 hover:decoration-white md:text-3xl"
              >
                monisha4710@gmail.com
              </a>

              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="https://www.linkedin.com/in/monisha-thandavamoorthy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#171717] hover:bg-[#f2f2ee]"
                >
                  LinkedIn
                </a>
                <a
                  href="https://github.com/monishaahirnom"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
                >
                  GitHub
                </a>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
                >
                  Resume
                </a>
              </div>
            </div>
          </div>

          <footer className="py-10 text-center text-sm text-[#8a8a8a]">
            © 2026 Monisha Thandavamoorthy
          </footer>
        </div>
      </section>
    </main>
  );
}
