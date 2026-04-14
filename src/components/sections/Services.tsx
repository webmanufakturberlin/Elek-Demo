import { motion } from "framer-motion";
import { Lightbulb, Plug, Cable, ShieldCheck, Home, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { MagicCard } from "@/components/effects/MagicCard";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const services = [
  {
    id: "beleuchtungstechnik",
    icon: Lightbulb,
    color: "text-electric-amber",
    glowColor: "hsl(var(--vivid-amber))",
    title: "Beleuchtungstechnik",
    description: "Professionelle Planung und Installation von Innen- und Außenbeleuchtung. Wir setzen Ihr Zuhause oder Geschäft ins perfekte Licht — energieeffizient und atmosphärisch.",
    tag: "Innen & Außen",
  },
  {
    id: "steckdosen-schalter",
    icon: Plug,
    color: "text-electric-blue",
    glowColor: "hsl(var(--electric-blue))",
    title: "Steckdosen & Schalter",
    description: "Einbau, Versetzung und Reparatur von Steckdosen und Schaltern. Ob Neubau oder Nachrüstung — wir sorgen für sichere und komfortable Elektroinstallationen.",
    tag: "Installation & Reparatur",
  },
  {
    id: "leitungen-verkabelung",
    icon: Cable,
    color: "text-electric-cyan",
    glowColor: "hsl(var(--electric-cyan))",
    title: "Leitungen & Verkabelung",
    description: "Fachgerechte Verlegung, Reparatur und Neuverkabelung elektrischer Leitungen. Sauber, sicher und nach allen gültigen Normen und Vorschriften.",
    tag: "Neu & Bestand",
  },
  {
    id: "sicherungen-schutz",
    icon: ShieldCheck,
    color: "text-electric-cyan",
    glowColor: "hsl(var(--electric-cyan))",
    title: "Sicherungen & Schutz",
    description: "Austausch von Sicherungen, Installation von FI-Schutzschaltern und umfassende elektrische Sicherheitsüberprüfungen für Ihr Gebäude.",
    tag: "Prüfung & Austausch",
  },
  {
    id: "elektrosanierung",
    icon: Home,
    color: "text-electric-purple",
    glowColor: "hsl(var(--neon-purple))",
    title: "Elektrosanierung",
    description: "Komplette elektrische Sanierung für Altbauten und Bestandsimmobilien. Wir bringen Ihre Elektrik auf den neuesten Stand — sicher und zukunftsfähig.",
    tag: "Komplettsanierung",
  },
  {
    id: "notdienst",
    icon: Zap,
    color: "text-electric-amber",
    glowColor: "hsl(var(--vivid-amber))",
    title: "24/7 Notdienst",
    description: "Stromausfall? Kurzschluss? Elektrischer Notfall? Wir sind rund um die Uhr für Sie da — schnell, zuverlässig und kompetent. Rufen Sie uns jederzeit an.",
    tag: "Rund um die Uhr",
    highlight: true,
  },
];

export function Services() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="leistungen" className="relative py-24 sm:py-32" style={{ backgroundColor: "#0A0A0F" }}>
      {/* Ambient blobs */}
      <div className="ambient-blob" style={{ width: 400, height: 400, top: "10%", left: "-5%", background: "hsl(var(--electric-cyan) / 0.06)" }} aria-hidden="true" />
      <div className="ambient-blob" style={{ width: 350, height: 350, bottom: "10%", right: "-5%", background: "hsl(var(--vivid-amber) / 0.06)" }} aria-hidden="true" />

      <div className="w-full px-4 sm:px-8 xl:px-16 2xl:px-24 mx-auto" ref={ref}>
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.3em] text-electric-amber uppercase mb-3">Was wir tun</p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-6xl 2xl:text-7xl font-black text-foreground mb-4"
          >
            Elektrotechnik aus einer Hand
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl md:text-2xl 2xl:text-3xl text-muted-foreground max-w-4xl mx-auto"
          >
            Von der Planung bis zur Umsetzung — wir sind Ihr kompetenter Partner für alle elektrischen Arbeiten in Berlin.
          </motion.p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * i }}
            >
              <Link to={`/leistungen/${s.id}`} className="block h-full cursor-pointer hover:scale-[1.02] transition-transform">
                <MagicCard className={`p-6 h-full ${s.highlight ? "ring-1 ring-electric-amber/30" : ""}`}>
                  <div className="flex flex-col h-full">
                    <s.icon
                      className={`w-8 h-8 mb-4 ${s.color}`}
                      style={{ filter: `drop-shadow(0 0 10px ${s.glowColor})` }}
                    />
                    <h3 className="text-lg font-bold text-foreground mb-2">{s.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed flex-1">{s.description}</p>
                    <span className="inline-block mt-4 text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10 text-muted-foreground w-fit">
                      {s.tag}
                    </span>
                  </div>
                </MagicCard>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
