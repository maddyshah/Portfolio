import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Download,
  ExternalLink,
} from "lucide-react";

const projects = [
  {
    title: "JobPilot AI",
    subtitle: "AI-powered career assistant for job seekers",
    problem:
      "Job seekers spend significant time tailoring resumes, cover letters and applications to each job description.",
    solution:
      "Built a mobile application that analyzes resumes, matches jobs, generates cover letters and supports recruiter outreach using LLMs.",
    stack: ["React Native", "FastAPI", "Python", "LLMs", "Vector Search", "REST APIs"],
    impact: [
      "Automated resume analysis",
      "Personalized cover letter generation",
      "Improved application preparation workflow",
    ],
  },
  {
    title: "AI-Powered Travel Planner",
    subtitle: "Personalized itinerary generation with document-based chatbot",
    problem:
      "Travel planning requires searching multiple sources and organizing fragmented information.",
    solution:
      "Developed a travel planning app that creates itineraries based on destination, trip length and preferences, with a chatbot powered by retrieved guide documents.",
    stack: ["React Native", "FastAPI", "RAG", "ChromaDB", "Python", "LLM Integration"],
    impact: [
      "Personalized trip planning",
      "Knowledge-base retrieval",
      "Conversational travel support",
    ],
  },
  {
    title: "Interviewly",
    subtitle: "AI interview preparation platform",
    problem:
      "Candidates need structured technical, coding and behavioral interview preparation.",
    solution:
      "Created a mobile interview preparation app that generates technical, coding, behavioral and scenario-based questions using LLMs.",
    stack: ["React Native", "Node.js", "LLM APIs", "REST APIs", "JavaScript"],
    impact: [
      "Dynamic interview question generation",
      "Structured preparation workflow",
      "Backend APIs for generation and evaluation",
    ],
  },
  {
    title: "KidCourier",
    subtitle: "Child transportation and ride-booking platform",
    problem:
      "Child transportation platforms require reliable trip management, GPS tracking, authentication and real-time updates.",
    solution:
      "Led full-stack development of mobile applications, backend services, REST APIs and admin dashboards for a ride-booking platform.",
    stack: [
      "React Native",
      "Node.js",
      "Firebase",
      "GPS Tracking",
      "Maps APIs",
      "Push Notifications",
    ],
    impact: [
      "Route monitoring",
      "Trip management",
      "Authentication",
      "Payment and location service integration",
    ],
  },
];

