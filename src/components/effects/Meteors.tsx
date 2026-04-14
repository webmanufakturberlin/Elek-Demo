interface MeteorsProps {
  count?: number;
  className?: string;
}

export function Meteors({ count = 6, className = "" }: MeteorsProps) {
  const meteors = Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 8 + 2}s`,
    duration: `${Math.random() * 2 + 1}s`,
    size: Math.random() * 1 + 0.5,
    color: Math.random() > 0.5 ? "#3B82F6" : "#F59E0B",
  }));

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`} aria-hidden="true">
      {meteors.map((m) => (
        <span
          key={m.id}
          className="absolute block"
          style={{
            top: "-5%",
            left: m.left,
            width: `${m.size}px`,
            height: `${m.size}px`,
            borderRadius: "50%",
            backgroundColor: m.color,
            boxShadow: `0 0 8px 2px ${m.color}`,
            animation: `meteor ${m.duration} linear ${m.delay} infinite`,
          }}
        >
          <span
            className="absolute top-1/2 block -translate-y-1/2"
            style={{
              width: "80px",
              height: "1px",
              background: `linear-gradient(90deg, ${m.color}, transparent)`,
              right: "100%",
            }}
          />
        </span>
      ))}
    </div>
  );
}
