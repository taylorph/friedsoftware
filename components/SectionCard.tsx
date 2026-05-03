"use client";

import Link from "next/link";

interface SectionCardProps {
  title: string;
  description: string;
  href: string;
  count?: number;
  meta?: string;
}

export default function SectionCard({ title, description, href, count, meta }: SectionCardProps) {
  return (
    <Link
      href={href}
      className="group block p-4 rounded transition-colors duration-150"
      style={{
        border: "1px solid var(--border)",
        backgroundColor: "var(--surface)",
      }}
      onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "var(--surface-raised)")}
      onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "var(--surface)")}
    >
      <div className="flex items-center justify-between mb-2">
        <span
          className="font-mono text-sm md:text-base font-medium transition-colors duration-150 group-hover:text-accent"
          style={{ color: "var(--text-primary)" }}
        >
          {title}<span style={{ color: "var(--accent)" }}>/</span>
        </span>
        {count !== undefined && (
          <span className="font-mono text-2xs md:text-xs" style={{ color: "var(--text-muted)" }}>
            {String(count).padStart(2, "0")}
          </span>
        )}
      </div>
      <p className="text-xs md:text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
        {description}
      </p>
      {meta && (
        <p className="mt-2 font-mono text-2xs md:text-xs" style={{ color: "var(--text-muted)" }}>
          {meta}
        </p>
      )}
    </Link>
  );
}
