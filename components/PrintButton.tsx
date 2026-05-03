"use client";

export default function PrintButton() {
  return (
    <button
      onClick={() => window.print()}
      className="font-mono text-xs md:text-sm px-4 py-2 rounded transition-colors duration-150"
      style={{
        backgroundColor: "var(--accent-dim)",
        border: "1px solid rgba(63,185,80,0.35)",
        color: "var(--accent)",
        cursor: "pointer",
      }}
    >
      Download PDF ↓
    </button>
  );
}
