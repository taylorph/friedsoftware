import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StatBar from "@/components/StatBar";
import SectionCard from "@/components/SectionCard";
import ProjectIndex from "@/components/ProjectIndex";
import FeaturedProjects from "@/components/FeaturedProjects";
import { projects } from "@/data/projects";

const sections = [
  {
    title: "Projects",
    description: "Shipped tools, backend systems, desktop apps, and experiments.",
    href: "/#work",
    count: projects.length,
    meta: "backend · desktop · web · AI",
  },
  {
    title: "Tools",
    description: "Utilities and workflow-focused software built to solve specific problems.",
    href: "/#work",
    meta: "python · swift · js",
  },
  {
    title: "Shop",
    description: "After Effects scripts and automation panels.",
    href: "/#shop",
    count: 1,
    meta: "extendscript · after effects",
  },
  {
    title: "Build Notes",
    description: "Engineering write-ups explaining decisions, bugs, and lessons.",
    href: "#",
    meta: "coming soon",
  },
];


export default function Home() {
  return (
    <>
      <Header />
      <main>

        {/* ── Hero ─────────────────────────────────────────────────── */}
        <section className="max-w-5xl mx-auto px-4 pt-16 pb-12">
          <p className="font-mono text-xs md:text-sm uppercase tracking-widest mb-4" style={{ color: "var(--text-muted)" }}>
            software engineering portfolio
          </p>
          <h1 className="font-mono text-2xl sm:text-3xl md:text-4xl font-medium leading-tight mb-4" style={{ color: "var(--text-primary)" }}>
            Taylor Phan builds practical software systems.
          </h1>
          <p className="text-sm md:text-base leading-relaxed max-w-xl mb-2" style={{ color: "var(--text-secondary)" }}>
            Backend tools, desktop apps, WebRTC experiments, and automation projects built with clean architecture and real deployment in mind.
          </p>
          <p className="text-xs md:text-sm leading-relaxed max-w-xl mb-8" style={{ color: "var(--text-muted)" }}>
            Currently seeking software engineering internships and early-career opportunities.
          </p>
          <div className="flex items-center gap-3 flex-wrap">
            <Link
              href="#work"
              className="font-mono text-xs md:text-sm px-4 py-2 rounded transition-colors duration-150"
              style={{ backgroundColor: "var(--accent-dim)", border: "1px solid rgba(63,185,80,0.35)", color: "var(--accent)" }}
            >
              View Work
            </Link>
            <Link
              href="https://github.com/taylorph"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs md:text-sm px-4 py-2 rounded transition-colors duration-150"
              style={{ border: "1px solid var(--border)", color: "var(--text-secondary)" }}
            >
              GitHub ↗
            </Link>
            <Link
              href="/resume"
              className="font-mono text-xs md:text-sm transition-colors duration-150 hover:underline"
              style={{ color: "var(--text-muted)" }}
            >
              resume ↗
            </Link>
          </div>

          {/* ── Proof row ──────────────────────────────────────────── */}
          <div
            className="mt-8 flex flex-wrap gap-x-4 gap-y-1 font-mono text-2xs md:text-xs"
            style={{ color: "var(--text-muted)" }}
          >
            <span>Java · Python · TypeScript</span>
            <span style={{ color: "var(--border)" }}>|</span>
            <span>Backend APIs · WebSockets · WebRTC</span>
            <span style={{ color: "var(--border)" }}>|</span>
            <span>Desktop tools · automation</span>
            <span style={{ color: "var(--border)" }}>|</span>
            <span>Projects that actually run</span>
          </div>
        </section>

        {/* ── Stat bar ─────────────────────────────────────────────── */}
        <StatBar />

        {/* ── Candidate Snapshot ───────────────────────────────────── */}
        <section className="max-w-5xl mx-auto px-4 py-10" aria-labelledby="snapshot-heading">
          <h2
            id="snapshot-heading"
            className="font-mono text-xs md:text-sm uppercase tracking-widest mb-6"
            style={{ color: "var(--text-muted)" }}
          >
            Candidate Snapshot
          </h2>
          <div
            className="rounded p-6 md:p-8"
            style={{ border: "1px solid var(--border)", backgroundColor: "var(--surface)" }}
          >
            <p className="text-sm md:text-base leading-relaxed mb-3" style={{ color: "var(--text-secondary)" }}>
              I&apos;m Taylor Phan, a software engineering student building practical systems under fried.software. My work focuses on backend systems, developer tools, desktop utilities, and software that solves real workflow problems.
            </p>
            <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: "var(--text-secondary)" }}>
              I prioritize clean architecture, understandable code, and shipping projects that work beyond demos.
            </p>
            <ul className="space-y-2">
              {[
                "Software Engineering student (UT Dallas), graduating Summer 2026",
                "Strong in Java, Python, TypeScript, JavaScript, SQL",
                "Experience with REST APIs, WebSockets, WebRTC, FastAPI, Supabase",
                "Built real projects: streaming systems, desktop tools, backend services",
                "Actively seeking SWE internships and early-career roles",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 font-mono text-xs md:text-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <span style={{ color: "var(--accent)", marginTop: "1px", flexShrink: 0 }}>→</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Section grid ─────────────────────────────────────────── */}
        <section className="max-w-5xl mx-auto px-4 pb-10" aria-labelledby="sections-heading">
          <h2
            id="sections-heading"
            className="font-mono text-xs md:text-sm uppercase tracking-widest mb-4"
            style={{ color: "var(--text-muted)" }}
          >
            Index
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {sections.map((s) => (
              <SectionCard key={s.title} {...s} />
            ))}
          </div>
        </section>

        {/* ── Project index ─────────────────────────────────────────── */}
        <section id="work" className="max-w-5xl mx-auto px-4 pb-10" aria-labelledby="projects-heading">
          <div className="flex items-center justify-between mb-4">
            <h2
              id="projects-heading"
              className="font-mono text-xs md:text-sm uppercase tracking-widest"
              style={{ color: "var(--text-muted)" }}
            >
              Projects
            </h2>
            <span className="font-mono text-2xs md:text-xs" style={{ color: "var(--text-muted)" }}>
              hover to preview
            </span>
          </div>
          <ProjectIndex projects={projects} />
        </section>

        {/* ── Featured Projects ─────────────────────────────────────── */}
        <section className="max-w-5xl mx-auto px-4 pb-16" aria-labelledby="featured-heading">
          <h2
            id="featured-heading"
            className="font-mono text-xs md:text-sm uppercase tracking-widest mb-4"
            style={{ color: "var(--text-muted)" }}
          >
            Featured
          </h2>
          <FeaturedProjects />
        </section>

      </main>
      <Footer />
    </>
  );
}
