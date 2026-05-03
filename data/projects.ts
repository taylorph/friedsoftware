export type ProjectStatus = "shipped" | "building" | "complete" | "prototype" | "shop" | "learning";
export type ProjectType =
  | "desktop app"
  | "macOS utility"
  | "AI/computer vision"
  | "WebRTC system"
  | "After Effects scripts"
  | "web app";

export interface Project {
  slug: string;
  name: string;
  status: ProjectStatus;
  type: ProjectType;
  description: string;
  stack: string[];
  links: {
    github?: string;
    download?: string;
    caseStudy?: string;
    shop?: string;
    demo?: string;
  };
  preview: {
    video?: string;
    image?: string;
  };
  detail: {
    overview: string;
    whyBuilt: string;
    technicalHighlights: string[];
    hardestProblem: string;
    learned: string;
  };
  phase: string; // e.g. "v1.2", "alpha", "in progress"
  updatedAt: string; // ISO date string
}

export const projects: Project[] = [
  {
    slug: "audly",
    name: "Audly",
    status: "shipped",
    type: "desktop app",
    description: "Desktop audio extraction tool with clean Mac and Windows release goals.",
    stack: ["Python", "PyInstaller", "yt-dlp", "FFmpeg"],
    links: {
      github: "#",
      download: "#",
    },
    preview: {
      video: "/projects/audly/preview.mp4",
    },
    phase: "v1.0",
    updatedAt: "2024-11-01",
    detail: {
      overview:
        "Audly is a desktop app that wraps yt-dlp and FFmpeg into a clean, native-feeling UI for pulling audio from any supported URL. Built for Mac and Windows with a single PyInstaller binary.",
      whyBuilt:
        "I needed a fast way to extract audio without touching the command line every time. The existing tools were either too complex or required runtime dependencies that non-technical users couldn't manage.",
      technicalHighlights: [
        "Single-file PyInstaller binary with bundled FFmpeg",
        "Async download queue to keep the UI responsive during extraction",
        "Format negotiation via yt-dlp's API rather than shell invocation",
        "Cross-platform path handling for Mac and Windows release targets",
      ],
      hardestProblem:
        "Getting PyInstaller to correctly bundle FFmpeg binaries without path conflicts on both platforms required careful spec file tuning and separate CI pipelines per OS.",
      learned:
        "Packaging Python apps for distribution is deceptively hard. Reproducible builds and signed binaries are a separate engineering problem from the app itself.",
    },
  },
  {
    slug: "flick",
    name: "Flick",
    status: "building",
    type: "macOS utility",
    description: "Scriptable GIF/product demo recorder with smooth cursor path playback.",
    stack: ["Swift", "macOS", "screen capture", "automation"],
    links: {
      github: "#",
    },
    preview: {
      video: "/projects/flick/preview.mp4",
    },
    phase: "alpha",
    updatedAt: "2025-04-10",
    detail: {
      overview:
        "Flick is a macOS utility for recording polished product demos and GIFs. It captures screen regions, smooths cursor paths, and exports lightweight MP4 or GIF files ready for docs and landing pages.",
      whyBuilt:
        "Every demo recording tool either bakes in clunky cursor effects or exports bloated files. I wanted something scriptable and fast that I could use as part of a CI-adjacent workflow.",
      technicalHighlights: [
        "Native Swift app using ScreenCaptureKit for low-latency frame capture",
        "Cursor path smoothing via bezier interpolation between recorded keyframes",
        "Export pipeline with configurable codec, resolution, and framerate",
        "Scriptable via a simple JSON config for automating demo sequences",
      ],
      hardestProblem:
        "ScreenCaptureKit's frame timing is not perfectly consistent, so cursor position playback required resampling the recorded path to match the actual frame timestamps.",
      learned:
        "macOS capture APIs have excellent performance headroom but require careful permissioning and entitlement handling for App Store versus direct distribution.",
    },
  },
  {
    slug: "thermlvision",
    name: "ThermlVision",
    status: "complete",
    type: "AI/computer vision",
    description: "Thermal human detection system for images and video with backend reporting.",
    stack: ["FastAPI", "Python", "Supabase", "YOLO", "pytest"],
    links: {
      github: "#",
      caseStudy: "#",
    },
    preview: {
      video: "/projects/thermlvision/preview.mp4",
    },
    phase: "complete",
    updatedAt: "2024-08-15",
    detail: {
      overview:
        "ThermlVision is a computer vision system that runs YOLO-based human detection on thermal imagery and video feeds, logging detections to a Supabase backend with timestamps and confidence scores.",
      whyBuilt:
        "Built as a contract project for a security-adjacent use case. The client needed something that could process thermal camera output without cloud latency.",
      technicalHighlights: [
        "Custom-tuned YOLO model weights for thermal (non-RGB) input",
        "FastAPI backend with async Supabase writes for detection logs",
        "Confidence threshold tuning to reduce false positives in low-contrast scenes",
        "Full pytest suite covering detection pipeline and API endpoints",
      ],
      hardestProblem:
        "Thermal imagery has very different contrast characteristics from RGB. The default YOLO weights performed poorly, so I built a small labeled dataset and fine-tuned for the thermal domain.",
      learned:
        "Domain adaptation for computer vision is often more impactful than model architecture changes. Good labeled data beats model complexity.",
    },
  },
  {
    slug: "fried-stream",
    name: "Fried Stream",
    status: "prototype",
    type: "WebRTC system",
    description: "Peer-to-peer streaming system with WebSocket signaling and room approval flow.",
    stack: ["JavaScript", "WebRTC", "WebSockets"],
    links: {
      github: "#",
    },
    preview: {
      video: "/projects/fried-stream/preview.mp4",
    },
    phase: "prototype",
    updatedAt: "2024-05-20",
    detail: {
      overview:
        "Fried Stream is a minimal WebRTC streaming setup with a WebSocket signaling server, room creation, and a host-controlled viewer approval flow. No third-party streaming infrastructure.",
      whyBuilt:
        "I wanted to understand WebRTC signaling from scratch rather than using a managed service. This was a learning project that became a real working prototype.",
      technicalHighlights: [
        "Custom WebSocket signaling server in Node.js handling offer/answer/ICE exchange",
        "Room-based session management with host approval queue",
        "Adaptive bitrate handling via RTCPeerConnection stats API",
        "STUN-only setup for direct peer connections on local networks",
      ],
      hardestProblem:
        "ICE candidate negotiation across different NAT configurations is nondeterministic. Getting reliable connections required careful candidate gathering and trickle ICE timing.",
      learned:
        "WebRTC is well-specified but the browser implementations have edge cases. Testing requires real network conditions, not just localhost.",
    },
  },
  {
    slug: "friedautofx",
    name: "FriedAutoFX",
    status: "shop",
    type: "After Effects scripts",
    description: "Automation scripts for faster motion graphics workflows.",
    stack: ["ExtendScript", "After Effects"],
    links: {
      shop: "#",
      demo: "#",
    },
    preview: {
      video: "/projects/friedautofx/preview.mp4",
    },
    phase: "v2.1",
    updatedAt: "2025-01-08",
    detail: {
      overview:
        "FriedAutoFX is a collection of After Effects scripts that automate repetitive motion graphics tasks: layer renaming, null parenting, expression application, and batch export configuration.",
      whyBuilt:
        "Motion graphics work involves a lot of repetitive setup. I built these scripts to cut project setup time significantly, and realized they were useful enough to sell.",
      technicalHighlights: [
        "ScriptUI panels for persistent in-app tool access",
        "Batch layer operations using AE's internal DOM via ExtendScript",
        "Expression library system for applying and managing complex rigs",
        "JSON-based preset storage for reusable workflow configurations",
      ],
      hardestProblem:
        "After Effects' ExtendScript environment is ES3-era JavaScript. Modern patterns like async/await don't exist, so complex multi-step operations required careful callback choreography.",
      learned:
        "Shipping paid tools requires documentation and support infrastructure that takes as much work as the tool itself.",
    },
  },
  {
    slug: "media-app",
    name: "Media App",
    status: "learning",
    type: "web app",
    description: "TMDb watchlist and episode tracking app built while learning modern frontend structure.",
    stack: ["Next.js", "TypeScript", "Tailwind", "TMDb API"],
    links: {
      github: "#",
    },
    preview: {
      video: "/projects/media-app/preview.mp4",
    },
    phase: "ongoing",
    updatedAt: "2025-03-01",
    detail: {
      overview:
        "A personal watchlist and episode tracker that pulls data from the TMDb API. Built as a structured learning project to internalize Next.js App Router patterns, TypeScript, and Tailwind.",
      whyBuilt:
        "I learn best by building something I'll actually use. I wanted a watchlist app without ads or dark patterns, and I wanted to understand App Router data fetching properly.",
      technicalHighlights: [
        "Server components for initial data fetching with client islands for interactivity",
        "TMDb API integration with typed response schemas using Zod",
        "Optimistic UI updates for watchlist add/remove actions",
        "Local persistence via localStorage with planned Supabase migration",
      ],
      hardestProblem:
        "Understanding the boundary between server and client components in App Router took iteration. Getting streaming and suspense boundaries right for the episode list required several rewrites.",
      learned:
        "App Router's mental model clicks once you stop thinking in terms of getServerSideProps and start thinking about component trees and fetch boundaries.",
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
