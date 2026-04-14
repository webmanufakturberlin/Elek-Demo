import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Zap } from "lucide-react";
import { Particles } from "@/components/effects/Particles";
import { Meteors } from "@/components/effects/Meteors";
import { ShimmerButton } from "@/components/effects/ShimmerButton";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const subjects = [
  "Allgemeine Anfrage",
  "Beleuchtung",
  "Steckdosen & Schalter",
  "Leitungen & Verkabelung",
  "Elektrosanierung",
  "Notdienst",
  "Sonstiges",
];

export function Contact() {
  const { ref, isVisible } = useScrollAnimation();
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Connect to form endpoint
    console.log("Form submitted:", form);
  };

  const inputClass =
    "w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-electric-blue transition-all focus:shadow-[0_0_15px_rgba(59,130,246,0.3)]";

  return (
    <section id="kontakt" className="relative py-24 sm:py-32 overflow-hidden" style={{ backgroundColor: "#0F1629" }}>
      <Particles density={25} speed={0.15} colors={["#F59E0B", "#3B82F6"]} />
      <Meteors count={3} />
      <div className="ambient-blob" style={{ width: 500, height: 500, top: "20%", left: "30%", background: "hsl(var(--vivid-amber) / 0.06)" }} aria-hidden="true" />
      <div className="ambient-blob" style={{ width: 400, height: 400, bottom: "20%", right: "20%", background: "hsl(var(--electric-blue) / 0.06)" }} aria-hidden="true" />

      <div className="w-full px-4 sm:px-8 xl:px-16 2xl:px-24 mx-auto relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.3em] text-electric-amber uppercase mb-3">Bereit für bestes Licht?</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl 2xl:text-7xl font-black text-foreground mb-4">
            Lassen Sie uns gemeinsam Ihr Projekt{" "}
            <span className="text-electric-amber text-glow-amber">zum Leuchten</span> bringen
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl 2xl:text-3xl text-muted-foreground max-w-4xl mx-auto">
            Schreiben Sie uns oder rufen Sie an — wir melden uns schnellstmöglich bei Ihnen.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left — Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="relative glass-strong rounded-2xl p-8 h-full">
              <h3 className="text-xl font-bold text-foreground mb-6">Mario Proplesch Elektrotechnik GmbH</h3>
              <div className="w-full h-px bg-gradient-to-r from-electric-amber/50 to-transparent mb-6" />

              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-electric-amber shrink-0 mt-0.5" style={{ filter: "drop-shadow(0 0 6px hsl(var(--vivid-amber) / 0.5))" }} />
                  <span className="text-foreground text-sm">Residenzstraße 132A, 13409 Berlin</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-electric-amber shrink-0" style={{ filter: "drop-shadow(0 0 6px hsl(var(--vivid-amber) / 0.5))" }} />
                  <a href="tel:03049222267" className="text-foreground text-sm hover:text-electric-amber transition-colors">
                    030 4922267
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-electric-amber shrink-0" style={{ filter: "drop-shadow(0 0 6px hsl(var(--vivid-amber) / 0.5))" }} />
                  <span className="text-foreground text-sm">Rund um die Uhr geöffnet — 24/7</span>
                </div>
              </div>

              <div className="mt-8">
                <p className="text-sm text-muted-foreground mb-3">Oder rufen Sie direkt an:</p>
                <ShimmerButton href="tel:03049222267" className="w-full text-center justify-center">
                  <Phone className="w-4 h-4" />
                  030 4922267 anrufen
                </ShimmerButton>
              </div>
            </div>
          </motion.div>

          {/* Right — Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 space-y-5">
              <input
                type="text"
                placeholder="Ihr Name"
                required
                className={inputClass}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <input
                type="email"
                placeholder="Ihre E-Mail-Adresse"
                required
                className={inputClass}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              <input
                type="tel"
                placeholder="Ihre Telefonnummer"
                className={inputClass}
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
              <select
                className={inputClass}
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
              >
                <option value="" disabled>Betreff wählen</option>
                {subjects.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <textarea
                placeholder="Beschreiben Sie Ihr Anliegen..."
                rows={4}
                className={inputClass}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
              <ShimmerButton className="w-full justify-center text-center py-4">
                <Zap className="w-4 h-4" />
                Nachricht senden
              </ShimmerButton>
              <p className="text-xs text-muted-foreground text-center">
                Wir antworten in der Regel innerhalb von 2 Stunden.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
