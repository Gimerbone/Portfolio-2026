/* eslint-disable react/jsx-no-comment-textnodes */
import Image from "next/image";
import ScrollReveal from "./scroll-reveal";
import ProjectImage from "./ProjectImage";

const cxrTags = [
  "Python", "GCP Translation", "GCS", "PyTorch",
  "Hugging Face", "Unsloth", "LoRA", "Parquet",
];

type Project = {
  tag: string;
  name: string;
  status: string;
  role: string;
  desc: string;
  stack: string[];
  shot: string;
  // Optional "view my work" fields — fill any that apply:
  image?: string;   // screenshot in /public, e.g. "/work/keel.jpg" (falls back to the placeholder panel when empty)
  live?: string;    // public demo/site URL → renders a "Live demo" button
  source?: string;  // repo URL for OSS projects → renders a "Source" button (leave "" for closed-source)
};

const featured: Project[] = [
  {
    tag: "01",
    name: "Alam Hijau Babel",
    status: "Live Client · Ongoing",
    role: "Solo Full-stack + client consulting",
    desc: "A POS + e-commerce platform for a real client. I own the whole thing: stack choices, the build, and direct consulting with the owner on infrastructure, cost, and product decisions.",
    stack: ["Laravel", "Inertia", "React", "TypeScript", "Tailwind", "MySQL"],
    shot: "POS + storefront UI",
    image: "/alam_hijau.png",
    live: "",
    source: "",
  },
  {
    tag: "02",
    name: "Drexa Trading",
    status: "OSS · Crypto CEX",
    role: "Project manager + backend",
    desc: "A centralized crypto exchange. I built the matching engine and the P2P system, and coordinated the team, the stack, and the roadmap end to end.",
    stack: ["Go", "Next.js", "Tailwind", "PostgreSQL", "Tatum Wallet", "Binance WS", "Payment & KYC Integration"],
    shot: "trading + order book",
    image: "/drexa.png",
    live: "",
    source: "https://github.com/Hapis-Supremacy/drexa-backend",
  },
  {
    tag: "03",
    name: "Mathify",
    status: "OSS · Math Course Platform",
    role: "Project manager + backend",
    desc: "An online math-course platform. Led the team as PM, and built Auth, RBAC, and the admin user-management panel — deletion, disabling, and revoking premium access.",
    stack: ["Spring Boot", "Next Js", "Tailwind", "PostgreSQL", "Cloudinary", "Midtrans"],
    shot: "course + admin panel",
    image: "/mathify.png",
    live: "",
    source: "https://github.com/Hapis-Supremacy/mathify-frontend",
  },
  {
    tag: "04",
    name: "Keel",
    status: "Closed Source · Ongoing",
    role: "Independent Project + Business Owner",
    desc: "A portfolio management platform that records buy/sell transactions across stocks, cryptocurrencies, bonds, and gold. Computes portfolio performance, allocation, and Graham-style rebalancing recommendations using live market data from external APIs.",
    stack: [
      "React",
      "TypeScript",
      "Tauri",
      "Rust",
      "SQLite",
      "Drizzle ORM",
      "Market Data API / Websocket",
    ],
    shot: "dashboard panel and transaction",
    image: "/keel.png",
    live: "",
    source: "https://github.com/Gimerbone/Keel",
  },
];

const more = [
  {
    name: "Chess AI Engine",
    desc: "Modular chess engine with alpha–beta search, quiescence, and UCI support — built for extensibility and future NNUE integration.",
    lang: "C++",
    link: "https://github.com/AKAA-2025/Chess-AI-Engine",
  },
  {
    name: "363 Backend",
    desc: "Go REST API backend for the *858# mobile services platform.",
    lang: "Go",
    link: "https://github.com/Hapis-Supremacy/363-backend",
  },
  {
    name: "SocketProxy",
    desc: "From-scratch Python socket stack: HTTP web server, caching proxy, and UDP QoS client - no frameworks, stdlib only.",
    lang: "Python",
    link: "https://github.com/Gimerbone/SocketProxy",
  },
  {
    name: "NFT Trading Simulator",
    desc: "CLI trading simulation game with fluctuating NFT prices and a fresh randomised market on every run.",
    lang: "Go",
    link: "https://github.com/Gimerbone/NFT-Trading-Simulator",
  },
  {
    name: "Sakulawargi Development",
    desc: "Custom Minecraft survival multiplayer server with Velocity proxy, auth/login system, economy, and quality-of-life plugins.",
    lang: "Java",
    link: "https://github.com/Gimerbone/Sakulawargi-Development",
  },
  {
    name: "DDSEAL Information Center",
    desc: "Information Center Website for SEAL's Double Decker 2025.",
    lang: "TypeScript",
    link: "https://github.com/Gimerbone/DDSEAL-Information-Center",
  },
  {
    name: "Toonies",
    desc: "A mobile anime streaming application featuring content discovery, episode playback, watch history, search, and user authentication with a responsive Flutter interface.",
    lang: "Dart",
    link: "https://github.com/Gimerbone/Toonies",
  },
  {
    name: "Mathify Lite",
    desc: "OSS Lite Version of Mathify — Gamified math learning platform with courses, quizzes, achievements, streaks, and premium plans.",
    lang: "Java",
    link: "https://github.com/Hapis-Supremacy/mathify-lite",
  },
];

