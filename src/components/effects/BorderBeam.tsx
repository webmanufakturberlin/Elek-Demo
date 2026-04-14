interface BorderBeamProps {
  className?: string;
  color?: string;
  duration?: number;
  size?: number;
}

export function BorderBeam({
  className = "",
  color = "hsl(var(--electric-blue))",
  duration = 6,
  size = 100,
}: BorderBeamProps) {
  return (
    <div className={`absolute inset-0 rounded-[inherit] overflow-hidden pointer-events-none ${className}`} aria-hidden="true">
      <div
        className="absolute"
        style={{
          width: `${size}px`,
          height: `${size}px`,
          background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
          offsetPath: `rect(0 100% 100% 0 round var(--radius, 12px))`,
          animation: `border-beam ${duration}s linear infinite`,
          offsetDistance: "0%",
          top: "-50px",
          left: "-50px",
        }}
      />
    </div>
  );
}
