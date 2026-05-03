// Canonical, muted brand colors for stack tags.
// Sourced from devicon / official brand colors, then desaturated/toned
// to fit the site's dark aesthetic — no aggressive crimsons or neons.

export const stackColors: Record<string, { bg: string; text: string; border: string }> = {
  // Languages
  Python:       { bg: "rgba(55,118,171,0.15)",  text: "#6fa8d0", border: "rgba(55,118,171,0.3)"  },
  JavaScript:   { bg: "rgba(200,170,60,0.12)",  text: "#c8aa3c", border: "rgba(200,170,60,0.28)" },
  TypeScript:   { bg: "rgba(49,120,198,0.15)",  text: "#5b9bd5", border: "rgba(49,120,198,0.3)"  },
  Swift:        { bg: "rgba(210,100,50,0.13)",  text: "#d4714a", border: "rgba(210,100,50,0.28)" },
  ExtendScript: { bg: "rgba(120,80,180,0.13)",  text: "#a07ac8", border: "rgba(120,80,180,0.28)" },

  // Frameworks / runtimes
  "Next.js":    { bg: "rgba(160,160,160,0.1)",  text: "#a0a0a0", border: "rgba(160,160,160,0.2)" },
  FastAPI:      { bg: "rgba(5,150,105,0.13)",   text: "#34a97e", border: "rgba(5,150,105,0.28)"  },
  WebRTC:       { bg: "rgba(50,140,100,0.13)",  text: "#4dab80", border: "rgba(50,140,100,0.28)" },
  WebSockets:   { bg: "rgba(80,120,200,0.12)",  text: "#7096d4", border: "rgba(80,120,200,0.25)" },

  // Tools / platforms
  PyInstaller:  { bg: "rgba(55,118,171,0.10)",  text: "#5a9abf", border: "rgba(55,118,171,0.22)" },
  "yt-dlp":     { bg: "rgba(180,60,60,0.10)",   text: "#b87070", border: "rgba(180,60,60,0.22)"  },
  FFmpeg:       { bg: "rgba(100,180,80,0.10)",  text: "#78b85c", border: "rgba(100,180,80,0.22)" },
  Supabase:     { bg: "rgba(62,207,142,0.10)",  text: "#3ecf8e", border: "rgba(62,207,142,0.22)" },
  YOLO:         { bg: "rgba(200,140,40,0.11)",  text: "#c89a38", border: "rgba(200,140,40,0.24)" },
  pytest:       { bg: "rgba(55,118,171,0.10)",  text: "#5a9abf", border: "rgba(55,118,171,0.22)" },
  macOS:        { bg: "rgba(140,140,155,0.10)", text: "#9898a8", border: "rgba(140,140,155,0.22)"},
  "screen capture": { bg: "rgba(100,100,120,0.10)", text: "#8888a0", border: "rgba(100,100,120,0.22)" },
  automation:   { bg: "rgba(100,100,120,0.10)", text: "#8888a0", border: "rgba(100,100,120,0.22)" },
  Tailwind:     { bg: "rgba(6,182,212,0.11)",   text: "#22bad0", border: "rgba(6,182,212,0.24)"  },
  "After Effects": { bg: "rgba(120,80,180,0.12)", text: "#9d6ec8", border: "rgba(120,80,180,0.26)" },
  "TMDb API":   { bg: "rgba(3,92,166,0.12)",    text: "#4a8fc0", border: "rgba(3,92,166,0.26)"   },
};

// Fallback for any tech not in the map
export const defaultStackColor = {
  bg: "rgba(139,148,158,0.1)",
  text: "#7a8490",
  border: "rgba(139,148,158,0.2)",
};

export function getStackColor(tech: string) {
  return stackColors[tech] ?? defaultStackColor;
}
