import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StatusBadge from "@/components/StatusBadge";
import DemoFrame from "@/components/DemoFrame";
import { getProject, projects } from "@/data/projects";

interface PageProps {
  params: { slug: string };
}

// Generate static params for all known projects
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

// Dynamic metadata per project
export function generateMetadata({ params }: PageProps): Metadata {
  const project = getProject(params.slug);
  if (!project) return { title: "Not Found" };

  return {
    title: `${project.name} — Fried Software`,
    description: project.description,
  };
}

export default function ProjectPage({ params }: PageProps) {
  const project = getProject(params.slug);
  if (!project) notFound();

  const { detail, stack, links } = project;

  return (
    <>
      <Header />

      <main className="max-w-3xl mx-auto px-4 py-12">
        {/* Back link */}
        <Link
          href="/#work"
          className="font-mono text-xs text-text-muted hover:text-text-primary transition-colors duration-150 mb-8 inline-block"
        >
          ← back to index
        </Link>

        {/* Title block */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2 flex-wrap">
            <h1 className="font-mono text-xl font-medium text-text-primary">
              {project.name}
            </h1>
            <StatusBadge status={project.status} size="md" />
          </div>
          <p className="text-text-secondary text-sm">{project.type}</p>
        </div>

        {/* Demo */}
        <div className="mb-10">
          <DemoFrame
            video={project.preview.video}
            image={project.preview.image}
            title={project.name}
          />
        </div>

        {/* Content sections */}
        <div className="space-y-10">
          <Section title="Overview">
            <p className="text-sm text-text-secondary leading-relaxed">{detail.overview}</p>
          </Section>

          <Section title="Why I built it">
            <p className="text-sm text-text-secondary leading-relaxed">{detail.whyBuilt}</p>
          </Section>

          <Section title="Technical highlights">
            <ul className="space-y-2" role="list">
              {detail.technicalHighlights.map((highlight) => (
                <li key={highlight} className="flex gap-2 text-sm text-text-secondary">
                  <span className="text-accent font-mono shrink-0">–</span>
                  <span className="leading-relaxed">{highlight}</span>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Hardest engineering problem">
            <p className="text-sm text-text-secondary leading-relaxed">{detail.hardestProblem}</p>
          </Section>

          <Section title="What I learned">
            <p className="text-sm text-text-secondary leading-relaxed">{detail.learned}</p>
          </Section>

          {/* Stack */}
          <Section title="Stack">
            <div className="flex flex-wrap gap-2">
              {stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-xs px-2.5 py-1 border border-border bg-surface-raised text-text-secondary rounded-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </Section>

          {/* Links */}
          {Object.keys(links).length > 0 && (
            <Section title="Links">
              <div className="flex flex-wrap gap-3">
                {links.github && (
                  <ExternalLink href={links.github} label="GitHub" />
                )}
                {links.download && (
                  <ExternalLink href={links.download} label="Download" />
                )}
                {links.caseStudy && (
                  <ExternalLink href={links.caseStudy} label="Case Study" />
                )}
                {links.shop && (
                  <ExternalLink href={links.shop} label="Shop" />
                )}
                {links.demo && (
                  <ExternalLink href={links.demo} label="Demo" />
                )}
              </div>
            </Section>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}

// ─── Sub-components local to this page ──────────────────────────────────────

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={`section-${title.replace(/\s/g, "-").toLowerCase()}`}>
      <h2
        id={`section-${title.replace(/\s/g, "-").toLowerCase()}`}
        className="font-mono text-xs text-text-muted uppercase tracking-widest mb-3 pb-2 border-b border-border"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

function ExternalLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-mono text-xs px-3 py-1.5 border border-border text-text-secondary hover:text-text-primary hover:border-border rounded transition-colors duration-150"
    >
      {label} ↗
    </Link>
  );
}
