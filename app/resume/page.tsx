import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PrintButton from "@/components/PrintButton";

export const metadata: Metadata = {
  title: "Taylor Phan — Resume",
  description: "Software Engineering student at UT Dallas. Backend systems, desktop tools, WebRTC. Seeking SWE internships and early-career roles.",
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-8">
      <h2
        className="font-mono text-xs md:text-sm uppercase tracking-widest mb-4 pb-2"
        style={{ color: "var(--text-muted)", borderBottom: "1px solid var(--border)" }}
      >
        {title}
      </h2>
      {children}
    </div>
  );
}

export default function ResumePage() {
  return (
    <>
      <Header />
      <main className="max-w-3xl mx-auto px-4 pt-12 pb-20">

        {/* Page header */}
        <div className="mb-8">
          <p className="font-mono text-xs md:text-sm uppercase tracking-widest mb-3" style={{ color: "var(--text-muted)" }}>
            resume
          </p>
          <h1 className="font-mono text-2xl md:text-3xl font-medium mb-2" style={{ color: "var(--text-primary)" }}>
            Taylor Phan
          </h1>
          <p className="text-sm md:text-base mb-4" style={{ color: "var(--text-secondary)" }}>
            Software Engineering Student · Backend + Tools Developer
          </p>
          <p className="font-mono text-xs md:text-sm mb-6" style={{ color: "var(--accent)" }}>
            Actively seeking SWE internships / new grad roles
          </p>
          <div className="flex items-center gap-3">
            <PrintButton />
          </div>
        </div>

        {/* Divider */}
        <div style={{ borderTop: "1px solid var(--border)", marginBottom: "2rem" }} />

        {/* Summary */}
        <Section title="Summary">
          <p className="text-sm md:text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            Software Engineering student at The University of Texas at Dallas completing final degree requirements in Summer 2026.
            Ex-Apple Specialist with hands-on experience building backend systems, desktop tools, WebRTC prototypes, automation scripts,
            and full-stack applications. Seeking software engineering internship, new grad, or early-career roles.
          </p>
        </Section>

        {/* Experience */}
        <Section title="Experience">
          <div className="mb-2">
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-3">
              <span className="font-mono text-sm md:text-base font-medium" style={{ color: "var(--text-primary)" }}>
                Apple — Specialist
              </span>
              <span className="font-mono text-xs md:text-sm" style={{ color: "var(--text-muted)" }}>
                Dallas, TX · Oct 2023 – Apr 2026
              </span>
            </div>
            <ul className="space-y-1.5">
              {[
                "Delivered technical product guidance in a high-traffic retail environment",
                "Communicated complex concepts clearly to non-technical users",
                "Built strong troubleshooting and interpersonal skills under pressure",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 font-mono text-xs md:text-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <span style={{ color: "var(--accent)", flexShrink: 0, marginTop: "1px" }}>·</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Section>

        {/* Projects */}
        <Section title="Projects">
          {[
            {
              name: "Fried Stream — WebRTC Streaming System",
              items: [
                "Built custom WebSocket signaling server (offer/answer/ICE exchange)",
                "Implemented room logic and host-controlled peer approval flow",
              ],
            },
            {
              name: "ThermlVision — Thermal Detection Platform",
              items: [
                "Built backend routes and full pytest testing suite",
                "Implemented PDF/report generation from detection logs",
              ],
            },
            {
              name: "Audly — Desktop Media Tool",
              items: [
                "Built GUI-based audio extraction workflow using Python",
                "Integrated yt-dlp + FFmpeg with single-binary PyInstaller packaging",
              ],
            },
          ].map((project) => (
            <div key={project.name} className="mb-5">
              <p className="font-mono text-sm md:text-base font-medium mb-2" style={{ color: "var(--text-primary)" }}>
                {project.name}
              </p>
              <ul className="space-y-1">
                {project.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 font-mono text-xs md:text-sm"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    <span style={{ color: "var(--accent)", flexShrink: 0, marginTop: "1px" }}>·</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Section>

        {/* Skills */}
        <Section title="Skills">
          {[
            {
              category: "Languages",
              items: "Java, Python, TypeScript, JavaScript, C++, SQL",
            },
            {
              category: "Backend",
              items: "FastAPI, REST APIs, WebSockets, WebRTC",
            },
            {
              category: "Tools",
              items: "Git, Pytest, JUnit, IntelliJ",
            },
          ].map((row) => (
            <div key={row.category} className="flex gap-4 mb-3">
              <span
                className="font-mono text-xs md:text-sm w-24 shrink-0"
                style={{ color: "var(--text-muted)" }}
              >
                {row.category}
              </span>
              <span
                className="font-mono text-xs md:text-sm"
                style={{ color: "var(--text-secondary)" }}
              >
                {row.items}
              </span>
            </div>
          ))}
        </Section>

        {/* Education */}
        <Section title="Education">
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
            <span className="font-mono text-sm md:text-base font-medium" style={{ color: "var(--text-primary)" }}>
              The University of Texas at Dallas
            </span>
            <span className="font-mono text-xs md:text-sm" style={{ color: "var(--text-muted)" }}>
              Graduating Summer 2026
            </span>
          </div>
          <p className="font-mono text-xs md:text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
            B.S. Software Engineering
          </p>
        </Section>

        {/* PDF note */}
        <p className="font-mono text-2xs md:text-xs" style={{ color: "var(--text-muted)" }}>
          PDF version available via the download button above.
          Contact: <Link href="mailto:taylor@friedsoftware.com" className="underline" style={{ color: "var(--text-muted)" }}>taylor@friedsoftware.com</Link>
        </p>

      </main>
      <Footer />
    </>
  );
}
