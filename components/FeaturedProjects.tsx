"use client";

import Link from "next/link";

type ProjectStatus = "shipped" | "building" | "complete" | "prototype";

interface FeaturedProject {
  name: string;
  description: string;
  stack: string[];
  built: string[];
  status: ProjectStatus;
  slug: string;
}

const statusColors: Record<ProjectStatus, { color: string; bg: string; border: string }> = {
  shipped:   { color: "#5aab6a", bg: "rgba(90,171,106,0.12)",  border: "rgba(90,171,106,0.28)"  },
  building:  { color: "#c8a040", bg: "rgba(200,160,64,0.12)",  border: "rgba(200,160,64,0.28)"  },
  complete:  { color: "#5a9fd4", bg: "rgba(90,159,212,0.12)",  border: "rgba(90,159,212,0.28)"  },
  prototype: { color: "#8896a4", bg: "rgba(136,150,164,0.10)", border: "rgba(136,150,164,0.24)" },
};

const featuredProjects: FeaturedProject[] = [
  {
    name: "Fried Stream",
    description: "Real-time WebRTC streaming system",
    stack: ["JavaScript", "WebRTC", "WebSockets", "Node.js"],
    built: [
      "Room system with host-controlled join approval",
      "Custom WebSocket signaling: offer/answer + ICE exchange",
      "Peer connection management via RTCPeerConnection",
      "Debug panel for connection state inspection",
    ],
    status: "prototype",
    slug: "fried-stream",
  },
  {
    name: "ThermlVision",
    description: "Thermal human detection platform (sponsored)",
    stack: ["FastAPI", "Python", "React", "Supabase", "YOLO"],
    built: [
      "FastAPI backend routes and async Supabase writes",
      "PDF/report generation from detection logs",
      "Full pytest suite covering pipeline and API endpoints",
      "Custom-tuned YOLO weights for thermal imagery",
    ],
    status: "complete",
    slug: "thermlvision",
  },
  {
    name: "Audly",
    description: "Desktop media extraction tool",
    stack: ["Python", "yt-dlp", "FFmpeg", "PyInstaller"],
    built: [
      "GUI-based audio extraction workflow",
      "Single-binary PyInstaller packaging with bundled FFmpeg",
      "Async download queue for responsive UI",
      "Cross-platform release targets (Mac + Windows)",
    ],
    status: "shipped",
    slug: "audly",
  },
  {
    name: "Flick",
    description: "GIF/demo recorder for macOS",
    stack: ["Swift", "macOS", "ScreenCaptureKit"],
    built: [
      "System design and concept architecture complete",
      "Native Swift app with low-latency frame capture",
      "Cursor path smoothing via bezier interpolation",
      "Scriptable config for automated demo sequences",
    ],
    status: "building",
    slug: "flick",
  },
];

export default function FeaturedProjects() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {featuredProjects.map((project) => {
        const sc = statusColors[project.status];
        return (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="block rounded p-5 transition-colors duration-150"
            style={{ border: "1px solid var(--border)", backgroundColor: "var(--surface)" }}
            onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "var(--surface-raised)")}
            onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "var(--surface)")}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-mono text-sm md:text-base font-medium" style={{ color: "var(--text-primary)" }}>
                {project.name}
              </span>
              <span
                className="font-mono uppercase tracking-wider rounded-sm border"
                style={{
                  color: sc.color,
                  backgroundColor: sc.bg,
                  borderColor: sc.border,
                  fontSize: "0.6rem",
                  padding: "1px 5px",
                }}
              >
                {project.status}
              </span>
            </div>
            <p className="text-xs md:text-sm mb-3" style={{ color: "var(--text-secondary)" }}>
              {project.description}
            </p>
            <div className="flex flex-wrap gap-1 mb-4">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-2xs md:text-xs px-1.5 py-0.5 rounded-sm"
                  style={{
                    backgroundColor: "var(--surface-raised)",
                    border: "1px solid var(--border)",
                    color: "var(--text-muted)",
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
            <ul className="space-y-1">
              {project.built.map((item) => (
                <li
                  key={item}
                  className="font-mono text-2xs md:text-xs flex items-start gap-1.5"
                  style={{ color: "var(--text-muted)" }}
                >
                  <span style={{ color: "var(--accent)", flexShrink: 0 }}>·</span>
                  {item}
                </li>
              ))}
            </ul>
          </Link>
        );
      })}
    </div>
  );
}