const stack = [
  { group: "Languages", items: ["Go", "Rust", "TypeScript", "Python", "Dart", "Java", "PHP", "C", "C++", "Solidity", "R"] },
  { group: "Frontend", items: ["React", "Next.js", "Tauri", "Flutter", "HTMX", "Tailwind", "Alpine", "Bootstrap"] },
  { group: "Backend", items: ["Go", "Rust", "Node Js", "Express", "Laravel", "Spring Boot", "Jakarta EE", "Prisma", "ORM", "REST APIs", "Websockets", "Graph QL"] },
  { group: "Data & infra", items: ["PostgreSQL", "pgvector", "MySQL", "Firebase", "Firestore", "Cloudinary", "Google Cloud Platform", "Docker", "Kubernetes", "Github Actions"] },
  { group: "ML / research", items: ["NumPy", "PyTorch", "sckit-learn", "Unsloth", "LoRA", "Bits and Bytes"] },
  { group: "Data Science", items: ["Excel", "R Studio", "Python", "Pandas", "Matplotlib", "SQL"] },
  { group: "Web3 / DApps", items: ["Solidity", "Hardhat", "Foundry", "ethers.js", "IPFS", "The Graph", "MetaMask SDK", "ERC-20 / ERC-721"] },
];

const timeline = [
  {
    when: "May 2026 — Present",
    role: "Research Assistant · Medical AI",
    org: "Indo-CXR-VQA",
    note: "Building the first Indonesian chest-X-ray VQA dataset and fine-tuning LLaVA-Med for low-resource medical question answering.",
  },
  {
    when: "May 2026 — Present",
    role: "Research Assistant · Taylor-Green Vortex",
    org: "Modelling and Simulation Laboratory",
    note: "Conducted research on Physics-Informed Neural Networks (PINNs) for Taylor–Green vortex fluid simulation, strengthening understanding of scientific modelling and numerical simulation.",
  },
  {
    when: "Feb 2026 — Present",
    role: "Freelance Full-stack Engineer",
    org: "Client & team projects",
    note: "Paid systems work in Laravel + React — owning architecture, leading teams, and consulting with clients.",
  },
  {
    when: "Jan 2026 — Jun 2026",
    role: "Teaching Assistant · Problem Set Design",
    org: "Telkom University",
    note: "Designed problem sets, quizzes, and practicum exercises for algorithm and programming courses. Collaborated with the lecturer to align assessments with learning objectives and supported evaluation of student performance through custom materials.",
  },
  {
    when: "Sep 2025 — Feb 2026",
    role: "Staff Muda · SEAL Division",
    org: "Himpunan Mahasiswa S1 Informatika Telkom University",
    note: "Planned and executed offline and online events supporting academic and research activities. Organized company visits to strengthen industry connections, collaborated with external partners to deliver impactful programs, and managed event documentation, participant coordination, and post-event evaluation.",
  },
  {
    when: "Sep 2024 — Present",
    role: "B.S. Informatics",
    org: "Telkom University",
    note: "Focused on systems, software engineering, and applied AI research.",
  },
];

const links = [
  { kind: "GITHUB", label: "github.com/Gimerbone", url: "https://github.com/Gimerbone" },
  { kind: "LINKEDIN", label: "in/gimerbone", url: "https://www.linkedin.com/in/gimerbone" },
  { kind: "WHATSAPP", label: "+62 821 8203 1277", url: "https://wa.me/6282182031277" },
  { kind: "INSTAGRAM", label: "@gimerbone", url: "https://www.instagram.com/gimerbone/" },
];

