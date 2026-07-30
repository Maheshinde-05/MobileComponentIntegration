import React, { useEffect, useState } from "react";
import {
  Sun, Moon, Menu, X, ArrowRight, ArrowUpRight, Mail,
  Sparkles, Cpu, Car, ShieldCheck, Gamepad2, ShoppingCart,
  Building2, Layers, ExternalLink,
} from "lucide-react";

// ─── Content ──────────────────────────────────────────────────────────────────
const NAV_LINKS = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

const STATS = [
  { label: "Years of experience", value: "11+" },
  { label: "Years at Amazon", value: "5+" },
  { label: "Developers reached", value: "50K+" },
  { label: "Industries designed for", value: "6" },
];

const FOCUS_AREAS = [
  "Cloud Computing", "Generative AI", "Automotive ADAS",
  "IoT", "Healthcare", "Government Tech",
];

const PROJECTS = [
  {
    Icon: Cpu,
    gradient: "from-cyan-500 to-blue-600",
    title: "Developer Tooling for AI Agents & IDEs",
    blurb: "Designed end-to-end developer experience for AI-assisted coding tools used by thousands of engineers.",
    tags: ["Developer Experience", "Generative AI"],
  },
  {
    Icon: Car,
    gradient: "from-violet-500 to-fuchsia-600",
    title: "Autonomous Vehicle Simulation & Testing",
    blurb: "Led UX for ADAS simulation and testing tooling supporting autonomous vehicle development.",
    tags: ["ADAS", "Simulation"],
  },
  {
    Icon: ShieldCheck,
    gradient: "from-emerald-500 to-teal-600",
    title: "AWS Marketplace Trust & Safety",
    blurb: "Designed seller verification and KYC flows that keep buyers safe from fraud and money-laundering risk.",
    tags: ["Trust & Safety", "Cloud"],
  },
  {
    Icon: Gamepad2,
    gradient: "from-pink-500 to-rose-600",
    title: "Game Tech Internal Workflows",
    blurb: "Streamlined internal tooling workflows for Amazon Games engineering teams.",
    tags: ["Internal Tools", "Workflow"],
  },
  {
    Icon: ShoppingCart,
    gradient: "from-amber-500 to-orange-600",
    title: "Cart & Checkout Optimization",
    blurb: "Improved clarity and conversion across high-traffic cart and checkout experiences.",
    tags: ["E-commerce", "Conversion"],
  },
  {
    Icon: Building2,
    gradient: "from-sky-500 to-indigo-600",
    title: "Enterprise Application Modernization",
    blurb: "Modernized legacy enterprise software into scalable, user-centered systems.",
    tags: ["Enterprise", "0→1"],
  },
];

const EXPERIENCE = [
  {
    org: "Amazon Web Services",
    role: "Sr. UX Designer — AWS Industry Products, Automotive",
    period: "2021 — Present",
    points: [
      "Led UX strategy for multi-million dollar projects spanning cloud, generative AI, and ADAS.",
      "Launched products used by 50,000+ developers and tech users globally.",
      "Led design for AWS re:Invent product launches.",
    ],
  },
  {
    org: "Earlier career",
    role: "Product & UX Design",
    period: "6+ years prior",
    points: [
      "Built the foundation of an 11+ year design career across enterprise software and consumer-facing products.",
      "Developed end-to-end design skills spanning research, interaction design, and design systems.",
    ],
  },
];

const SKILLS = [
  "UX Strategy", "0→1 Product Design", "Design Systems", "Interaction Design",
  "Prototyping (Figma)", "User Research", "Design Leadership",
  "Generative AI Product Design", "Developer Experience", "Cross-functional Collaboration",
];

const CONTACT_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mahesh-shinde-21877221/" },
  { label: "Behance", href: "https://www.behance.net/maheshshinde20" },
  { label: "Peerlist", href: "https://peerlist.io/maheshshinde" },
];

// ─── Theme hook ───────────────────────────────────────────────────────────────
function useTheme() {
  const [dark, setDark] = useState(
    () => typeof document !== "undefined" && document.documentElement.classList.contains("dark"),
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // ignore storage errors (e.g. private browsing)
    }
  }, [dark]);

  return { dark, toggle: () => setDark((d) => !d) };
}

// ─── Shared bits ──────────────────────────────────────────────────────────────
function GradientText({ children }: { children: React.ReactNode }) {
  return (
    <span className="bg-gradient-to-r from-cyan-400 via-violet-500 to-pink-500 bg-clip-text text-transparent">
      {children}
    </span>
  );
}

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

