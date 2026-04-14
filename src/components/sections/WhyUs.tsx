import { motion } from "framer-motion";
import { Check, Zap, Lightbulb, Shield, Wrench, Phone, Truck, CheckCircle, Plug, Home } from "lucide-react";
import { RetroGrid } from "@/components/effects/RetroGrid";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ReviewSummaryCard } from "@/components/ReviewSummaryCard";

const features = [
  {
    kicker: "ERFAHRUNG",
    kickerColor: "text-electric-amber",
    headline: "Meisterhafte Qualität seit Jahren",
    text: "Mit langjähriger Erfahrung und Fachwissen lösen wir jedes elektrische Problem. Unsere Arbeit steht für Präzision, Sicherheit und Langlebigkeit.",
    highlights: ["Geprüfte Fachkompetenz", "Arbeit nach VDE-Normen", "Saubere Ausführung"],
    visual: "orbit",
  },
  {
    kicker: "ZUVERLÄSSIGKEIT",
    kickerColor: "text-electric-cyan",
    headline: "24/7 — Wenn Sie uns brauchen",
    text: "Elektronotfälle kennen keine Geschäftszeiten. Deshalb sind wir rund um die Uhr erreichbar — auch an Wochenenden und Feiertagen.",
    highlights: ["Schnelle Reaktionszeit", "Transparente Preise", "Keine versteckten Kosten"],
    visual: "beam",
  },
  {
    kicker: "VERTRAUEN",
    kickerColor: "text-electric-purple",
    headline: "4.9 Sterne — Ihre Zufriedenheit zählt",
    text: "Unsere Kunden schätzen nicht nur unsere Arbeit, sondern auch unsere Freundlichkeit und Zuverlässigkeit. Das spiegelt sich in unseren Bewertungen wider.",
    highlights: ["4.9/5 auf Google", "100% Weiterempfehlung", "Persönlicher Service"],
    visual: "review",
  },
];

function OrbitVisual() {
  const orbitIcons = [
    { Icon: Lightbulb, delay: 0 },
    { Icon: Shield, delay: 2 },
    { Icon: Wrench, delay: 4 },
    { Icon: Plug, delay: 6 },
    { Icon: Home, delay: 8 },
    { Icon: CheckCircle, delay: 10 },
  ];

  return (
    <div className="relative w-64 h-64 mx-auto">
      {/* Center lightning bolt */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-16 h-16 rounded-full gradient-energy flex items-center justify-center glow-amber">
          <Zap className="w-8 h-8 text-foreground" />
        </div>
      </div>
      {/* Orbiting icons — no ring border */}
      {orbitIcons.map(({ Icon, delay }, i) => (
        <div
          key={i}
          className="absolute inset-0 flex items-center justify-center"
          style={{
            animation: `orbit 12s linear -${delay}s infinite`,
            ["--orbit-radius" as string]: "100px",
          }}
        >
          <div className="w-10 h-10 rounded-full glass flex items-center justify-center">
            <Icon className="w-5 h-5 text-electric-blue" />
          </div>
        </div>
      ))}
    </div>
  );
}

function BeamVisual() {
  const steps = [
    { Icon: Phone, label: "Anruf" },
    { Icon: Truck, label: "Einsatz" },
    { Icon: CheckCircle, label: "Gelöst" },
  ];

  return (
    <div className="flex items-center justify-center gap-4">
      {steps.map(({ Icon, label }, i) => (
        <div key={i} className="flex items-center gap-4">
          <div className="flex flex-col items-center gap-2">
            <div className="w-14 h-14 rounded-full glass flex items-center justify-center glow-blue">
              <Icon className="w-6 h-6 text-electric-blue" />
            </div>
            <span className="text-xs text-muted-foreground">{label}</span>
          </div>
          {i < steps.length - 1 && (
            <div className="w-12 h-0.5 gradient-electric rounded-full" style={{ animation: "pulse-glow 2s ease-in-out infinite" }} />
          )}
        </div>
      ))}
    </div>
  );
}

function ReviewVisual() {
  return (
    <div className="flex items-center justify-center">
      <ReviewSummaryCard
        rating={4.9}
        reviewCount={127}
        summaryText="Ausgezeichnet — 4.9/5 von unseren Kunden"
        className="border-electric-amber/30 bg-white/5 backdrop-blur-xl"
      />
    </div>
  );
}

const visuals: Record<string, () => JSX.Element> = {
  orbit: OrbitVisual,
  beam: BeamVisual,
  review: ReviewVisual,
};

export function WhyUs() {
  return (
    <section id="warum-wir" className="relative py-24 sm:py-32 overflow-hidden" style={{ backgroundColor: "#0F1629" }}>
      <RetroGrid opacity={0.04} />
      <div className="ambient-blob" style={{ width: 500, height: 500, top: "30%", left: "40%", background: "hsl(var(--electric-blue) / 0.08)" }} aria-hidden="true" />

      <div className="w-full px-4 sm:px-8 xl:px-16 2xl:px-24 mx-auto relative z-10">
        <div className="text-center mb-20">
          <p className="text-xs tracking-[0.3em] text-electric-blue uppercase mb-3">Ihre Vorteile</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl 2xl:text-7xl font-black text-foreground">Warum Proplesch?</h2>
        </div>

        <div className="space-y-24">
          {features.map((f, i) => {
            const Visual = visuals[f.visual];
            const reverse = i % 2 === 1;
            return <FeatureBlock key={f.kicker} feature={f} Visual={Visual} reverse={reverse} index={i} />;
          })}
        </div>
      </div>
    </section>
  );
}

function FeatureBlock({
  feature: f,
  Visual,
  reverse,
  index,
}: {
  feature: (typeof features)[0];
  Visual: () => JSX.Element;
  reverse: boolean;
  index: number;
}) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <div ref={ref} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${reverse ? "lg:direction-rtl" : ""}`}>
      <motion.div
        initial={{ opacity: 0, x: reverse ? 40 : -40 }}
        animate={isVisible ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6 }}
        className={reverse ? "lg:order-2" : ""}
      >
        <p className={`text-xs tracking-[0.3em] uppercase mb-2 ${f.kickerColor}`}>{f.kicker}</p>
        <h3 className="text-3xl md:text-4xl 2xl:text-5xl font-bold text-foreground mb-4">{f.headline}</h3>
        <p className="text-lg md:text-xl 2xl:text-2xl text-muted-foreground mb-6 leading-relaxed">{f.text}</p>
        <ul className="space-y-2">
          {f.highlights.map((h) => (
            <li key={h} className="flex items-center gap-2 text-base md:text-lg text-foreground">
              <Check className="w-5 h-5 text-electric-amber shrink-0" />
              {h}
            </li>
          ))}
        </ul>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: reverse ? -40 : 40 }}
        animate={isVisible ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
        className={reverse ? "lg:order-1" : ""}
      >
        <Visual />
      </motion.div>
    </div>
  );
}