type ResearchProject = {
  badge: string;
  badgeSolid: boolean; // true = filled pill (flagship), false = outlined pill (exploratory)
  meta: string;
  title: string;
  desc: string;
  image: string;
  imageAlt: string;
  tags: string[];
  // "view my work" fields — fill any that apply (leave "" to render the button disabled):
  huggingface?: string;
  paper?: string;
  steps?: { n: string; title: string; desc: string; last?: boolean }[];
  stats?: { value: string; label: string }[];
};

const research: ResearchProject[] = [
  {
    badge: "FLAGSHIP",
    badgeSolid: true,
    meta: "paper in submission · iBioMed Conference 2026",
    title: "Indo-CXR-VQA",
    desc: "Indonesian-language Chest X-ray Visual Question Answering dataset & model.",
    image: "/Indo-CXR-VQA-Pipeline.jpeg",
    imageAlt: "Medical VQA translation pipeline diagram",
    tags: cxrTags,
    huggingface: "https://huggingface.co/datasets/Softcase/Indo-CXR-VQA",
    paper: "",
    steps: [
      { n: "01", title: "Built the dataset", desc: "Translated 16,537 medical QA pairs across 4,115 radiology images." },
      { n: "02", title: "Glossary-aware translation pipeline", desc: "Google Cloud Translation, preserving medical terminology & structured annotations." },
      { n: "03", title: "Fault-tolerant data processing", desc: "Batch translation, checkpoint recovery & GCS sync — protecting anatomical terms and bounding-box location tokens." },
      { n: "04", title: "Fine-tuned LLaVA-Med with LoRA", desc: "Trained with Unsloth; evaluated on BLEU, ROUGE-L, Token F1, BERTScore & Exact Match — significant gains over baseline.", last: true },
    ],
    stats: [
      { value: "4,115", label: "images" },
      { value: "5", label: "eval metrics" },
    ],
  },
  {
    badge: "EXPLORATORY",
    badgeSolid: false,
    meta: "paper in progress",
    title: "PINNs for the Taylor–Green Vortex",
    desc: "A physics-informed neural network reproducing the Taylor–Green vortex. A deep-dive to sharpen my modelling & simulation foundations.",
    image: "/PINN_Result.png",
    imageAlt: "PINN simulation result for the Taylor-Green vortex",
    tags: ["PyTorch", "PINN", "CFD", "PDE Solving", "Physics Skill"],
    huggingface: "https://huggingface.co/Softcase/PINN-Taylor-Green-Vortex",
    paper: "",
  },
];

const mono = "'JetBrains Mono',monospace";
const serif = "'Spectral',serif";
const sans = "'Hanken Grotesk',-apple-system,system-ui,sans-serif";
const accent = "var(--accent,#BC5A38)";

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.37.5 0 5.78 0 12.29c0 5.21 3.44 9.63 8.21 11.19.6.11.82-.25.82-.56 0-.28-.01-1.02-.02-2-3.34.71-4.04-1.58-4.04-1.58-.55-1.37-1.34-1.74-1.34-1.74-1.09-.73.08-.72.08-.72 1.21.08 1.84 1.22 1.84 1.22 1.07 1.8 2.81 1.28 3.5.98.11-.76.42-1.28.76-1.57-2.67-.3-5.47-1.31-5.47-5.83 0-1.29.47-2.34 1.24-3.17-.12-.3-.54-1.52.12-3.16 0 0 1.01-.32 3.3 1.21.96-.26 1.98-.39 3-.4 1.02.01 2.04.14 3 .4 2.29-1.53 3.29-1.21 3.29-1.21.66 1.64.24 2.86.12 3.16.77.83 1.24 1.88 1.24 3.17 0 4.53-2.81 5.53-5.49 5.82.43.36.81 1.08.81 2.18 0 1.58-.01 2.85-.01 3.24 0 .31.22.68.83.56C20.56 21.91 24 17.5 24 12.29 24 5.78 18.63.5 12 .5z" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

function ArrowUpRight() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="7" y1="17" x2="17" y2="7" />
      <polyline points="7 7 17 7 17 17" />
    </svg>
  );
}

function HuggingFaceIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <circle cx="9" cy="10.2" r="0.75" fill="currentColor" stroke="none" />
      <circle cx="15" cy="10.2" r="0.75" fill="currentColor" stroke="none" />
      <path d="M8.5 14c1 1.3 2.2 2 3.5 2s2.5-.7 3.5-2" />
    </svg>
  );
}

function PaperIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 3h7l5 5v13H7z" />
      <path d="M14 3v5h5" />
      <line x1="9.5" y1="12" x2="14.5" y2="12" />
      <line x1="9.5" y1="15.5" x2="14.5" y2="15.5" />
      <line x1="9.5" y1="9" x2="11.5" y2="9" />
    </svg>
  );
}

function ProjectLink({
  href,
  label,
  icon,
  variant,
  theme = "light",
}: {
  href?: string;
  label: string;
  icon: React.ReactNode;
  variant: "primary" | "outline";
  theme?: "light" | "dark";
}) {
  const prefix = theme === "dark" ? "research-link" : "project-link";
  const cls = variant === "primary" ? `${prefix}-primary` : `${prefix}-outline`;
  if (!href) {
    return (
      <span className={`${cls} is-disabled`} aria-disabled="true">
        {icon}
        {label}
      </span>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener" className={cls}>
      {icon}
      {label}
    </a>
  );
}

export default function Home() {
  return (
    <div
      data-portfolio-root
      style={{
        background: "#F2EBDE",
        color: "#26201A",
        fontFamily: sans,
        lineHeight: 1.5,
        WebkitFontSmoothing: "antialiased",
        overflowX: "hidden",
      }}
    >
      <ScrollReveal />

      {/* NAV */}
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          backdropFilter: "saturate(1.2) blur(10px)",
          background: "rgba(242,235,222,0.82)",
          borderBottom: "1px solid rgba(38,32,26,0.1)",
        }}
      >
        <div
          className="nav-inner"
          style={{
            maxWidth: 1180,
            margin: "0 auto",
            padding: "16px 40px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 24,
          }}
        >
          <a href="#top" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", color: "#26201A" }}>
            <span
              style={{
                width: 26, height: 26, borderRadius: 7,
                background: accent, display: "grid", placeItems: "center",
                color: "#FBF7EF", fontFamily: mono, fontSize: 13, fontWeight: 500,
              }}
            >
              H
            </span>
            <span style={{ fontFamily: mono, fontSize: 13, letterSpacing: ".02em" }}>Muhammad Hafizh</span>
          </a>
          <div className="nav-links" style={{ display: "flex", alignItems: "center", gap: 30 }}>
            <a href="#research" className="nav-link">Research</a>
            <a href="#projects" className="nav-link">Work</a>
            <a href="#stack" className="nav-link">Stack</a>
            <a href="#experience" className="nav-link">Path</a>
            <a href="#contact" className="nav-contact">Contact</a>
          </div>
          <a href="#contact" className="nav-contact nav-contact-mobile">Contact</a>
        </div>
      </nav>

      {/* HERO */}
      <header id="top" className="hero-section" style={{ maxWidth: 1180, margin: "0 auto", padding: "78px 40px 70px" }}>
        <div className="reveal">
          <div className="hero-grid" style={{ display: "grid", gridTemplateColumns: "1.45fr 1fr", gap: 56, alignItems: "center" }}>
            <div>
              <div
                style={{
                  display: "inline-flex", alignItems: "center", gap: 9,
                  padding: "6px 13px 6px 11px", border: "1px solid rgba(38,32,26,0.14)",
                  borderRadius: 999, background: "rgba(251,247,239,0.6)", marginBottom: 26,
                }}
              >
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#5a8a4a", animation: "pdpulse 2.4s ease-in-out infinite" }} />
                <span style={{ fontFamily: mono, fontSize: 12, letterSpacing: ".04em", color: "#5d544a" }}>
                  Open to AI research roles &amp; freelance
                </span>
              </div>
              <p className="hero-eyebrow" style={{ margin: "0 0 18px", fontFamily: mono, fontSize: 13, letterSpacing: ".16em", textTransform: "uppercase", color: accent }}>
                Muhammad Hafizh — Informatics, Telkom University
              </p>
              <h1
                className="hero-title"
                style={{
                  margin: 0, fontFamily: serif, fontWeight: 500, fontSize: 62,
                  lineHeight: 1.04, letterSpacing: "-0.015em", color: "#231d17",
                }}
              >
                Engineering systems from the{" "}
                <em style={{ fontStyle: "italic", color: accent }}>database</em>
                {" "}to the{" "}
                <em style={{ fontStyle: "italic", color: accent }}>model</em>.
              </h1>
              <p className="hero-lead" style={{ margin: "26px 0 0", fontSize: 18, lineHeight: 1.6, color: "#544b41", maxWidth: 520 }}>
                Full-stack engineer and AI researcher with experience building CEX matching engines, P2P escrow systems, POS platforms, e-commerce applications, and medical vision-language AI.
              </p>
              <div style={{ display: "flex", gap: 14, marginTop: 34, flexWrap: "wrap" }}>
                <a href="#projects" className="btn-primary">
                  View work <span style={{ fontFamily: mono }}>→</span>
                </a>
                <a href="#research" className="btn-outline">AI research</a>
              </div>
            </div>

            <div className="hero-image-col" style={{ position: "relative" }}>
              <div
                style={{
                  position: "relative",
                  aspectRatio: "4/5", borderRadius: 16, border: "1px solid rgba(38,32,26,0.14)",
                  overflow: "hidden", boxShadow: "0 22px 50px -28px rgba(38,32,26,0.4)",
                }}
              >
                <Image
                  src="/profile_image.jpg"
                  alt="Muhammad Hafizh"
                  fill
                  priority
                  sizes="(max-width: 900px) 100vw, 480px"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div
                style={{
                  position: "absolute", bottom: -16, left: -16,
                  background: "#26201A", color: "#FBF7EF", borderRadius: 13, padding: "14px 17px",
                  boxShadow: "0 14px 34px -16px rgba(38,32,26,0.6)", animation: "pdfloat 6s ease-in-out infinite",
                }}
              >
                <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: ".06em", color: "#c9b89a" }}>CURRENTLY</div>
                <div style={{ fontSize: 14, fontWeight: 600, marginTop: 3 }}>CXR-VQA research</div>
              </div>
            </div>
          </div>

          {/* stat strip */}
          <div
            className="stat-strip reveal"
            style={{
              display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 0, marginTop: 64,
              borderTop: "1px solid rgba(38,32,26,0.13)", borderBottom: "1px solid rgba(38,32,26,0.13)",
            }}
          >
            {[
              { value: "16.5K", label: "medical QA pairs translated", right: true },
              { value: "3", label: "shipped product builds", right: true },
              { value: "2", label: "research projects", right: true },
              { value: "25", label: "projects on GitHub", right: false },
            ].map((s, i) => (
              <div
                key={i}
                className="stat-item"
                style={{
                  padding: i === 0 ? "22px 24px 22px 0" : i === 3 ? "22px 0 22px 24px" : "22px 24px",
                  borderRight: s.right ? "1px solid rgba(38,32,26,0.1)" : undefined,
                }}
              >
                <div className="stat-value" style={{ fontFamily: serif, fontSize: 30, fontWeight: 500, color: "#231d17" }}>{s.value}</div>
                <div style={{ fontSize: 13, color: "#6e6457", marginTop: 2 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* RESEARCH */}
      <section id="research" className="research-section" style={{ background: "#211B15", color: "#EFE6D5", padding: "84px 0" }}>
        <div className="section-inner" style={{ maxWidth: 1180, margin: "0 auto", padding: "0 40px" }}>
          <div
            className="research-header reveal"
            style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 20, flexWrap: "wrap", marginBottom: 44 }}
          >
            <div>
              <p style={{ margin: "0 0 12px", fontFamily: mono, fontSize: 12, letterSpacing: ".18em", textTransform: "uppercase", color: accent }}>
                // AI Research
              </p>
              <h2 className="section-title" style={{ margin: 0, fontFamily: serif, fontWeight: 500, fontSize: 42, lineHeight: 1.08, letterSpacing: "-0.01em", color: "#F6EEDD" }}>
                Building AI for places it doesn&apos;t<br />usually reach.
              </h2>
            </div>
            <p style={{ margin: 0, maxWidth: 330, fontSize: 15, lineHeight: 1.65, color: "#b6ab97" }}>
              From low-resource medical language to physics-informed simulation — research grounded in real applications.
            </p>
          </div>

          {research.map((r) => (
            <article
              key={r.title}
              className="research-card reveal"
              style={{
                background: "#2A231B", border: "1px solid rgba(239,230,213,0.1)", borderRadius: 18,
                padding: r.steps ? 38 : "30px 38px",
                display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: r.steps ? 42 : 32,
                marginTop: r.steps ? 0 : 18,
              }}
            >
              <div className="research-card-main">
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: r.steps ? 16 : 10, flexWrap: "wrap" }}>
                  {r.badgeSolid ? (
                    <span style={{ fontFamily: mono, fontSize: 11, letterSpacing: ".06em", color: "#211B15", background: accent, padding: "5px 11px", borderRadius: 999, fontWeight: 500 }}>
                      {r.badge}
                    </span>
                  ) : (
                    <span style={{ fontFamily: mono, fontSize: 11, letterSpacing: ".06em", color: "#c9b89a", border: "1px solid rgba(239,230,213,0.18)", padding: "4px 10px", borderRadius: 999 }}>
                      {r.badge}
                    </span>
                  )}
                  <span style={{ fontFamily: mono, fontSize: 12, color: "#9a8f7b" }}>{r.meta}</span>
                </div>
                <h3
                  className={r.steps ? "research-flagship-title" : undefined}
                  style={{ margin: "0 0 6px", fontFamily: serif, fontWeight: 600, fontSize: r.steps ? 27 : 22, color: "#F6EEDD" }}
                >
                  {r.title}
                </h3>
                <p style={{ margin: r.steps ? "0 0 22px" : "0 0 20px", fontSize: r.steps ? 15 : 14.5, lineHeight: 1.6, color: "#b6ab97" }}>
                  {r.desc}
                </p>
                {r.steps && (
                  <ul style={{ margin: "0 0 22px", padding: 0, listStyle: "none", display: "flex", flexDirection: "column" }}>
                    {r.steps.map((item) => (
                      <li
                        key={item.n}
                        style={{
                          display: "grid", gridTemplateColumns: "30px 1fr", gap: 14, padding: "16px 0",
                          borderTop: "1px solid rgba(239,230,213,0.1)",
                          ...(item.last ? { borderBottom: "1px solid rgba(239,230,213,0.1)" } : {}),
                        }}
                      >
                        <span style={{ color: accent, fontFamily: mono, fontSize: 12, paddingTop: 2 }}>{item.n}</span>
                        <div>
                          <div style={{ fontSize: 15, fontWeight: 600, color: "#F6EEDD", marginBottom: 3 }}>{item.title}</div>
                          <div style={{ fontSize: 14, lineHeight: 1.55, color: "#a99e8a" }}>{item.desc}</div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                  {r.tags.map((t) => (
                    <span key={t} style={{ fontFamily: mono, fontSize: 11, color: "#c9b89a", border: "1px solid rgba(239,230,213,0.14)", padding: "4px 9px", borderRadius: 6 }}>
                      {t}
                    </span>
                  ))}
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 20 }}>
                  <ProjectLink href={r.huggingface} label="Hugging Face" icon={<HuggingFaceIcon />} variant="primary" theme="dark" />
                  <ProjectLink href={r.paper} label="Paper" icon={<PaperIcon />} variant="outline" theme="dark" />
                </div>
              </div>
              <div className="research-card-side" style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                <ProjectImage src={r.image} alt={r.imageAlt} shot={r.title} name={r.title} variant="card" />
                {r.stats && (
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                    {r.stats.map((s) => (
                      <div key={s.label} style={{ background: "#211B15", borderRadius: 10, padding: "13px 14px" }}>
                        <div style={{ fontFamily: serif, fontSize: 21, color: "#F6EEDD" }}>{s.value}</div>
                        <div style={{ fontSize: 12, color: "#9a8f7b", marginTop: 1 }}>{s.label}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section id="projects" className="section-pad" style={{ maxWidth: 1180, margin: "0 auto", padding: "88px 40px 30px" }}>
        <div className="reveal" style={{ marginBottom: 46 }}>
          <p style={{ margin: "0 0 12px", fontFamily: mono, fontSize: 12, letterSpacing: ".18em", textTransform: "uppercase", color: accent }}>
            // Featured work
          </p>
          <h2 className="section-title" style={{ margin: 0, fontFamily: serif, fontWeight: 500, fontSize: 42, lineHeight: 1.08, letterSpacing: "-0.01em", color: "#231d17" }}>
            Things I led, architected,<br />and shipped.
          </h2>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {featured.map((p) => (
            <article
              key={p.tag}
              className="project-card reveal"
              style={{
                background: "#FBF7EF", border: "1px solid rgba(38,32,26,0.1)", borderRadius: 18, overflow: "hidden",
                display: "grid", gridTemplateColumns: "1.4fr 1fr",
              }}
            >
              <div className="project-content" style={{ padding: "34px 36px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 13, marginBottom: 16 }}>
                  <span style={{ fontFamily: serif, fontSize: 18, color: accent }}>{p.tag}</span>
                  <span style={{ fontFamily: mono, fontSize: 11, letterSpacing: ".05em", color: "#7a7062", border: "1px solid rgba(38,32,26,0.16)", padding: "4px 10px", borderRadius: 999 }}>
                    {p.status}
                  </span>
                </div>
                <h3 className="project-title" style={{ margin: "0 0 6px", fontFamily: serif, fontWeight: 600, fontSize: 28, color: "#231d17" }}>{p.name}</h3>
                <p style={{ margin: "0 0 16px", fontFamily: mono, fontSize: 12.5, color: accent }}>{p.role}</p>
                <p style={{ margin: "0 0 22px", fontSize: 15, lineHeight: 1.62, color: "#544b41", maxWidth: 440 }}>{p.desc}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                  {p.stack.map((s) => (
                    <span key={s} style={{ fontFamily: mono, fontSize: 11.5, color: "#5d544a", background: "#F0E8D7", padding: "5px 10px", borderRadius: 6 }}>
                      {s}
                    </span>
                  ))}
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 22 }}>
                  <ProjectLink href={p.live} label="Live demo" icon={<GlobeIcon />} variant="primary" />
                  <ProjectLink href={p.source} label="Source" icon={<GithubIcon />} variant="outline" />
                </div>
              </div>
              <ProjectImage
                src={p.image}
                alt={`${p.name} — ${p.shot}`}
                shot={p.shot}
                name={p.name}
              />
            </article>
          ))}
        </div>
      </section>

      {/* MORE PROJECTS */}
      <section id="more" className="section-pad" style={{ maxWidth: 1180, margin: "0 auto", padding: "60px 40px 30px" }}>
        <div
          className="reveal"
          style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 16, marginBottom: 28, flexWrap: "wrap" }}
        >
          <h2 style={{ margin: 0, fontFamily: serif, fontWeight: 500, fontSize: 28, color: "#231d17" }}>More from the workbench</h2>
          <a href="https://github.com/Gimerbone" target="_blank" rel="noopener" style={{ textDecoration: "none", fontFamily: mono, fontSize: 13, color: accent }}>
            github.com/Gimerbone →
          </a>
        </div>
        <div className="more-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 16 }}>
          {more.map((r) => (
            <a
              key={r.name}
              href={r.link}
              target="_blank"
              rel="noopener"
              className="repo-card reveal"
              style={{
                textDecoration: "none", color: "inherit", background: "#FBF7EF",
                border: "1px solid rgba(38,32,26,0.1)", borderRadius: 14, padding: "22px 24px",
                display: "flex", flexDirection: "column", gap: 8,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                <h3 style={{ margin: 0, fontFamily: serif, fontWeight: 600, fontSize: 18, color: "#231d17" }}>{r.name}</h3>
                <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
                  <span style={{ fontFamily: mono, fontSize: 11, color: "#211B15", background: "#F0E8D7", padding: "3px 9px", borderRadius: 6 }}>
                    {r.lang}
                  </span>
                  <span className="repo-arrow" aria-hidden="true" style={{ display: "inline-flex", color: "#a89e8b" }}>
                    <ArrowUpRight />
                  </span>
                </div>
              </div>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: "#6e6457" }}>{r.desc}</p>
            </a>
          ))}
        </div>
      </section>

      {/* STACK */}
      <section id="stack" className="section-pad" style={{ maxWidth: 1180, margin: "0 auto", padding: "64px 40px 30px" }}>
        <div className="reveal" style={{ marginBottom: 36 }}>
          <p style={{ margin: "0 0 12px", fontFamily: mono, fontSize: 12, letterSpacing: ".18em", textTransform: "uppercase", color: accent }}>
            // Toolkit
          </p>
          <h2 className="section-title" style={{ margin: 0, fontFamily: serif, fontWeight: 500, fontSize: 42, lineHeight: 1.08, color: "#231d17" }}>Stack I reach for</h2>
        </div>
        <div className="stack-outer" style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 0, borderTop: "1px solid rgba(38,32,26,0.13)" }}>
          {stack.map((g) => (
            <div
              key={g.group}
              className="stack-group reveal"
              style={{
                padding: "24px 26px 24px 0", borderBottom: "1px solid rgba(38,32,26,0.1)",
                display: "grid", gridTemplateColumns: "140px 1fr", gap: 18, alignItems: "start",
              }}
            >
              <div style={{ fontFamily: mono, fontSize: 12, letterSpacing: ".04em", color: accent, paddingTop: 6 }}>{g.group}</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {g.items.map((it) => (
                  <span
                    key={it}
                    className="stack-pill"
                    style={{
                      display: "inline-flex", alignItems: "center", gap: 8, fontSize: 14, fontWeight: 500,
                      color: "#3e362d", background: "#FBF7EF", border: "1px solid rgba(38,32,26,0.12)",
                      padding: "7px 14px 7px 11px", borderRadius: 999,
                    }}
                  >
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: accent, flexShrink: 0 }} />
                    {it}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TIMELINE */}
      <section id="experience" className="section-pad" style={{ maxWidth: 1180, margin: "0 auto", padding: "64px 40px 40px" }}>
        <div className="reveal" style={{ marginBottom: 44 }}>
          <p style={{ margin: "0 0 12px", fontFamily: mono, fontSize: 12, letterSpacing: ".18em", textTransform: "uppercase", color: accent }}>
            // The path
          </p>
          <h2 className="section-title" style={{ margin: 0, fontFamily: serif, fontWeight: 500, fontSize: 42, lineHeight: 1.08, color: "#231d17" }}>
            Where I&apos;ve been
          </h2>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {timeline.map((e, i) => (
            <div
              key={i}
              className="tl-item reveal"
              style={{
                display: "grid", gridTemplateColumns: "200px 1fr", gap: 30, padding: "26px 0",
                borderTop: "1px solid rgba(38,32,26,0.13)",
              }}
            >
              <div className="tl-date" style={{ fontFamily: mono, fontSize: 13, color: "#7a7062", paddingTop: 3 }}>{e.when}</div>
              <div style={{ display: "flex", gap: 18 }}>
                <span style={{ width: 11, height: 11, borderRadius: "50%", background: accent, marginTop: 6, flexShrink: 0 }} />
                <div>
                  <h3 style={{ margin: 0, fontFamily: serif, fontWeight: 600, fontSize: 21, color: "#231d17" }}>{e.role}</h3>
                  <p style={{ margin: "3px 0 8px", fontSize: 14, fontWeight: 600, color: accent }}>{e.org}</p>
                  <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: "#544b41", maxWidth: 600 }}>{e.note}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT / FOOTER */}
      <footer id="contact" className="footer-section" style={{ background: "#211B15", color: "#EFE6D5", marginTop: 50, padding: "80px 0 40px" }}>
        <div className="section-inner" style={{ maxWidth: 1180, margin: "0 auto", padding: "0 40px" }}>
          <div
            className="contact-grid reveal"
            style={{
              display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 48, alignItems: "end",
              paddingBottom: 54, borderBottom: "1px solid rgba(239,230,213,0.12)",
            }}
          >
            <div>
              <p style={{ margin: "0 0 16px", fontFamily: mono, fontSize: 12, letterSpacing: ".18em", textTransform: "uppercase", color: accent }}>
                // Let&apos;s talk
              </p>
              <h2 className="contact-h2" style={{ margin: 0, fontFamily: serif, fontWeight: 500, fontSize: 50, lineHeight: 1.05, letterSpacing: "-0.015em", color: "#F6EEDD" }}>
                Have a project, role, or research idea?
              </h2>
              <a
                href="mailto:gimerbone@gmail.com"
                className="contact-email-btn"
                style={{
                  display: "inline-flex", alignItems: "center", gap: 11, marginTop: 30,
                  textDecoration: "none", background: accent, color: "#F6EEDD",
                  fontSize: 16, fontWeight: 600, padding: "14px 26px", borderRadius: 999,
                }}
              >
                gimerbone@gmail.com <span style={{ fontFamily: mono }}>→</span>
              </a>
            </div>
            <div className="reveal" style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {links.map((l) => (
                <a
                  key={l.kind}
                  href={l.url}
                  target="_blank"
                  rel="noopener"
                  className="social-link"
                  style={{
                    textDecoration: "none", display: "flex", alignItems: "center", justifyContent: "space-between",
                    gap: 16, padding: "15px 4px", borderBottom: "1px solid rgba(239,230,213,0.1)", color: "#d8cebb",
                  }}
                >
                  <span style={{ fontFamily: mono, fontSize: 11, letterSpacing: ".06em", color: "#9a8f7b" }}>{l.kind}</span>
                  <span style={{ fontSize: 15, fontWeight: 600 }}>{l.label}</span>
                </a>
              ))}
            </div>
          </div>
          <div className="footer-bottom" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20, paddingTop: 28, flexWrap: "wrap" }}>
            <span style={{ fontFamily: mono, fontSize: 12, color: "#9a8f7b" }}>Muhammad Hafizh · Bandung, Indonesia</span>
            <span style={{ fontFamily: mono, fontSize: 12, color: "#9a8f7b" }}>
              © 2026 · built from scratch
              <span style={{ animation: "pdblink 1.1s step-end infinite", color: accent }}>_</span>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
