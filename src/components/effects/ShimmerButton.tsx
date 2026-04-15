import { ReactNode } from "react";

interface ShimmerButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  variant?: "amber" | "blue";
}

export function ShimmerButton({
  children,
  className = "",
  onClick,
  href,
  variant = "amber",
}: ShimmerButtonProps) {
  const bg = variant === "amber"
    ? "bg-gradient-to-r from-electric-amber to-electric-orange"
    : "bg-gradient-to-r from-electric-blue to-electric-cyan";

  const content = (
    <span
      className={`relative inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm overflow-hidden transition-transform hover:scale-[1.02] focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0F] ${bg} ${className}`}
      style={{ color: "white" }}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      <span
        className="absolute inset-0 z-0"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",
          animation: "shimmer 2.5s ease-in-out infinite",
        }}
        aria-hidden="true"
      />
    </span>
  );

  if (href) {
    return (
      <a href={href} onClick={onClick} className="inline-block">
        {content}
      </a>
    );
  }

  return (
    <button onClick={onClick} className="inline-block">
      {content}
    </button>
  );
}
