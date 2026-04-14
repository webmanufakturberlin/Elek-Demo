import { useEffect, useRef, ReactNode } from "react";

interface SparklesTextProps {
  children: ReactNode;
  className?: string;
  color?: string;
}

interface Sparkle {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
}

export function SparklesText({ children, className = "", color = "#F59E0B" }: SparklesTextProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const sparklesRef = useRef<Sparkle[]>([]);

  useEffect(() => {
    sparklesRef.current = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 6 + 3,
      delay: Math.random() * 3,
      duration: Math.random() * 1.5 + 1,
    }));
  }, []);

  const sparkles = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 6 + 3,
    delay: Math.random() * 3,
    duration: Math.random() * 1.5 + 1,
  }));

  return (
    <span ref={containerRef} className={`relative inline-block ${className}`}>
      {children}
      {sparkles.map((s) => (
        <svg
          key={s.id}
          className="absolute pointer-events-none"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            animation: `sparkle ${s.duration}s ease-in-out ${s.delay}s infinite`,
          }}
          viewBox="0 0 24 24"
          fill={color}
          aria-hidden="true"
        >
          <path d="M12 0L14.59 8.41L23 12L14.59 15.59L12 24L9.41 15.59L1 12L9.41 8.41L12 0Z" />
        </svg>
      ))}
    </span>
  );
}
