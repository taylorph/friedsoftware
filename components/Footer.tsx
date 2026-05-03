import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer style={{ borderTop: "1px solid var(--border)", marginTop: "6rem" }}>
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-mono text-xs md:text-sm mb-1" style={{ color: "var(--text-secondary)" }}>
              Built by Taylor Phan under fried.software
            </p>
            <p className="font-mono text-xs md:text-sm" style={{ color: "var(--text-muted)" }}>
              Open to SWE internships and early-career roles
            </p>
          </div>
          <nav aria-label="Footer links">
            <ul className="flex items-center gap-4" role="list">
              {[
                { label: "GitHub", href: "https://github.com/taylorph", external: true },
                { label: "Resume", href: "/resume", external: false },
                { label: "Email", href: "mailto:taylor@friedsoftware.com", external: true },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className="font-mono text-xs md:text-sm transition-colors duration-150"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {link.label} ↗
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="font-mono text-2xs md:text-xs mt-6" style={{ color: "var(--text-muted)", opacity: 0.5 }}>
          &copy; {year} Fried Software
        </p>
      </div>
    </footer>
  );
}
