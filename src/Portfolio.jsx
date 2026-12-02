import React, { useState, useEffect, useRef } from "react";
import {
  Terminal,
  Code2,
  FolderGit2,
  Cpu,
  Mail,
  Phone,
  MessageSquare,
  ExternalLink,
  GitBranch,
  Copy,
  Check,
  ChevronRight,
  Database,
  Monitor,
  Server,
  X,
  Send,
  User,
  Download,
} from "lucide-react";

const DEVELOPER_INFO = {
  name: "Samkelo Mazibuko",
  role: "Full-Stack Web, Mobile & Desktop Developer",
  location: "East London, South Africa",
  githubUsername: "Samkelo-12",
  githubUrl: "https://github.com/Samkelo-12",
  email: "samkelorah@gmail.com",
  phoneDisplay: "069 887 2436",
  whatsappNumber: "27698872436",
  availability: "Available for freelance websites, web apps & custom software",
  // Put your CV PDF in /public and set the path here (e.g. "/Samkelo-Mazibuko-CV.pdf").
  // The "Download CV" button only appears once this is filled in.
  cvUrl: "",
};

const PROJECTS = [
  {
    id: "704-eatery-yard",
    title: "704 Eatery Yard",
    category: "Full-Stack Web App",
    status: "In Development",
    year: "2026",
    image: "/projects/704-eatery.jpg",
    liveUrl: "https://github.com/Samkelo-12/704-eatery-yard",
    repoUrl: "https://github.com/Samkelo-12/704-eatery-yard",
    summary:
      "A flame-grill and shisanyama restaurant ordering web application featuring interactive weight and portion pricing, a live kitchen queue, owner stock controls, and online order dispatch.",
    highlights: [
      "Custom Flame Grill & Charcoal UI built with React, Vite & Tailwind CSS",
      "Dynamic portion & weight selectors (Fried Chips sizes & Shisanyama weight pricing)",
      "Multi-role system views: Customer Ordering, Kitchen Queue & Owner Dashboard",
      "Direct WhatsApp receipt dispatch & table reservation flow",
    ],
    stack: ["React", "Vite", "Tailwind CSS", "Supabase"],
  },
  {
    id: "educard12",
    title: "EduCard",
    category: "Mobile App & Admin Portal",
    status: "Active Development",
    year: "2026",
    image: "/projects/educard.png",
    liveUrl: "https://github.com/Samkelo-12",
    repoUrl: "https://github.com/Samkelo-12",
    summary:
      "A digital student card, student transport application portal, class timetable and attendance recording and tracking system engineered for Walter Sisulu University.",
    highlights: [
      "Type-safe form validation and cascading programme filters using Zod & TanStack Router",
      "Document upload previews and real-time application status tracking",
      "Administrative verification dashboard powered by Supabase",
      "Designed around Jakob Nielsen's usability heuristics for clarity and speed",
    ],
    stack: ["TypeScript", "React", "TanStack Router", "Supabase"],
  },
  {
    id: "blade-and-co",
    title: "Blade & Co. Barbershop",
    category: "Business Website",
    status: "In Development",
    year: "2026",
    image: "/projects/blade-and-co.png",
    liveUrl: "https://github.com/Samkelo-12",
    repoUrl: "https://github.com/Samkelo-12",
    summary:
      "A high-contrast black-and-gold barbershop website with tabbed service menus, haircut lookbook galleries, and direct appointment booking deployed via GitHub and Netlify.",
    highlights: [
      "Clean multi-tab navigation architecture over single long-scroll pages",
      "Responsive service pricing cards, gallery showcase & location details",
      "Automated CI/CD deployment pipeline via GitHub and Netlify",
    ],
    stack: ["React", "Vite", "Tailwind CSS", "Netlify"],
  },
];

