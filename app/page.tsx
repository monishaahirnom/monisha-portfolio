const projects = [
  {
    number: "01",
    category: "AI ENGINEERING",
    title: "Automotive Multi-Agent AI",
    description:
      "A multi-agent conversational AI system designed for automotive infotainment. Built an orchestrator agent that decomposes natural-language queries and routes tasks to specialized worker agents.",
    technologies: [
      "Python",
      "FastAPI",
      "Gemini 2.5 Flash",
      "Multi-Agent AI",
      "REST APIs",
    ],
  },
  {
    number: "02",
    category: "GENERATIVE AI",
    title: "DreamTale",
    description:
      "An AI-driven cross-platform application integrating OpenAI with a Supabase PostgreSQL backend for authentication, data management, and application functionality.",
    technologies: [
      "Flutter",
      "OpenAI API",
      "Python",
      "Supabase",
      "PostgreSQL",
    ],
  },
  {
    number: "03",
    category: "DATA & BACKEND",
    title: "Flight Performance Analytics",
    description:
      "A data warehouse and analytics platform processing more than 7 million flight records through an automated ETL pipeline and optimized REST APIs.",
    technologies: [
      "Python",
      "SQL Server",
      "FastAPI",
      "React",
      "Pandas",
    ],
  },
];

const skills = {
  "Generative AI": [
    "Google Gemini",
    "OpenAI",
    "LLMs",
    "Prompt Engineering",
    "RAG",
    "Multi-Agent Systems",
  ],
  "AI Frameworks": [
    "LangGraph",
    "LangChain",
    "CrewAI",
    "AutoGen",
    "LangSmith",
  ],
  Backend: [
    "Python",
    "FastAPI",
    "Django",
    "Node.js",
    "React",
    "REST APIs",
  ],
  "Cloud & DevOps": [
    "Azure",
    "AWS",
    "Docker",
    "GitHub Actions",
    "CI/CD",
  ],
};

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f7f4] text-[#171717]">

      {/* ================= NAVIGATION ================= */}

      <nav className="fixed left-0 right-0 top-0 z-50">
        <div className="mx-auto mt-4 flex max-w-6xl items-center justify-between rounded-full border border-black/[0.07] bg-white/85 px-5 py-3 shadow-[0_10px_35px_rgba(0,0,0,0.06)] backdrop-blur-xl md:px-7">

          <a
            href="#home"
            className="text-lg font-bold tracking-tight text-[#171717]"
          >
            Monisha
            <span className="text-[#5b5bd6]">.</span>
          </a>

          <div className="hidden items-center gap-7 text-sm text-[#666666] md:flex">
            <a
              href="#about"
              className="transition hover:text-[#5b5bd6]"
            >
              About
            </a>

            <a
              href="#projects"
              className="transition hover:text-[#5b5bd6]"
            >
              Projects
            </a>

            <a
              href="#experience"
              className="transition hover:text-[#5b5bd6]"
            >
              Experience
            </a>

            <a
              href="#skills"
              className="transition hover:text-[#5b5bd6]"
            >
              Skills
            </a>

            <a
              href="#contact"
              className="transition hover:text-[#5b5bd6]"
            >
              Contact
            </a>
          </div>

          <a
            href="#contact"
            className="rounded-full bg-[#171717] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#5b5bd6]"
          >
            Let&apos;s Talk
          </a>
        </div>
      </nav>


      {/* ================= HERO ================= */}

      <section
        id="home"
        className="relative flex min-h-screen items-center overflow-hidden px-6"
      >

        {/* Soft background shapes */}

        <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-[#8b7cf6]/10 blur-[120px]" />

        <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-[#5b5bd6]/10 blur-[120px]" />

        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-16 pb-20 pt-36 lg:grid-cols-[1.15fr_0.85fr]">

          {/* HERO LEFT */}

          <div>

            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-black/[0.07] bg-white px-4 py-2 text-xs font-medium text-[#555555] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              Open to AI / GenAI opportunities
            </div>

            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.28em] text-[#5b5bd6]">
              GenAI Developer · AI Engineer
            </p>

            <h1 className="max-w-3xl text-5xl font-bold leading-[1.03] tracking-[-0.04em] sm:text-6xl lg:text-[76px]">

              Hi, I&apos;m{" "}

              <span className="text-[#5b5bd6]">
                Monisha.
              </span>

              <span className="mt-2 block text-[#222222]">
                I build intelligent
              </span>

              <span className="block text-[#777777]">
                AI-powered systems.
              </span>

            </h1>

            <p className="mt-8 max-w-2xl text-base leading-8 text-[#666666] md:text-lg">
              I build LLM-powered applications, multi-agent systems,
              and production-oriented backend services using Python,
              FastAPI, Google Gemini, OpenAI, RAG, and modern AI frameworks.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">

              <a
                href="#projects"
                className="group rounded-full bg-[#171717] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-black/10 transition duration-300 hover:-translate-y-1 hover:bg-[#5b5bd6]"
              >
                Explore My Work
                <span className="ml-2 transition group-hover:translate-x-1">
                  →
                </span>
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                className="rounded-full border border-black/10 bg-white px-7 py-3.5 text-sm font-semibold text-[#333333] shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#5b5bd6]/40 hover:text-[#5b5bd6]"
              >
                Download Resume
              </a>

            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3 text-sm text-[#777777]">

              <span>Toronto, Ontario</span>

              <span className="text-[#c0c0c0]">•</span>

              <span>Open to relocation</span>

              <span className="text-[#c0c0c0]">•</span>

              <span>Hybrid / Remote</span>

            </div>

          </div>


          {/* HERO PHOTO */}

          <div className="flex justify-center lg:justify-end">

            <div className="relative">

              {/* Outer glow */}

              <div className="absolute -inset-6 rounded-[3rem] bg-[#5b5bd6]/10 blur-3xl" />

              {/* Photo */}

              <div className="relative h-[470px] w-[350px] overflow-hidden rounded-[2.5rem] border border-black/[0.07] bg-white p-2 shadow-[0_30px_80px_rgba(0,0,0,0.12)] sm:h-[520px] sm:w-[390px]">

                <img
                  src="/profile.jpg"
                  alt="Monisha Thandavamoorthy"
                  className="h-full w-full rounded-[2rem] object-cover object-top"
                />

              </div>

              {/* Floating badge */}

              <div className="absolute -bottom-6 -left-6 rounded-2xl border border-black/[0.07] bg-white px-5 py-4 shadow-[0_15px_40px_rgba(0,0,0,0.1)]">

                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#999999]">
                  Building with
                </p>

                <p className="mt-1 text-sm font-bold text-[#5b5bd6]">
                  LLMs · Agents · RAG
                </p>

              </div>

              {/* Small decorative card */}

              <div className="absolute -right-5 top-12 hidden rounded-2xl border border-black/[0.07] bg-white px-4 py-3 shadow-[0_15px_40px_rgba(0,0,0,0.08)] sm:block">

                <p className="text-xs font-semibold text-[#333333]">
                  AI Engineer
                </p>

                <p className="mt-1 text-[10px] text-[#888888]">
                  Python · FastAPI · Gemini
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= EXPERTISE STRIP ================= */}

      <section className="border-y border-black/[0.06] bg-white">

        <div className="mx-auto grid max-w-6xl md:grid-cols-3">

          <div className="border-b border-black/[0.06] p-8 md:border-b-0 md:border-r">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#999999]">
              01
            </p>

            <h3 className="mt-3 text-xl font-bold">
              Generative AI
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#777777]">
              LLM applications, RAG, prompt engineering, Gemini and OpenAI.
            </p>
          </div>


          <div className="border-b border-black/[0.06] p-8 md:border-b-0 md:border-r">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#999999]">
              02
            </p>

            <h3 className="mt-3 text-xl font-bold">
              AI Systems
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#777777]">
              Multi-agent systems, orchestration and AI-powered workflows.
            </p>
          </div>


          <div className="p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#999999]">
              03
            </p>

            <h3 className="mt-3 text-xl font-bold">
              Software Engineering
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#777777]">
              Python, FastAPI, REST APIs, cloud infrastructure and backend systems.
            </p>
          </div>

        </div>

      </section>


      {/* ================= ABOUT ================= */}

      <section id="about" className="border-b border-black/[0.06]">

        <div className="mx-auto max-w-6xl px-6 py-28">

          <div className="grid gap-16 md:grid-cols-[0.8fr_1.2fr]">

            <div>

              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#5b5bd6]">
                About Me
              </p>

              <h2 className="mt-5 text-4xl font-bold leading-tight tracking-tight md:text-5xl">
                Turning AI concepts into working software.
              </h2>

            </div>


            <div className="space-y-6 text-base leading-8 text-[#666666]">

              <p>
                I&apos;m a GenAI Developer with hands-on experience designing
                and developing LLM-powered applications, multi-agent systems,
                backend services, and AI-driven software.
              </p>

              <p>
                During my AI Engineering Internship with Jaguar Land Rover,
                I contributed to an end-to-end multi-agent conversational
                system, building an orchestration layer with FastAPI and
                integrating Google Gemini 2.5 Flash.
              </p>

              <p>
                My interests include Generative AI, LLM applications,
                multi-agent systems, RAG, backend engineering, and
                production-oriented AI systems.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* ================= PROJECTS ================= */}

      <section id="projects">

        <div className="mx-auto max-w-6xl px-6 py-28">

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">

            <div>

              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#5b5bd6]">
                Selected Work
              </p>

              <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
                Projects that solve problems.
              </h2>

            </div>

            <p className="max-w-sm text-sm leading-6 text-[#777777]">
              A selection of AI, backend, and data engineering projects.
            </p>

          </div>


          <div className="mt-14 space-y-5">

            {projects.map((project) => (

              <article
                key={project.number}
                className="group rounded-[2rem] border border-black/[0.07] bg-white p-7 shadow-[0_10px_40px_rgba(0,0,0,0.035)] transition duration-300 hover:-translate-y-1 hover:border-[#5b5bd6]/30 hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)] md:p-9"
              >

                <div className="grid gap-8 md:grid-cols-[80px_1fr_auto]">

                  <div>

                    <p className="text-sm font-bold text-[#5b5bd6]">
                      {project.number}
                    </p>

                  </div>


                  <div>

                    <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#999999]">
                      {project.category}
                    </p>

                    <h3 className="mt-3 text-2xl font-bold tracking-tight">
                      {project.title}
                    </h3>

                    <p className="mt-4 max-w-3xl text-sm leading-7 text-[#6f6f6f]">
                      {project.description}
                    </p>


                    <div className="mt-6 flex flex-wrap gap-2">

                      {project.technologies.map((technology) => (

                        <span
                          key={technology}
                          className="rounded-full border border-black/[0.07] bg-[#f7f7f4] px-3 py-1.5 text-xs font-medium text-[#666666]"
                        >
                          {technology}
                        </span>

                      ))}

                    </div>

                  </div>


                  <div className="flex items-start md:justify-end">

                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-black/[0.08] text-lg text-[#555555] transition duration-300 group-hover:border-[#5b5bd6] group-hover:bg-[#5b5bd6] group-hover:text-white">
                      ↗
                    </span>

                  </div>

                </div>

              </article>

            ))}

          </div>

        </div>

      </section>


      {/* ================= EXPERIENCE ================= */}

      <section id="experience" className="bg-[#171717] text-white">

        <div className="mx-auto max-w-6xl px-6 py-28">

          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#9c94ff]">
            Experience
          </p>

          <div className="mt-5 flex flex-col justify-between gap-5 md:flex-row md:items-end">

            <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
              Building AI systems in industry.
            </h2>

            <p className="text-sm text-white/45">
              May 2026 — Aug 2026
            </p>

          </div>


          <div className="mt-14 rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 md:p-10">

            <div className="flex flex-col justify-between gap-5 md:flex-row">

              <div>

                <h3 className="text-2xl font-bold">
                  Jaguar Land Rover
                </h3>

                <p className="mt-2 text-sm text-white/50">
                  AI Engineering Intern · Windsor, Ontario
                </p>

              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#5b5bd6] text-lg">
                AI
              </div>

            </div>


            <div className="mt-12 grid gap-8 md:grid-cols-3">

              <div className="border-t border-white/10 pt-6">

                <p className="text-xs font-semibold text-[#9c94ff]">
                  01
                </p>

                <h4 className="mt-3 font-semibold">
                  Multi-Agent Architecture
                </h4>

                <p className="mt-3 text-sm leading-6 text-white/45">
                  Built an orchestrator agent to decompose user queries
                  and route tasks to specialized worker agents.
                </p>

              </div>


              <div className="border-t border-white/10 pt-6">

                <p className="text-xs font-semibold text-[#9c94ff]">
                  02
                </p>

                <h4 className="mt-3 font-semibold">
                  LLM Integration
                </h4>

                <p className="mt-3 text-sm leading-6 text-white/45">
                  Integrated Google Gemini 2.5 Flash for intent
                  classification, index extraction, and response synthesis.
                </p>

              </div>


              <div className="border-t border-white/10 pt-6">

                <p className="text-xs font-semibold text-[#9c94ff]">
                  03
                </p>

                <h4 className="mt-3 font-semibold">
                  AI Backend Services
                </h4>

                <p className="mt-3 text-sm leading-6 text-white/45">
                  Developed and tested backend services for navigation,
                  telemetry, controls, memory, and infotainment functionality.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= SKILLS ================= */}

      <section id="skills">

        <div className="mx-auto max-w-6xl px-6 py-28">

          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#5b5bd6]">
            Toolkit
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
            Technologies I work with.
          </h2>


          <div className="mt-14 grid gap-5 md:grid-cols-2">

            {Object.entries(skills).map(([category, items]) => (

              <div
                key={category}
                className="rounded-[2rem] border border-black/[0.07] bg-white p-7 shadow-[0_10px_40px_rgba(0,0,0,0.035)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(0,0,0,0.07)]"
              >

                <h3 className="text-lg font-bold">
                  {category}
                </h3>

                <div className="mt-6 flex flex-wrap gap-2">

                  {items.map((item) => (

                    <span
                      key={item}
                      className="rounded-xl bg-[#f2f2ee] px-3 py-2 text-sm font-medium text-[#555555]"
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


      {/* ================= EDUCATION ================= */}

      <section className="border-t border-black/[0.06] bg-white">

        <div className="mx-auto max-w-6xl px-6 py-28">

          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#5b5bd6]">
            Education
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight">
            Academic foundation.
          </h2>


          <div className="mt-12 grid gap-5 md:grid-cols-2">

            <div className="rounded-[2rem] border border-black/[0.07] bg-[#f7f7f4] p-8">

              <p className="text-xs font-semibold text-[#999999]">
                2025 — 2026
              </p>

              <h3 className="mt-4 text-xl font-bold">
                Master of Applied Computing
              </h3>

              <p className="mt-2 text-sm text-[#777777]">
                University of Windsor · Ontario, Canada
              </p>

            </div>


            <div className="rounded-[2rem] border border-black/[0.07] bg-[#f7f7f4] p-8">

              <p className="text-xs font-semibold text-[#999999]">
                2020 — 2024
              </p>

              <h3 className="mt-4 text-xl font-bold">
                Bachelor of Computer Science
              </h3>

              <p className="mt-2 text-sm text-[#777777]">
                Prince College of Engineering & Technology · India
              </p>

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

              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/60">
                Get in touch
              </p>

              <h2 className="mt-5 max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">
                Let&apos;s build something intelligent.
              </h2>

              <p className="mt-6 max-w-2xl text-base leading-7 text-white/70">
                I&apos;m currently exploring entry-level opportunities in
                Generative AI, AI Engineering, Machine Learning, and
                LLM application development.
              </p>


              <div className="mt-9 flex flex-wrap gap-3">

                <a
                  href="mailto:monisha4710@gmail.com"
                  className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#171717] transition hover:-translate-y-1 hover:bg-[#f2f2ee]"
                >
                  Email Me
                </a>


                <a
                  href="https://www.linkedin.com/in/monisha-thandavamoorthy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-white/10"
                >
                  LinkedIn
                </a>


                <a
                  href="https://github.com/monishaahirnom?tab=projects"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-white/10"
                >
                  GitHub
                </a>

              </div>

            </div>

          </div>


          <footer className="py-10 text-center text-sm text-[#999999]">
            © 2026 Monisha Thandavamoorthy · Built with Next.js
          </footer>

        </div>

      </section>

    </main>
  );
}