import { motion } from "framer-motion";
import { Phone, MessageCircle, CheckCircle } from "lucide-react";
import { Particles } from "@/components/effects/Particles";
import { NumberTicker } from "@/components/effects/NumberTicker";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const steps = [
  {
    icon: Phone,
    color: "text-electric-amber",
    bg: "bg-electric-amber/10",
    glowClass: "glow-amber",
    num: 1,
    title: "Anrufen",
    desc: "Rufen Sie uns an oder schreiben Sie uns — wir sind 24/7 erreichbar.",
  },
  {
    icon: MessageCircle,
    color: "text-electric-blue",
    bg: "bg-electric-blue/10",
    glowClass: "glow-blue",
    num: 2,
    title: "Beraten",
    desc: "Wir besprechen Ihr Anliegen, kommen vorbei und erstellen ein transparentes Angebot.",
  },
  {
    icon: CheckCircle,
    color: "text-electric-cyan",
    bg: "bg-electric-cyan/10",
    glowClass: "glow-cyan",
    num: 3,
    title: "Erledigt",
    desc: "Wir führen die Arbeit fachgerecht aus — sauber, pünktlich und zu fairen Preisen.",
  },
];

export function Process() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="relative py-24 sm:py-32 overflow-hidden" style={{ backgroundColor: "#0A0A0F" }}>
      <Particles density={20} speed={0.15} colors={["#3B82F6"]} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.3em] text-electric-blue uppercase mb-3">So funktioniert&apos;s</p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl lg:text-5xl font-black text-foreground"
          >
            In 3 Schritten zum perfekten Ergebnis
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connection lines (desktop) */}
          <div className="hidden md:block absolute top-16 left-[20%] right-[20%] h-0.5 z-0">
            <div className="w-full h-full gradient-electric rounded-full" style={{ animation: "pulse-glow 3s ease-in-out infinite" }} />
          </div>

          {steps.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.15 * i, type: "spring" }}
              className="relative z-10 text-center"
            >
              <div className={`w-20 h-20 rounded-full ${s.bg} ${s.glowClass} flex items-center justify-center mx-auto mb-4`}>
                <s.icon className={`w-8 h-8 ${s.color}`} />
              </div>
              <div className="text-3xl font-black text-foreground mb-2">
                <NumberTicker value={s.num} />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