const TECH_STACK = [
  {
    group: "Frontend & Web",
    icon: Code2,
    items: [
      { name: "React", level: "Core" },
      { name: "TypeScript", level: "Core" },
      { name: "JavaScript (ES6+)", level: "Core" },
      { name: "Tailwind CSS", level: "Core" },
      { name: "Vite", level: "Core" },
      { name: "TanStack Router", level: "Proficient" },
    ],
  },
  {
    group: "Backend, Data & Auth",
    icon: Database,
    items: [
      { name: "Supabase (Postgres & Auth)", level: "Core" },
      { name: "Zod Validation", level: "Proficient" },
      { name: "SQL & Relational Modeling", level: "Proficient" },
      { name: "Python", level: "Proficient" },
      { name: "REST APIs", level: "Core" },
    ],
  },
  {
    group: "Desktop & Mobile",
    icon: Monitor,
    items: [
      { name: "Java", level: "Proficient" },
      { name: "C# / Windows Forms", level: "Proficient" },
      { name: "Android Studio", level: "Proficient" },
      { name: "Responsive PWA Design", level: "Core" },
    ],
  },
  {
    group: "DevOps & Workflow",
    icon: Server,
    items: [
      { name: "Git & GitHub", level: "Core" },
      { name: "Netlify CI/CD", level: "Core" },
      { name: "PowerShell & CLI", level: "Core" },
      { name: "UI Prototyping & Asset Prep", level: "Proficient" },
    ],
  },
];

function BinaryRainCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");

    let animationFrameId;
    const fontSize = 14;
    let columns = 0;
    let drops = [];

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
      columns = Math.floor(canvas.width / fontSize);
      drops = Array.from({ length: columns }, () =>
        Math.floor(Math.random() * -40)
      );
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    let lastTime = 0;
    const fpsInterval = 55;

    const draw = (timestamp) => {
      animationFrameId = requestAnimationFrame(draw);
      if (timestamp - lastTime < fpsInterval) return;
      lastTime = timestamp;

      ctx.fillStyle = "rgba(9, 11, 16, 0.14)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `${fontSize}px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`;

      for (let i = 0; i < drops.length; i++) {
        const bit = Math.random() > 0.5 ? "1" : "0";
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        if (Math.random() > 0.88) {
          ctx.fillStyle = "rgba(110, 231, 183, 0.95)";
        } else {
          ctx.fillStyle = "rgba(16, 185, 129, 0.48)";
        }

        ctx.fillText(bit, x, y);

        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    animationFrameId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-100"
    />
  );
}

