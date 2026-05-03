import type { ProjectStatus } from "@/data/projects";

interface StatusBadgeProps {
  status: ProjectStatus;
  size?: "sm" | "md";
}

// Colors are intentionally muted — same palette philosophy as stack tags
const statusConfig: Record<ProjectStatus, { label: string; color: string; bg: string; border: string }> = {
  shipped:   { label: "shipped",   color: "#5aab6a", bg: "rgba(90,171,106,0.12)",  border: "rgba(90,171,106,0.28)"  },
  building:  { label: "building",  color: "#c8a040", bg: "rgba(200,160,64,0.12)",  border: "rgba(200,160,64,0.28)"  },
  complete:  { label: "complete",  color: "#5a9fd4", bg: "rgba(90,159,212,0.12)",  border: "rgba(90,159,212,0.28)"  },
  prototype: { label: "prototype", color: "#8896a4", bg: "rgba(136,150,164,0.10)", border: "rgba(136,150,164,0.24)" },
  shop:      { label: "shop",      color: "#a07abf", bg: "rgba(160,122,191,0.12)", border: "rgba(160,122,191,0.28)" },
  learning:  { label: "learning",  color: "#6fa8d0", bg: "rgba(111,168,208,0.12)", border: "rgba(111,168,208,0.28)" },
};

export default function StatusBadge({ status, size = "sm" }: StatusBadgeProps) {
  const { label, color, bg, border } = statusConfig[status];

  return (
    <span
      className="inline-flex items-center font-mono uppercase tracking-wider rounded-sm border"
      style={{
        color,
        backgroundColor: bg,
        borderColor: border,
        fontSize: size === "sm" ? "0.6rem" : "0.7rem",
        padding: size === "sm" ? "1px 5px" : "2px 7px",
        letterSpacing: "0.08em",
      }}
    >
      {label}
    </span>
  );
}
