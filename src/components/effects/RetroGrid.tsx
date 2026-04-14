interface RetroGridProps {
  className?: string;
  opacity?: number;
}

export function RetroGrid({ className = "", opacity = 0.08 }: RetroGridProps) {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`} aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(hsl(var(--electric-blue) / ${opacity}) 1px, transparent 1px),
            linear-gradient(90deg, hsl(var(--electric-blue) / ${opacity}) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          transform: "perspective(500px) rotateX(60deg)",
          transformOrigin: "center top",
          maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.8) 0%, transparent 80%)",
          WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.8) 0%, transparent 80%)",
          height: "200%",
          top: "0",
          animation: "pulse-glow 4s ease-in-out infinite",
        }}
      />
    </div>
  );
}
