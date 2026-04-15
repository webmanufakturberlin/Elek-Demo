import { useState, useEffect, useRef, useCallback } from "react";
import { Menu, X, Zap, Phone } from "lucide-react";
import { ShimmerButton } from "@/components/effects/ShimmerButton";
import { Link } from "react-router-dom";

const navLinks = [
  { label: "Leistungen", href: "/#leistungen" },
  { label: "Warum wir", href: "/#warum-wir" },
  { label: "Bewertungen", href: "/#bewertungen" },
  { label: "Kontakt", href: "/#kontakt" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on Escape key
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape" && mobileOpen) {
      setMobileOpen(false);
      toggleBtnRef.current?.focus();
    }
  }, [mobileOpen]);

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  // Focus trap inside mobile menu
  useEffect(() => {
    if (!mobileOpen || !mobileMenuRef.current) return;
    const menu = mobileMenuRef.current;
    const focusable = menu.querySelectorAll<HTMLElement>("a, button");
    if (focusable.length > 0) focusable[0].focus();

    const trapFocus = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    menu.addEventListener("keydown", trapFocus);
    return () => menu.removeEventListener("keydown", trapFocus);
  }, [mobileOpen]);

  return (
    <>
      {/* Skip-to-content link */}
      <a href="#main-content" className="skip-to-content">
        Zum Inhalt springen
      </a>

      <nav
        aria-label="Hauptnavigation"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#0A0A0F]/80 backdrop-blur-xl border-b border-white/5"
            : "bg-transparent"
        }`}
      >
        <div className="w-full px-4 sm:px-8 lg:px-16 2xl:px-24 mx-auto flex items-center justify-between h-20 md:h-24">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group focus-visible:ring-2 focus-visible:ring-electric-amber rounded-lg">
            <div className="relative flex items-center justify-center w-10 h-10 transition-transform group-hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-tr from-electric-amber to-soft-orange rounded-xl blur-[8px] opacity-60 group-hover:opacity-100 transition-opacity" />
              <div className="relative w-full h-full bg-[#0A0A0F] border border-electric-amber/40 rounded-xl flex items-center justify-center shadow-[inset_0_0_10px_rgba(245,158,11,0.2)]">
                <Zap className="w-5 h-5 text-electric-amber" style={{ filter: "drop-shadow(0 0 8px hsl(var(--vivid-amber) / 0.8))" }} />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-br from-white to-white/70 uppercase">
                Proplesch
              </span>
              <span className="text-[0.6rem] font-bold tracking-[0.2em] text-electric-amber uppercase">
                Elektrotechnik
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-sm text-muted-foreground hover:text-foreground transition-colors group focus-visible:ring-2 focus-visible:ring-electric-amber rounded px-1 py-0.5"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-full h-[2px] scale-x-0 group-hover:scale-x-100 transition-transform origin-left gradient-electric" />
              </a>
            ))}
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <ShimmerButton href="/#kontakt" className="hidden sm:inline-flex text-xs px-4 py-2">
              <Phone className="w-3.5 h-3.5" />
              24/7 Notdienst
            </ShimmerButton>
            <button
              ref={toggleBtnRef}
              className="md:hidden text-foreground p-2 rounded-lg focus-visible:ring-2 focus-visible:ring-electric-amber"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Menü schließen" : "Menü öffnen"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          ref={mobileMenuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation"
          className="fixed inset-0 z-40 bg-[#0A0A0F]/95 backdrop-blur-2xl flex flex-col items-center justify-center gap-8 md:hidden"
        >
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              className="text-2xl font-semibold text-foreground hover:text-electric-blue transition-colors focus-visible:ring-2 focus-visible:ring-electric-amber rounded px-2 py-1"
              onClick={() => setMobileOpen(false)}
              style={{ animationDelay: `${i * 80}ms` }}
            >
              {link.label}
            </a>
          ))}
          <ShimmerButton href="/#kontakt" className="mt-4" onClick={() => setMobileOpen(false)}>
            <Phone className="w-4 h-4" />
            24/7 Notdienst kontaktieren
          </ShimmerButton>
        </div>
      )}
    </>
  );
}
