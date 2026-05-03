import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

type NavLink = { label: string; href: string; external?: boolean; highlight?: boolean };

const navLinks: NavLink[] = [
  { label: "Work", href: "/#work" },
  { label: "Shop", href: "/#shop" },
  { label: "GitHub", href: "https://github.com/taylorph", external: true },
  { label: "Resume", href: "/resume", highlight: true },
];

// Splits "fried" into individual spans for the rainbow animation.
// "software" stays in the muted accent color — the rainbow is the trademark mark.
function FriedWordmark() {
  return (
    <Link
      href="/"
      className="font-mono text-sm md:text-base font-medium tracking-tight"
      aria-label="Fried Software — home"
    >
      <span className="fried-rainbow" aria-hidden="true">
        {"fried".split("").map((char, i) => (
          <span key={i}>{char}</span>
        ))}
      </span>
      {/* visually hidden full text for screen readers */}
      <span className="sr-only">fried</span>
      <span style={{ color: "var(--text-secondary)" }}>
        <span style={{ color: "var(--text-muted)" }}>.</span>software
      </span>
    </Link>
  );
}

export default function Header() {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        borderBottom: "1px solid var(--border)",
        backgroundColor: "var(--bg)",
        backdropFilter: "blur(8px)",
      }}
    >
      <div className="max-w-5xl mx-auto px-4 h-12 flex items-center justify-between">
        <FriedWordmark />

        <div className="flex items-center gap-2">
          <nav aria-label="Main navigation">
            <ul className="flex items-center gap-1" role="list">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className="px-3 py-1.5 text-xs md:text-sm font-mono transition-colors duration-150 rounded"
                    style={
                      link.highlight
                        ? { color: "var(--accent)", border: "1px solid rgba(63,185,80,0.25)", borderRadius: "4px" }
                        : { color: "var(--text-secondary)" }
                    }
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Theme toggle — compact, sits at end of nav */}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
