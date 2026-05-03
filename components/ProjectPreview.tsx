"use client";

import { useEffect, useRef } from "react";
import type { Project } from "@/data/projects";
import { getStackColor } from "@/data/stackColors";

interface ProjectPreviewProps {
  project: Project | null;
  visible: boolean;
}

export default function ProjectPreview({ project, visible }: ProjectPreviewProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (visible && project?.preview.video) {
      video.play().catch(() => {});
    } else {
      video.pause();
      video.currentTime = 0;
    }
  }, [visible, project]);

  return (
    <div
      className="sticky top-20 rounded overflow-hidden transition-opacity duration-200"
      style={{
        border: "1px solid var(--border)",
        backgroundColor: "var(--surface)",
        opacity: visible ? 1 : 0,
      }}
      aria-hidden="true"
    >
      {/* Video */}
      <div className="aspect-video" style={{ backgroundColor: "var(--surface-raised)" }}>
        {project?.preview.video ? (
          <video
            ref={videoRef}
            src={project.preview.video}
            muted
            loop
            playsInline
            poster={project.preview.image}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>
              no preview
            </span>
          </div>
        )}
      </div>

      {/* Meta */}
      {project && (
        <div className="p-3" style={{ borderTop: "1px solid var(--border)" }}>
          <p className="font-mono text-xs font-medium mb-1" style={{ color: "var(--text-primary)" }}>
            {project.name}
          </p>
          <p className="text-xs leading-relaxed mb-2" style={{ color: "var(--text-secondary)" }}>
            {project.description}
          </p>
          <div className="flex flex-wrap gap-1">
            {project.stack.slice(0, 4).map((tech) => {
              const c = getStackColor(tech);
              return (
                <span
                  key={tech}
                  className="font-mono text-2xs px-1.5 py-0.5 rounded-sm border"
                  style={{ backgroundColor: c.bg, color: c.text, borderColor: c.border }}
                >
                  {tech}
                </span>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
