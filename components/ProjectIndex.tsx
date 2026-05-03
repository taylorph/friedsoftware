"use client";

import { useState } from "react";
import type { Project } from "@/data/projects";
import ProjectRow from "./ProjectRow";
import ProjectPreview from "./ProjectPreview";

interface ProjectIndexProps {
  projects: Project[];
}

export default function ProjectIndex({ projects }: ProjectIndexProps) {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const activeProject = projects.find((p) => p.slug === hoveredSlug) ?? null;

  return (
    <div className="flex gap-4 items-start">
      {/* Table */}
      <div
        className="flex-1 min-w-0 rounded overflow-hidden"
        style={{ border: "1px solid var(--border)", backgroundColor: "var(--surface)" }}
      >
        {/* Header */}
        <div
          className="flex items-center gap-4 px-4 py-2"
          style={{ borderBottom: "1px solid var(--border)", backgroundColor: "var(--surface-raised)" }}
        >
          <span className="font-mono text-2xs uppercase tracking-wider flex-1" style={{ color: "var(--text-muted)" }}>
            Project
          </span>
          <span className="hidden sm:block font-mono text-2xs uppercase tracking-wider w-32 text-right" style={{ color: "var(--text-muted)" }}>
            Type / Stack
          </span>
          <span className="hidden sm:block w-4" aria-hidden="true" />
        </div>

        <ul role="list">
          {projects.map((project) => (
            <ProjectRow
              key={project.slug}
              project={project}
              onHover={setHoveredSlug}
              isActive={hoveredSlug === project.slug}
            />
          ))}
        </ul>
      </div>

      {/* Preview panel — desktop only */}
      <div className="hidden lg:block w-72 shrink-0">
        <ProjectPreview project={activeProject} visible={activeProject !== null} />
      </div>
    </div>
  );
}