const skills = {
  "Mobile Development": [
    "React Native",
    "TypeScript",
    "JavaScript",
    "Expo",
    "Redux",
    "Android",
    "iOS",
  ],
  "Backend Development": [
    "Node.js",
    "Express.js",
    "FastAPI",
    "Python",
    "REST APIs",
    "Authentication",
    "Firebase",
  ],
  "Generative AI": [
    "LLM Integration",
    "RAG",
    "AI Chatbots",
    "Prompt Engineering",
    "ChromaDB",
    "Vector Databases",
    "Semantic Search",
  ],
  "Engineering Practices": [
    "Git",
    "CI/CD",
    "Agile",
    "API Integration",
    "Database Design",
    "Full-Stack Development",
  ],
};

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#home" className="font-semibold tracking-tight text-slate-900">
            Ahmad Ali
          </a>

          <div className="hidden gap-6 text-sm text-slate-600 md:flex">
            <a href="#projects" className="hover:text-slate-950">
              Projects
            </a>
            <a href="#skills" className="hover:text-slate-950">
              Skills
            </a>
            <a href="#experience" className="hover:text-slate-950">
              Experience
            </a>
            <a href="#contact" className="hover:text-slate-950">
              Contact
            </a>
          </div>
        </div>
      </nav>

      <section
        id="home"
        className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-20 md:grid-cols-[1.2fr_0.8fr]"
      >
        <div>
          <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-sm text-slate-600 shadow-sm">
            Frankfurt am Main, Germany · Open to roles in Germany & remote
          </span>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-950 md:text-6xl">
            React Native, Full-Stack & Generative AI Engineer
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            I build scalable mobile applications, backend APIs and AI-powered
            products using React Native, TypeScript, Node.js, FastAPI, Python and
            Large Language Models.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-medium text-white shadow-sm hover:bg-blue-700"
            >
              View Projects <ArrowRight size={18} />
            </a>

            <a
              href="/React native and Generative Ai cv.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 font-medium text-slate-900 shadow-sm hover:bg-slate-100"
            >
              Download CV <Download size={18} />
            </a>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60">
          <h2 className="text-xl font-semibold text-slate-950">
            German-market profile
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            Germany-based developer with 5+ years of experience delivering
            mobile apps, backend systems, REST APIs and AI applications from
            concept to deployment.
          </p>

          <div className="mt-6 grid gap-3 text-sm text-slate-700">
            <p>
              <strong className="text-slate-950">Current focus:</strong>{" "}
              AI-powered mobile applications
            </p>
            <p>
              <strong className="text-slate-950">Education:</strong> M.Sc.
              Computer Science, TU Ilmenau
            </p>
            <p>
              <strong className="text-slate-950">Languages:</strong> English,
              German B1, Urdu
            </p>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-6xl px-6 py-16">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60 md:p-10">
          <h2 className="text-3xl font-bold text-slate-950">About Me</h2>

          <p className="mt-5 max-w-4xl leading-8 text-slate-600">
            I am a Full-Stack and Mobile Application Developer currently
            pursuing a Master's degree in Computer Science at Technische
            Universität Ilmenau. I specialize in building production-ready mobile
            applications and integrating Generative AI technologies into
            practical software products. My work combines clean user experience,
            robust backend architecture and intelligent automation.
          </p>
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="text-3xl font-bold text-slate-950">
              Featured Projects
            </h2>
            <p className="mt-3 text-slate-600">
              Case-study format for recruiters, hiring managers and ATS keyword
              relevance.
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xl shadow-slate-200/60"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-semibold text-slate-950">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-slate-600">{project.subtitle}</p>
                </div>
                <ExternalLink size={18} className="text-slate-400" />
              </div>

              <div className="mt-6 space-y-4 text-sm leading-7 text-slate-700">
                <p>
                  <strong className="text-slate-950">Problem:</strong>{" "}
                  {project.problem}
                </p>
                <p>
                  <strong className="text-slate-950">Solution:</strong>{" "}
                  {project.solution}
                </p>

                <div>
                  <strong className="text-slate-950">Impact:</strong>
                  <ul className="mt-2 list-disc pl-5 text-slate-600">
                    {project.impact.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm text-slate-600"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="skills" className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-3xl font-bold text-slate-950">Technical Skills</h2>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {Object.entries(skills).map(([group, items]) => (
            <div
              key={group}
              className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xl shadow-slate-200/60"
            >
              <h3 className="text-xl font-semibold text-slate-950">{group}</h3>

              <div className="mt-5 flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm text-slate-600"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="experience" className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-3xl font-bold text-slate-950">
          Experience & Education
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xl shadow-slate-200/60">
            <h3 className="text-xl font-semibold text-slate-950">
              Lead Full-Stack Developer
            </h3>
            <p className="mt-1 text-slate-600">Protecgaint · 2021–2022</p>
            <p className="mt-4 leading-7 text-slate-600">
              Led development of KidCourier, including mobile apps, backend
              services, REST APIs, dashboards, GPS tracking and deployment
              support.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xl shadow-slate-200/60">
            <h3 className="text-xl font-semibold text-slate-950">
              React Native Developer
            </h3>
            <p className="mt-1 text-slate-600">KK IT Solutions · 2020</p>
            <p className="mt-4 leading-7 text-slate-600">
              Built a cross-platform React Native application using NFC-enabled
              digital business card technology, authentication and API
              integration.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xl shadow-slate-200/60">
            <h3 className="text-xl font-semibold text-slate-950">
              M.Sc. Computer Science
            </h3>
            <p className="mt-1 text-slate-600">
              Technische Universität Ilmenau · 2022–Present
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xl shadow-slate-200/60">
            <h3 className="text-xl font-semibold text-slate-950">
              B.Sc. Computer Engineering
            </h3>
            <p className="mt-1 text-slate-600">UET Taxila · 2014–2018</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="rounded-3xl bg-slate-900 p-8 text-white shadow-xl md:p-10">
          <h2 className="text-3xl font-bold">Why hire me?</h2>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <div>
              <h3 className="mb-2 text-lg font-semibold text-white">
                Experience
              </h3>
              <p className="leading-7 text-slate-300">
                5+ years building mobile, backend and AI-powered applications.
              </p>
            </div>

            <div>
              <h3 className="mb-2 text-lg font-semibold text-white">
                Technical Depth
              </h3>
              <p className="leading-7 text-slate-300">
                Strong mix of React Native, TypeScript, FastAPI, Node.js and LLM
                integration.
              </p>
            </div>

            <div>
              <h3 className="mb-2 text-lg font-semibold text-white">
                Germany-Based
              </h3>
              <p className="leading-7 text-slate-300">
                Germany-based, English professional proficiency and German B1.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-6 py-16 pb-24">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60 md:p-10">
          <h2 className="text-3xl font-bold text-slate-950">Contact</h2>

          <p className="mt-4 text-slate-600">
            Available for full-time software engineering roles, freelance
            projects and AI application development.
          </p>

          <div className="mt-8 grid gap-4 text-slate-700 md:grid-cols-2">
            <a
              className="flex items-center gap-3 hover:text-blue-600"
              href="mailto:imahmad992@gmail.com"
            >
              <Mail size={18} /> imahmad992@gmail.com
            </a>

            <a
              className="flex items-center gap-3 hover:text-blue-600"
              href="tel:+4917642973938"
            >
              <Phone size={18} /> +49 176 42973938
            </a>

            <p className="flex items-center gap-3">
              <MapPin size={18} /> Frankfurt am Main, Germany
            </p>

            <a className="flex items-center gap-3 hover:text-blue-600" href="#">
              <Linkedin size={18} /> LinkedIn
            </a>

            <a className="flex items-center gap-3 hover:text-blue-600" href="#">
              <Github size={18} /> GitHub
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}