// ─── Nav ──────────────────────────────────────────────────────────────────────
function Nav({ dark, toggle }: { dark: boolean; toggle: () => void }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <button
          onClick={() => scrollToId("top")}
          className="flex items-center gap-2 text-base font-semibold text-foreground"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500 via-violet-500 to-pink-500 text-sm font-bold text-white">
            MS
          </span>
          Mahesh Shinde
        </button>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToId(link.id)}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={toggle}
            aria-label="Toggle dark mode"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-secondary"
          >
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground md:hidden"
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-border px-6 py-3 md:hidden">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => {
                setOpen(false);
                scrollToId(link.id);
              }}
              className="rounded-md px-2 py-2 text-left text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground"
            >
              {link.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-6 pb-20 pt-16 sm:pt-24">
      <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground">
        <Sparkles size={12} className="text-violet-500" />
        Product &amp; UX Design
      </div>

      <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-6xl">
        Designing <GradientText>clarity</GradientText> into complex systems.
      </h1>

      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        Senior Product Designer with 11+ years of experience shaping developer tools,
        autonomous vehicle systems, and cloud platforms — currently at Amazon Web Services.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <button
          onClick={() => scrollToId("work")}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 via-violet-500 to-pink-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition-transform hover:scale-[1.03]"
        >
          View Selected Work
          <ArrowRight size={15} />
        </button>
        <button
          onClick={() => scrollToId("contact")}
          className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
        >
          Get in Touch
        </button>
      </div>

      <dl className="mt-16 grid grid-cols-2 gap-6 border-t border-border pt-10 sm:grid-cols-4">
        {STATS.map((stat) => (
          <div key={stat.label}>
            <dt className="sr-only">{stat.label}</dt>
            <dd className="text-2xl font-semibold text-foreground sm:text-3xl">{stat.value}</dd>
            <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </dl>
    </section>
  );
}

// ─── About ────────────────────────────────────────────────────────────────────
function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-20">
      <p className="text-xs font-semibold uppercase tracking-widest text-violet-500">About</p>
      <h2 className="mt-2 max-w-2xl text-3xl font-semibold text-foreground sm:text-4xl">
        Turning technical complexity into scalable, user-centered solutions.
      </h2>
      <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground">
        Over 11+ years in UX and product design, I've led end-to-end design for large-scale,
        complex software ecosystems. During 5+ years at Amazon, I've designed developer
        experiences for IDEs and AI agents, contributed to autonomous vehicle tooling,
        improved Game Tech workflows, optimized cart &amp; checkout systems, modernized
        enterprise applications, and enhanced the AWS Marketplace for both buyers and sellers.
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        {FOCUS_AREAS.map((area) => (
          <span
            key={area}
            className="rounded-full border border-border bg-card px-3 py-1.5 text-sm text-foreground"
          >
            {area}
          </span>
        ))}
      </div>
    </section>
  );
}

// ─── Work ─────────────────────────────────────────────────────────────────────
function Work() {
  return (
    <section id="work" className="border-t border-border bg-secondary/30">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <p className="text-xs font-semibold uppercase tracking-widest text-violet-500">Selected Work</p>
        <h2 className="mt-2 max-w-2xl text-3xl font-semibold text-foreground sm:text-4xl">
          Projects across cloud, AI, and mobility.
        </h2>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <div
              key={project.title}
              className="group flex flex-col rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-xl hover:shadow-violet-500/10"
            >
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${project.gradient} text-white`}
              >
                <project.Icon size={20} />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground">{project.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {project.blurb}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Experience ───────────────────────────────────────────────────────────────
function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-20">
      <p className="text-xs font-semibold uppercase tracking-widest text-violet-500">Experience</p>
      <h2 className="mt-2 max-w-2xl text-3xl font-semibold text-foreground sm:text-4xl">
        A career built on complex, high-stakes design.
      </h2>

      <div className="mt-10 space-y-8">
        {EXPERIENCE.map((role) => (
          <div key={role.org} className="grid gap-2 border-l-2 border-border pl-6 sm:grid-cols-4 sm:gap-6">
            <div className="sm:col-span-1">
              <p className="text-sm font-medium text-muted-foreground">{role.period}</p>
            </div>
            <div className="sm:col-span-3">
              <h3 className="text-lg font-semibold text-foreground">{role.org}</h3>
              <p className="text-sm font-medium text-violet-500">{role.role}</p>
              <ul className="mt-3 space-y-1.5">
                {role.points.map((point) => (
                  <li key={point} className="flex gap-2 text-sm leading-relaxed text-muted-foreground">
                    <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-muted-foreground" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-14">
        <div className="mb-4 flex items-center gap-2">
          <Layers size={14} className="text-violet-500" />
          <p className="text-xs font-semibold uppercase tracking-widest text-violet-500">Skills</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {SKILLS.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-border px-3 py-1.5 text-sm text-foreground"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────
function Contact() {
  return (
    <section id="contact" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-cyan-500 via-violet-600 to-pink-500 px-8 py-14 text-center sm:px-16">
          <h2 className="mx-auto max-w-xl text-3xl font-semibold text-white sm:text-4xl">
            Let's build something clear.
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base text-white/85">
            Open to conversations about product design, developer experience, and complex
            systems. Reach out on LinkedIn or take a look at more work below.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {CONTACT_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-neutral-900 transition-transform hover:scale-[1.03]"
              >
                {link.label}
                <ArrowUpRight size={14} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Mahesh Shinde. Built with React &amp; Tailwind CSS.
        </p>
        <a
          href="https://www.maheshshinde.com/"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <Mail size={14} />
          maheshshinde.com
          <ExternalLink size={12} />
        </a>
      </div>
    </footer>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────────
export default function App() {
  const { dark, toggle } = useTheme();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav dark={dark} toggle={toggle} />
      <main>
        <Hero />
        <About />
        <Work />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