function ProjectThumbnail({ project }) {
  const [imgError, setImgError] = useState(false);

  const fallbackStyles = {
    "704-eatery-yard":
      "from-amber-950 via-zinc-900 to-orange-950 text-amber-400",
    educard12: "from-cyan-950 via-zinc-900 to-emerald-950 text-cyan-400",
    "blade-and-co":
      "from-yellow-950 via-zinc-950 to-zinc-900 text-yellow-400",
  };

  if (!imgError && project.image) {
    return (
      <div className="relative h-48 w-full overflow-hidden border-b border-zinc-800/80 bg-zinc-950">
        <img
          src={project.image}
          alt={`${project.title} preview`}
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/60 via-transparent to-transparent" />
      </div>
    );
  }

  return (
    <div
      className={`relative flex h-48 w-full flex-col justify-between overflow-hidden border-b border-zinc-800/80 bg-gradient-to-br p-5 ${
        fallbackStyles[project.id] ||
        "from-emerald-950 via-zinc-900 to-zinc-950 text-emerald-400"
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="rounded-md border border-white/10 bg-black/40 px-2.5 py-1 font-mono text-[11px] text-zinc-200 backdrop-blur-sm">
          {project.category}
        </span>
        <span className="font-mono text-xs opacity-80">{project.year}</span>
      </div>
      <div>
        <div className="font-mono text-xs uppercase tracking-widest opacity-75">
          // {project.id}
        </div>
        <div className="mt-1 text-lg font-bold text-white">{project.title}</div>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("overview");
  const [selectedProject, setSelectedProject] = useState(null);
  const [copiedField, setCopiedField] = useState("");
  const [contactForm, setContactForm] = useState({
    name: "",
    projectType: "Business Website",
    message: "",
  });

  // Automatically highlight the active section in the top nav as the user scrolls
  useEffect(() => {
    const sectionIds = ["overview", "projects", "stack", "contact"];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close the project modal with Escape and lock page scroll while it is open
  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedProject]);

  const scrollToSection = (id) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleCopy = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(label);
      setTimeout(() => setCopiedField(""), 2000);
    } catch {
      setCopiedField("");
    }
  };

  const handleWhatsAppInquiry = (e) => {
    e.preventDefault();
    const text = [
      "Hi Samkelo! I visited your developer portfolio.",
      "",
      `*Name:* ${contactForm.name || "Prospective Client"}`,
      `*Project Type:* ${contactForm.projectType}`,
      `*Details:* ${
        contactForm.message || "I would like to discuss a project."
      }`,
    ].join("\n");
    window.open(
      `https://wa.me/${DEVELOPER_INFO.whatsappNumber}?text=${encodeURIComponent(
        text
      )}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const navItems = [
    { id: "overview", label: "Overview", icon: Terminal },
    { id: "projects", label: "Projects", icon: FolderGit2 },
    { id: "stack", label: "Tech Stack", icon: Cpu },
    { id: "contact", label: "Contact", icon: Mail },
  ];

  return (
    <div className="min-h-screen bg-[#090b10] text-zinc-100 selection:bg-emerald-500/30 selection:text-emerald-200 flex flex-col">
      {/* Top Developer Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[#090b10]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <button
            onClick={() => scrollToSection("overview")}
            aria-label="Back to top"
            className="flex items-center gap-2.5 text-left group cursor-pointer"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 transition group-hover:border-emerald-400">
              <Terminal className="h-4 w-4" />
            </div>
            <div>
              <div className="hidden font-mono text-sm font-semibold tracking-tight text-zinc-100 sm:block">
                {DEVELOPER_INFO.name}
              </div>
              <div className="hidden text-[11px] text-zinc-400 sm:block">
                {DEVELOPER_INFO.role}
              </div>
            </div>
          </button>

          {/* Smooth-Scroll Section Menu */}
          <nav className="flex items-center gap-1 rounded-xl border border-zinc-800 bg-zinc-900/80 p-1">
            {navItems.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeSection === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => scrollToSection(tab.id)}
                  aria-label={tab.label}
                  aria-current={isActive ? "true" : undefined}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs sm:text-sm font-medium transition cursor-pointer ${
                    isActive
                      ? "bg-emerald-500 text-zinc-950 font-semibold shadow-sm"
                      : "text-zinc-400 hover:bg-zinc-800/80 hover:text-zinc-100"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Quick GitHub Link */}
          <a
            href={DEVELOPER_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/90 px-3 py-1.5 font-mono text-xs text-zinc-300 transition hover:border-emerald-500/50 hover:text-emerald-300"
          >
            <GitBranch className="h-3.5 w-3.5 text-emerald-400" />
            <span>@{DEVELOPER_INFO.githubUsername}</span>
          </a>
        </div>
      </header>

      {/* Main Scrollable Content Area */}
      <main className="flex-1">
        {/* SECTION 1: OVERVIEW (With Dynamic Binary Code Background) */}
        <section
          id="overview"
          className="relative scroll-mt-24 overflow-hidden border-b border-zinc-800/70"
        >
          <BinaryRainCanvas />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(9,11,16,0.32)_0%,rgba(9,11,16,0.78)_88%)]"
          />

          <div className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
            <div className="max-w-3xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-zinc-950/80 px-3.5 py-1.5 font-mono text-xs text-emerald-400 backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>{DEVELOPER_INFO.availability}</span>
              </div>

              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl leading-tight">
                Hi, I&apos;m{" "}
                <span className="text-emerald-400">{DEVELOPER_INFO.name}</span>.
                <span className="mt-2 block text-zinc-300 text-2xl sm:text-4xl font-semibold">
                  I build fast, efficient, user centered web, mobile &amp; desktop software.
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
                Based in {DEVELOPER_INFO.location}, I engineer high-performance
                web, mobile, and desktop software that turns real-world ideas
                into production-ready products—from restaurant ordering
                systems and university portals to custom Windows tools, powered
                by <span className="font-medium text-emerald-400">React</span>,{" "}
                <span className="font-medium text-emerald-400">TypeScript</span>
                ,{" "}
                <span className="font-medium text-emerald-400">
                  Tailwind CSS
                </span>
                , and{" "}
                <span className="font-medium text-emerald-400">Supabase</span>.
              </p>

              {/* Primary CTA Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  onClick={() => scrollToSection("projects")}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-400 cursor-pointer"
                >
                  <FolderGit2 className="h-4 w-4" />
                  <span>Explore Projects</span>
                  <ChevronRight className="h-4 w-4" />
                </button>

                <button
                  onClick={() => scrollToSection("contact")}
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-950/80 px-5 py-3 text-sm font-medium text-zinc-100 backdrop-blur-sm transition hover:border-emerald-500/60 hover:text-emerald-300 cursor-pointer"
                >
                  <MessageSquare className="h-4 w-4 text-emerald-400" />
                  <span>Start a Project</span>
                </button>

                <a
                  href={DEVELOPER_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/80 px-4 py-3 font-mono text-xs text-zinc-300 transition hover:border-zinc-600 hover:text-white"
                >
                  <GitBranch className="h-4 w-4" />
                  <span>github.com/{DEVELOPER_INFO.githubUsername}</span>
                </a>
              </div>
            </div>

            {/* Developer Terminal Quick-Stats Card */}
            <div className="mt-14 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-zinc-800/90 bg-zinc-950/85 p-5 backdrop-blur-md">
                <div className="font-mono text-xs text-emerald-400">
                  WEB &amp; FULL-STACK
                </div>
                <div className="mt-2 text-base font-semibold text-white">
                  React, TypeScript &amp; Supabase
                </div>
                <p className="mt-1.5 text-sm text-zinc-400">
                  Web apps with real-time databases, authentication,
                  and responsive Tailwind UIs.
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-800/90 bg-zinc-950/85 p-5 backdrop-blur-md">
                <div className="font-mono text-xs text-emerald-400">
                  DESKTOP &amp; MOBILE
                </div>
                <div className="mt-2 text-base font-semibold text-white">
                  Java, C# WinForms &amp; Android
                </div>
                <p className="mt-1.5 text-sm text-zinc-400">
                  Structured desktop systems and mobile builds tailored to real
                  operational workflows.
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-800/90 bg-zinc-950/85 p-5 backdrop-blur-md">
                <div className="font-mono text-xs text-emerald-400">
                  DEPLOYMENT &amp; CI/CD
                </div>
                <div className="mt-2 text-base font-semibold text-white">
                  GitHub + Netlify Pipelines
                </div>
                <p className="mt-1.5 text-sm text-zinc-400">
                  Clean version control and automated builds that deploy straight from GitHub to Netlify.
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* SECTION 2: FEATURED PROJECTS SHOWCASE */}
        <section
          id="projects"
          className="scroll-mt-24 border-b border-zinc-800/70"
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Featured Projects
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
                Check out some of my recent work that demonstrates my skills and
                approach to problem-solving.
              </p>
            </div>

            <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {PROJECTS.map((project) => (
                <article
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-800/90 bg-[#12151e] transition duration-300 hover:-translate-y-1 hover:border-emerald-500/50 hover:shadow-xl hover:shadow-emerald-950/20 cursor-pointer"
                >
                  <ProjectThumbnail project={project} />

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="text-xl font-bold text-white transition group-hover:text-emerald-400">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-zinc-400 line-clamp-4">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-6">
                      <div className="flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-zinc-800 bg-zinc-900/90 px-3 py-1 font-mono text-[11px] text-zinc-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-zinc-800/70 pt-3.5 text-xs">
                        <button
                          type="button"
                          aria-label={`View details for ${project.title}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedProject(project);
                          }}
                          className="inline-flex items-center gap-1 font-medium text-emerald-400 hover:text-emerald-300 group-hover:text-emerald-300 cursor-pointer"
                        >
                          <span>View Details</span>
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>

                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 font-mono text-zinc-400 hover:text-white"
                        >
                          <GitBranch className="h-3.5 w-3.5" />
                          <span>GitHub</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: TECH STACK */}
        <section
          id="stack"
          className="scroll-mt-24 border-b border-zinc-800/70"
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
            <div className="border-b border-zinc-800 pb-6">
              <div className="font-mono text-xs uppercase tracking-wider text-emerald-400">
              Tools &amp; Architecture
              </div>
              <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
                Technical Stack
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-zinc-400">
                Languages, frameworks, and deployment tools I use to take ideas
                from local prototypes to live production systems.
              </p>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {TECH_STACK.map((category) => {
                const Icon = category.icon;
                return (
                  <div
                    key={category.group}
                    className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h3 className="text-lg font-semibold text-white">
                        {category.group}
                      </h3>
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {category.items.map((skill) => (
                        <div
                          key={skill.name}
                          className="flex items-center justify-between rounded-xl border border-zinc-800/90 bg-zinc-950 px-3.5 py-2.5"
                        >
                          <span className="text-sm font-medium text-zinc-200">
                            {skill.name}
                          </span>
                          <span className="font-mono text-[11px] text-emerald-400">
                            {skill.level}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 4: CONTACT */}
        <section id="contact" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
            <div className="border-b border-zinc-800 pb-6">
              <div className="font-mono text-xs uppercase tracking-wider text-emerald-400">
                Get In Touch
              </div>
              <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
                Let&apos;s Build Something Solid
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-zinc-400">
                Need a business website, custom ordering platform, or software
                prototype? Reach out directly via WhatsApp, email, or GitHub.
              </p>
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-5">
              {/* Direct Contact Cards */}
              <div className="space-y-4 lg:col-span-2">
                {/* WhatsApp / Phone */}
                <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5 text-emerald-400">
                      <Phone className="h-4 w-4" />
                      <span className="font-mono text-xs uppercase">
                        Phone &amp; WhatsApp
                      </span>
                    </div>
                    <button
                      onClick={() => handleCopy(DEVELOPER_INFO.phoneDisplay.replace(/\s/g, ""), "phone")}
                      className="inline-flex items-center gap-1 rounded-md border border-zinc-700 bg-zinc-950 px-2 py-1 font-mono text-[11px] text-zinc-300 hover:border-emerald-500/50 cursor-pointer"
                    >
                      {copiedField === "phone" ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <div className="mt-2 font-mono text-lg font-semibold text-white">
                    {DEVELOPER_INFO.phoneDisplay}
                  </div>
                  <a
                    href={`https://wa.me/${DEVELOPER_INFO.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400 hover:text-emerald-300"
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    <span>Message on WhatsApp</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>

                {/* Email */}
                <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5 text-emerald-400">
                      <Mail className="h-4 w-4" />
                      <span className="font-mono text-xs uppercase">Email</span>
                    </div>
                    <button
                      onClick={() => handleCopy(DEVELOPER_INFO.email, "email")}
                      className="inline-flex items-center gap-1 rounded-md border border-zinc-700 bg-zinc-950 px-2 py-1 font-mono text-[11px] text-zinc-300 hover:border-emerald-500/50 cursor-pointer"
                    >
                      {copiedField === "email" ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <div className="mt-2 font-mono text-base font-semibold text-white break-all">
                    {DEVELOPER_INFO.email}
                  </div>
                  <a
                    href={`mailto:${DEVELOPER_INFO.email}`}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400 hover:text-emerald-300"
                  >
                    <span>Send direct email</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>

                {/* GitHub */}
                <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
                  <div className="flex items-center gap-2.5 text-emerald-400">
                    <GitBranch className="h-4 w-4" />
                    <span className="font-mono text-xs uppercase">GitHub</span>
                  </div>
                  <div className="mt-2 font-mono text-base font-semibold text-white">
                    github.com/{DEVELOPER_INFO.githubUsername}
                  </div>
                  <a
                    href={DEVELOPER_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400 hover:text-emerald-300"
                  >
                    <span>View profile &amp; commits</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              {/* Quick WhatsApp Project Brief Form */}
              <form
                onSubmit={handleWhatsAppInquiry}
                className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 lg:col-span-3 space-y-4"
              >
                <div className="font-mono text-xs text-emerald-400">
                  Instant WhatsApp Brief
                </div>
                <h3 className="text-lg font-semibold text-white">
                  Send a Quick Project Message
                </h3>

                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-400 mb-1.5">
                    Your Name or Business
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="e.g. Thabo · Local Cafe"
                    value={contactForm.name}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, name: e.target.value })
                    }
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-type" className="block text-xs font-medium text-zinc-400 mb-1.5">
                    What do you need built?
                  </label>
                  <select
                    id="contact-type"
                    value={contactForm.projectType}
                    onChange={(e) =>
                      setContactForm({
                        ...contactForm,
                        projectType: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
                  >
                    <option>Business Website</option>
                    <option>Restaurant / Store Ordering Web App</option>
                    <option>Custom Web Portal / Dashboard</option>
                    <option>Desktop or Mobile Application</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-400 mb-1.5">
                    Project Details
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    placeholder="Tell me briefly about your goals, timeline, or features..."
                    value={contactForm.message}
                    onChange={(e) =>
                      setContactForm({
                        ...contactForm,
                        message: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-400 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>Send via WhatsApp ({DEVELOPER_INFO.phoneDisplay})</span>
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Project Case Study Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="w-full max-w-xl rounded-2xl border border-zinc-800 bg-zinc-950 p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="font-mono text-xs text-emerald-400">
                  {selectedProject.category} · {selectedProject.year}
                </div>
                <h3 id="project-modal-title" className="mt-1 text-2xl font-bold text-white">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close project details"
                autoFocus
                onClick={() => setSelectedProject(null)}
                className="rounded-lg border border-zinc-800 p-1.5 text-zinc-400 hover:bg-zinc-900 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-zinc-300">
              {selectedProject.summary}
            </p>

            <div className="mt-5">
              <div className="font-mono text-xs uppercase text-zinc-400">
                Key Engineering Highlights
              </div>
              <ul className="mt-2.5 space-y-2">
                {selectedProject.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-sm text-zinc-300"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {selectedProject.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-zinc-800 bg-zinc-900 px-2.5 py-1 font-mono text-xs text-emerald-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-end gap-3 border-t border-zinc-800 pt-4">
              <a
                href={selectedProject.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-zinc-950 hover:bg-emerald-400"
              >
                <GitBranch className="h-4 w-4" />
                <span>View on GitHub</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Minimal Developer Footer */}
      <footer className="border-t border-zinc-800/80 bg-zinc-950/90 py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-zinc-400 sm:flex-row sm:px-6">
          <div className="font-mono">
            © {new Date().getFullYear()} {DEVELOPER_INFO.name} · Built with
            React, Vite &amp; Tailwind CSS
          </div>
          <div className="flex items-center gap-4 font-mono">
            <a
              href={DEVELOPER_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-emerald-400"
            >
              <GitBranch className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={`mailto:${DEVELOPER_INFO.email}`}
              className="inline-flex items-center gap-1.5 hover:text-emerald-400"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Email</span>
            </a>
            <a
              href={`https://wa.me/${DEVELOPER_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-emerald-400"
            >
              <MessageSquare className="h-3.5 w-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}