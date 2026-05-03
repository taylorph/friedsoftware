interface DemoFrameProps {
  video?: string;
  image?: string;
  title: string;
}

export default function DemoFrame({ video, image, title }: DemoFrameProps) {
  if (!video && !image) {
    return (
      <div className="aspect-video rounded border border-border bg-surface-raised flex items-center justify-center">
        <span className="font-mono text-sm text-text-muted">preview coming soon</span>
      </div>
    );
  }

  if (video) {
    return (
      <div className="rounded border border-border overflow-hidden bg-surface-raised">
        <video
          src={video}
          poster={image}
          controls
          muted
          loop
          playsInline
          className="w-full"
          aria-label={`Demo video for ${title}`}
        />
      </div>
    );
  }

  return (
    <div className="rounded border border-border overflow-hidden bg-surface-raised">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={image}
        alt={`Preview of ${title}`}
        className="w-full"
        loading="lazy"
      />
    </div>
  );
}
