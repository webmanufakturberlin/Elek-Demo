import { useEffect, useRef, useState, ReactNode } from "react";

interface SpotlightProps {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export function Spotlight({ children, className = "" }: SpotlightProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };

    el.addEventListener("mousemove", handleMove);
    return () => el.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {isHovered && (
        <div
          className="absolute pointer-events-none z-0 transition-opacity duration-500"
          style={{
            background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, hsl(var(--electric-blue) / 0.07), transparent 60%)`,
            inset: 0,
          }}
          aria-hidden="true"
        />
      )}
      {children}
    </div>
  );
}
