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
  Route,
  ShieldCheck,
  Table2,
  Globe,
  Coffee,
  AppWindow,
  SquareTerminal,
  PenTool,
} from "lucide-react";
import {
  siReact,
  siTypescript,
  siJavascript,
  siTailwindcss,
  siVite,
  siSupabase,
  siPython,
  siAndroidstudio,
  siGit,
  siGithub,
  siNetlify,
} from "simple-icons";

const DEVELOPER_INFO = {
  name: "Samkelo Mazibuko",
  role: "Full-Stack Web, Mobile & Desktop Developer",
  location: "East London, South Africa",
  githubUsername: "Samkelo-12",
  githubUrl: "https://github.com/Samkelo-12",
  email: "samkelorah@gmail.com",
  phoneDisplay: "069 887 2436",
  whatsappNumber: "27698872436",
  availability: "Open for freelance builds & collaborations",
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
      "Ordering app for a flame-grill and shisanyama spot in Bruntville, with portion and weight pricing, kitchen order tracking, stock toggles, and WhatsApp order summaries.",
    highlights: [
      "Flame Grill & Charcoal interface built with React, Vite & Tailwind CSS",
      "Portion and weight selectors for chips sizes and shisanyama cuts",
      "Separate views for customers, kitchen staff, and the owner",
      "WhatsApp order messages and table booking flow",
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
      "Student card, transport application, timetable, and attendance tracking system built around Walter Sisulu University programmes and staff review workflows.",
    highlights: [
      "Cascading programme selection and schema checks with Zod & TanStack Router",
      "Document previews and application status tracking",
      "Admin review interface backed by Supabase",
      "Structured for clear navigation and everyday student use",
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
      "Dark and gold barbershop site with tabbed service sections, haircut photos, and booking details, wired up with Git and Netlify.",
    highlights: [
      "Tabbed navigation instead of a single long page",
      "Service list, gallery grid, and shop location info",
      "Pushed from GitHub with automatic Netlify builds",
    ],
    stack: ["React", "Vite", "Tailwind CSS", "Netlify"],
  },
];

function SimpleIconBadge({ icon }) {
  if (!icon?.path) return null;
  return (
    <svg
      viewBox="0 0 24 24"
      fill={`#${icon.hex}`}
      aria-hidden="true"
      className="h-4 w-4 shrink-0"
    >
      <path d={icon.path} />
    </svg>
  );
}

function StackIcon({ name }) {
  const simpleIconsMap = {
    React: siReact,
    TypeScript: siTypescript,
    "JavaScript (ES6+)": siJavascript,
    "Tailwind CSS": siTailwindcss,
    Vite: siVite,
    "TanStack Router": siReact,
    "Supabase (Postgres & Auth)": siSupabase,
    Python: siPython,
    "Android Studio": siAndroidstudio,
    "Git & GitHub": siGithub,
    "Netlify CI/CD": siNetlify,
  };

  if (name === "Git & GitHub" && siGit?.path) {
    return <SimpleIconBadge icon={siGit} />;
  }

  if (simpleIconsMap[name]?.path) {
    return <SimpleIconBadge icon={simpleIconsMap[name]} />;
  }

  const fallbackMap = {
    "TanStack Router": { Icon: Route, color: "text-lime-300" },
    "Zod Validation": { Icon: ShieldCheck, color: "text-indigo-400" },
    "SQL & Relational Modeling": { Icon: Table2, color: "text-cyan-300" },
    "REST APIs": { Icon: Globe, color: "text-sky-300" },
    Java: { Icon: Coffee, color: "text-orange-400" },
    "C# / Windows Forms": { Icon: AppWindow, color: "text-violet-400" },
    "Responsive PWA Design": { Icon: Monitor, color: "text-zinc-200" },
    "PowerShell & CLI": { Icon: SquareTerminal, color: "text-slate-300" },
    "UI Prototyping & Asset Prep": { Icon: PenTool, color: "text-pink-400" },
  };

  const fallback = fallbackMap[name] || {
    Icon: Cpu,
    color: "text-emerald-400",
  };
  const FallbackIcon = fallback.Icon;
  return <FallbackIcon className={`h-4 w-4 shrink-0 ${fallback.color}`} />;
}

const TECH_STACK = [
  {
    group: "Frontend & Web",
    icon: Code2,
    items: [
      { name: "React"},
      { name: "TypeScript"},
      { name: "JavaScript" },
      { name: "Tailwind CSS"},
      { name: "Vite"},
      { name: "TanStack Router"},
    ],
  },
  {
    group: "Backend, Data & Auth",
    icon: Database,
    items: [
      { name: "Supabase (Postgres & Auth)"},
      { name: "Zod Validation"},
      { name: "SQL & Relational Modeling"},
      { name: "Python"},
      { name: "REST APIs"},
    ],
  },
  {
    group: "Desktop & Mobile",
    icon: Monitor,
    items: [
      { name: "Java"},
      { name: "C# / Windows Forms"},
      { name: "Android Studio"},
      { name: "PWA Design"},
    ],
  },
  {
    group: "DevOps & Workflow",
    icon: Server,
    items: [
      { name: "Git & GitHub"},
      { name: "Netlify CI/CD"},
      { name: "PowerShell & CLI"},
      { name: "UI Prototyping & Asset Prep"},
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
          {project.id}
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
      "Hi Samkelo! I came across your portfolio.",
      "",
      `Name: ${contactForm.name || "Visitor"}`,
      `Project: ${contactForm.projectType}`,
      `Message: ${contactForm.message || "Let's chat about a project."}`,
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
      <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[#090b10]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <button
            onClick={() => scrollToSection("overview")}
            aria-label="Back to top"
            className="flex items-center gap-2.5 text-left group cursor-pointer"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-700/80 bg-zinc-900 text-emerald-400 transition group-hover:border-emerald-400/70">
              <Terminal className="h-4 w-4" />
            </div>
            <div>
              <div className="hidden font-mono text-sm font-semibold tracking-tight text-zinc-100 sm:block">
                {DEVELOPER_INFO.name}
              </div>
              <div className="hidden text-[11px] text-zinc-400 sm:block">
                {DEVELOPER_INFO.location}
              </div>
            </div>
          </button>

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
                      ? "bg-emerald-500 text-zinc-950 font-semibold"
                      : "text-zinc-400 hover:bg-zinc-800/80 hover:text-zinc-100"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </nav>

          <a
            href={DEVELOPER_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/90 px-3 py-1.5 font-mono text-xs text-zinc-300 transition hover:border-zinc-600 hover:text-white"
          >
            <GitBranch className="h-3.5 w-3.5 text-emerald-400" />
            <span>@{DEVELOPER_INFO.githubUsername}</span>
          </a>
        </div>
      </header>

      <main className="flex-1">
        <section
          id="overview"
          className="relative scroll-mt-24 overflow-hidden border-b border-zinc-800/70"
        >
          <BinaryRainCanvas />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(9,11,16,0.34)_0%,rgba(9,11,16,0.8)_88%)]"
          />

          <div className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
            <div className="max-w-3xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-zinc-700/80 bg-zinc-950/85 px-3.5 py-1.5 font-mono text-xs text-zinc-300 backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span>{DEVELOPER_INFO.availability}</span>
              </div>

              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl leading-tight">
                {DEVELOPER_INFO.name}
                <span className="mt-2 block text-zinc-300 text-xl sm:text-3xl font-medium">
                  Web, mobile &amp; desktop software developer in East London.
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
                I build practical websites, ordering apps, student tools, and
                desktop utilities—mostly with{" "}
                <span className="text-white font-medium">React</span>,{" "}
                <span className="text-white font-medium">TypeScript</span>,{" "}
                <span className="text-white font-medium">Tailwind CSS</span>, and{" "}
                <span className="text-white font-medium">Supabase</span>—focused
                on clean interfaces and dependable workflows.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  onClick={() => scrollToSection("projects")}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-400 cursor-pointer"
                >
                  <FolderGit2 className="h-4 w-4" />
                  <span>See Projects</span>
                  <ChevronRight className="h-4 w-4" />
                </button>

                <button
                  onClick={() => scrollToSection("contact")}
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-950/85 px-5 py-3 text-sm font-medium text-zinc-100 backdrop-blur-sm transition hover:border-zinc-500 cursor-pointer"
                >
                  <MessageSquare className="h-4 w-4 text-emerald-400" />
                  <span>Get in Touch</span>
                </button>

                <a
                  href={DEVELOPER_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/85 px-4 py-3 font-mono text-xs text-zinc-300 transition hover:border-zinc-600 hover:text-white"
                >
                  <GitBranch className="h-4 w-4 text-emerald-400" />
                  <span>github.com/{DEVELOPER_INFO.githubUsername}</span>
                </a>
              </div>
            </div>

            <div className="mt-14 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-zinc-800/90 bg-zinc-950/85 p-5 backdrop-blur-md">
                <div className="font-mono text-xs text-zinc-400">
                  Web &amp; Databases
                </div>
                <div className="mt-1.5 text-base font-semibold text-white">
                  React, TypeScript &amp; Supabase
                </div>
                <p className="mt-1.5 text-sm text-zinc-400">
                  Interactive frontends paired with Postgres tables, auth, and
                  responsive layouts.
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-800/90 bg-zinc-950/85 p-5 backdrop-blur-md">
                <div className="font-mono text-xs text-zinc-400">
                  Desktop &amp; Mobile
                </div>
                <div className="mt-1.5 text-base font-semibold text-white">
                  Java, C# WinForms &amp; Android
                </div>
                <p className="mt-1.5 text-sm text-zinc-400">
                  Desktop forms and mobile screens built around everyday tasks.
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-800/90 bg-zinc-950/85 p-5 backdrop-blur-md">
                <div className="font-mono text-xs text-zinc-400">
                  Shipping &amp; Hosting
                </div>
                <div className="mt-1.5 text-base font-semibold text-white">
                  GitHub &amp; Netlify
                </div>
                <p className="mt-1.5 text-sm text-zinc-400">
                  Versioned commits and straightforward deploys straight to the
                  web.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="projects"
          className="scroll-mt-24 border-b border-zinc-800/70"
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Projects
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-400 sm:text-base">
                A few things I&apos;ve been building and iterating on recently.
              </p>
            </div>

            <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {PROJECTS.map((project) => (
                <article
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-800/90 bg-[#12151e] transition duration-300 hover:-translate-y-1 hover:border-zinc-600 cursor-pointer"
                >
                  <ProjectThumbnail project={project} />

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs font-mono text-zinc-400">
                        <span>{project.category}</span>
                        <span>{project.status}</span>
                      </div>
                      <h3 className="mt-2 text-xl font-bold text-white transition group-hover:text-emerald-400">
                        {project.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-400 line-clamp-4">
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
                          className="inline-flex items-center gap-1 font-medium text-emerald-400 hover:text-emerald-300 cursor-pointer"
                        >
                          <span>Details</span>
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
                          <span>Repo</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="stack"
          className="scroll-mt-24 border-b border-zinc-800/70"
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
            <div className="border-b border-zinc-800 pb-6">
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Tools &amp; Stack
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-zinc-400">
                Languages, frameworks, and tools I work with day to day.
              </p>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {TECH_STACK.map((category) => {
                const GroupIcon = category.icon;
                return (
                  <div
                    key={category.group}
                    className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-700/80 bg-zinc-950 text-emerald-400">
                        <GroupIcon className="h-4 w-4" />
                      </div>
                      <h3 className="text-lg font-semibold text-white">
                        {category.group}
                      </h3>
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {category.items.map((skill) => (
                        <div
                          key={skill.name}
                          className="flex items-center justify-between gap-2 rounded-xl border border-zinc-800/90 bg-zinc-950 px-3.5 py-2.5"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <StackIcon name={skill.name} />
                            <span className="text-sm font-medium text-zinc-200 truncate">
                              {skill.name}
                            </span>
                          </div>
                          <span className="shrink-0 font-mono text-[11px] text-zinc-400">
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

        <section id="contact" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
            <div className="border-b border-zinc-800 pb-6">
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Contact
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-zinc-400">
                Have a project in mind or want to talk through an idea? Reach
                out directly by WhatsApp, email, or GitHub.
              </p>
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-5">
              <div className="space-y-4 lg:col-span-2">
                <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-zinc-300">
                      <Phone className="h-4 w-4 text-emerald-400" />
                      <span className="font-mono text-xs">
                        Phone / WhatsApp
                      </span>
                    </div>
                    <button
                      onClick={() =>
                        handleCopy(
                          DEVELOPER_INFO.phoneDisplay.replace(/\s/g, ""),
                          "phone"
                        )
                      }
                      className="inline-flex items-center gap-1 rounded-md border border-zinc-700 bg-zinc-950 px-2 py-1 font-mono text-[11px] text-zinc-300 hover:border-zinc-500 cursor-pointer"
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
                    <span>Open WhatsApp</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>

                <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-zinc-300">
                      <Mail className="h-4 w-4 text-emerald-400" />
                      <span className="font-mono text-xs">Email</span>
                    </div>
                    <button
                      onClick={() => handleCopy(DEVELOPER_INFO.email, "email")}
                      className="inline-flex items-center gap-1 rounded-md border border-zinc-700 bg-zinc-950 px-2 py-1 font-mono text-[11px] text-zinc-300 hover:border-zinc-500 cursor-pointer"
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
                  <div className="mt-2 break-all font-mono text-base font-semibold text-white">
                    {DEVELOPER_INFO.email}
                  </div>
                  <a
                    href={`mailto:${DEVELOPER_INFO.email}`}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400 hover:text-emerald-300"
                  >
                    <span>Send email</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>

                <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
                  <div className="flex items-center gap-2 text-zinc-300">
                    <GitBranch className="h-4 w-4 text-emerald-400" />
                    <span className="font-mono text-xs">GitHub</span>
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
                    <span>See repositories</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              <form
                onSubmit={handleWhatsAppInquiry}
                className="space-y-4 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 lg:col-span-3"
              >
                <h3 className="text-lg font-semibold text-white">
                  Send a Note on WhatsApp
                </h3>

                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-zinc-400"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="e.g. Nomsa"
                    value={contactForm.name}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, name: e.target.value })
                    }
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-type"
                    className="mb-1.5 block text-xs font-medium text-zinc-400"
                  >
                    Kind of Work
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
                    <option>Restaurant / Store Ordering App</option>
                    <option>Web Portal or Dashboard</option>
                    <option>Desktop or Mobile App</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-medium text-zinc-400"
                  >
                    What are you looking to build?
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    placeholder="A quick note on what you need and rough timing..."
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
                  <span>Message {DEVELOPER_INFO.phoneDisplay}</span>
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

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
                <div className="font-mono text-xs text-zinc-400">
                  {selectedProject.category} · {selectedProject.year}
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-1 text-2xl font-bold text-white"
                >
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
              <div className="font-mono text-xs text-zinc-400">
                What&apos;s in it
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
                  className="rounded-md border border-zinc-800 bg-zinc-900 px-2.5 py-1 font-mono text-xs text-zinc-200"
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
                <span>Open on GitHub</span>
              </a>
            </div>
          </div>
        </div>
      )}

      <footer className="border-t border-zinc-800/80 bg-zinc-950/90 py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-zinc-400 sm:flex-row sm:px-6">
          <div className="font-mono">
            © {new Date().getFullYear()} {DEVELOPER_INFO.name}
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