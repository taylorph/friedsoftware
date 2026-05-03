import { projects } from "@/data/projects";

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

function buildStats() {
  const total = projects.length;
  const shipped = projects.filter((p) => p.status === "shipped" || p.status === "complete").length;
  const prototypes = projects.filter((p) => p.status === "prototype").length;
  const building = projects.find((p) => p.status === "building");

  return [
    { value: pad(total),        label: "projects built" },
    { value: pad(shipped),      label: "shipped tools" },
    { value: pad(prototypes),   label: "active prototype" },
    { value: "Java · Python · TS", label: "", isStack: true },
    building
      ? { value: building.name.toLowerCase(), label: "building:", isName: true }
      : { value: "—", label: "building:", isName: false },
  ];
}

export default function StatBar() {
  const stats = buildStats();

  return (
    <div
      role="region"
      aria-label="Lab statistics"
      style={{ borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", overflowX: "auto" }}
    >
      <div className="max-w-5xl mx-auto px-4">
        <ul className="flex items-center min-w-max" role="list">
          {stats.map((stat, i) => (
            <li
              key={i}
              className="flex items-baseline gap-2 px-5 py-3"
              style={{
                borderRight: i < stats.length - 1 ? "1px solid var(--border)" : "none",
                paddingLeft: i === 0 ? 0 : undefined,
                paddingRight: i === stats.length - 1 ? 0 : undefined,
              }}
            >
              {"isStack" in stat && stat.isStack ? (
                <span className="font-mono text-xs md:text-sm font-medium" style={{ color: "var(--text-secondary)" }}>
                  {stat.value}
                </span>
              ) : stat.isName !== undefined ? (
                <>
                  <span className="font-mono text-xs md:text-sm" style={{ color: "var(--text-muted)" }}>
                    {stat.label}
                  </span>
                  <span className="font-mono text-sm md:text-base font-medium" style={{ color: "var(--accent)" }}>
                    {stat.value}
                  </span>
                </>
              ) : (
                <>
                  <span className="font-mono text-sm md:text-base font-medium" style={{ color: "var(--text-primary)" }}>
                    {stat.value}
                  </span>
                  <span className="font-mono text-xs md:text-sm" style={{ color: "var(--text-muted)" }}>
                    {stat.label}
                  </span>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
