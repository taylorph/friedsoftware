"use client";

import Link from "next/link";
import type { Project } from "@/data/projects";
import { getStackColor } from "@/data/stackColors";
import StatusBadge from "./StatusBadge";

interface ProjectRowProps {
  project: Project;
  onHover: (slug: string | null) => void;
  isActive: boolean;
}

export default function ProjectRow({ project, onHover, isActive }: ProjectRowProps) {
  return (
    <li>
      <Link
        href={`/projects/${project.slug}`}
        className="group flex items-start gap-3 sm:gap-4 px-4 py-3 transition-colors duration-100"
        style={{
          borderBottom: "1px solid var(--border)",
          backgroundColor: isActive ? "var(--surface-raised)" : "transparent",
        }}
        onMouseEnter={() => onHover(project.slug)}
        onMouseLeave={() => onHover(null)}
        onFocus={() => onHover(project.slug)}
        onBlur={() => onHover(null)}
        aria-label={`${project.name} — ${project.description}`}
      >
        {/* Left: name + badge + description */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5 flex-wrap">
            <span
              className="font-mono text-sm md:text-base font-medium transition-colors duration-150"
              style={{ color: isActive ? "var(--accent)" : "var(--text-primary)" }}
            >
              {project.name}
            </span>
            <StatusBadge status={project.status} />
          </div>
          <p className="text-xs md:text-sm leading-relaxed truncate" style={{ color: "var(--text-secondary)" }}>
            {project.description}
          </p>
        </div>

        {/* Right: type + color-coded stack + phase */}
        <div className="hidden sm:flex flex-col items-end gap-1.5 shrink-0 text-right">
          <span className="font-mono text-2xs md:text-xs" style={{ color: "var(--text-muted)" }}>
            {project.type}
          </span>

          {/* Color-coded stack tags */}
          <div className="flex gap-1 flex-wrap justify-end">
            {project.stack.slice(0, 3).map((tech) => {
              const c = getStackColor(tech);
              return (
                <span
                  key={tech}
                  className="font-mono text-2xs md:text-xs px-1.5 py-0.5 rounded-sm border"
                  style={{
                    backgroundColor: c.bg,
                    color: c.text,
                    borderColor: c.border,
                  }}
                >
                  {tech}
                </span>
              );
            })}
            {project.stack.length > 3 && (
              <span className="font-mono text-2xs md:text-xs" style={{ color: "var(--text-muted)" }}>
                +{project.stack.length - 3}
              </span>
            )}
          </div>

          <span className="font-mono text-2xs opacity-50" style={{ color: "var(--text-muted)" }}>
            {project.phase}
          </span>
        </div>

        {/* Arrow */}
        <span
          className="hidden sm:block self-center text-xs md:text-sm font-mono transition-colors duration-150"
          style={{ color: isActive ? "var(--accent)" : "var(--text-muted)" }}
          aria-hidden="true"
        >
          →
        </span>
      </Link>
    </li>
  );
}
