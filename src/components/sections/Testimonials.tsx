import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Marquee } from "@/components/effects/Marquee";
import { NumberTicker } from "@/components/effects/NumberTicker";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const reviews = [
  { name: "Lisa S.", text: "Unglaublich freundlich, gewissenhaft, kompetent, zuverlässig — alles was man sich wünscht! Vielen herzlichen Dank!" },
  { name: "Marco Neuhaus", text: "Es werde Licht! Ein kompetenter und freundlicher Elektriker, der alle meine Probleme gelöst hat." },
  { name: "labida digodida", text: "Herd anschließen war super schnell, super nett und günstig im Vergleich. Der neue Elektriker des Vertrauens!" },
  // Placeholder reviews — replace before launch
  { name: "Thomas B.", text: "Schnell, sauber, professionell. Kann ich nur weiterempfehlen! Preis-Leistung top." },
  { name: "Sandra M.", text: "Hatte einen Stromausfall am Sonntagabend. Innerhalb einer Stunde war jemand da. Fantastischer Service!" },
  { name: "Andreas K.", text: "Komplette Elektrosanierung unserer Altbauwohnung. Perfekte Arbeit, sehr ordentlich und freundlich." },
];

function ReviewCard({ name, text }: { name: string; text: string }) {
  return (
    <div className="w-[340px] shrink-0 glass rounded-2xl p-6 flex flex-col gap-4">
      <div className="flex gap-0.5">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-electric-amber text-electric-amber" />
        ))}
      </div>
      <p className="text-foreground text-sm leading-relaxed italic flex-1">"{text}"</p>
      <div>
        <p className="text-sm font-semibold text-foreground">{name}</p>
        <p className="text-xs text-muted-foreground">Google Bewertung</p>
      </div>
    </div>
  );
}

export function Testimonials() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="bewertungen" className="relative py-24 sm:py-32 overflow-hidden" style={{ backgroundColor: "#0F1629" }}>
      {/* Aurora */}
      <div className="ambient-blob" style={{ width: 500, height: 500, top: "20%", right: "10%", background: "hsl(var(--electric-blue) / 0.06)" }} aria-hidden="true" />
      <div className="ambient-blob" style={{ width: 400, height: 400, bottom: "10%", left: "10%", background: "hsl(var(--neon-purple) / 0.06)" }} aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, filter: "blur(10px)" }}
          animate={isVisible ? { opacity: 1, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="text-5xl sm:text-6xl font-black text-foreground">
              <NumberTicker value={4.9} decimals={1} />
            </span>
            <span className="text-2xl text-muted-foreground font-normal">/5</span>
            <div className="flex gap-0.5 ml-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-electric-amber text-electric-amber" />
              ))}
            </div>
          </div>
          <p className="text-muted-foreground">basierend auf Google-Bewertungen</p>
        </motion.div>
      </div>

      {/* Marquee rows (Full width) */}
      <div className="space-y-4 relative z-10 w-full overflow-hidden">
        <Marquee duration={35}>
          {reviews.map((r, i) => (
            <ReviewCard key={i} {...r} />
          ))}
        </Marquee>
        <Marquee duration={40} reverse>
          {[...reviews].reverse().map((r, i) => (
            <ReviewCard key={i} {...r} />
          ))}
        </Marquee>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="https://g.page/r/proplesch-elektro/review"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-electric-amber hover:underline transition-colors"
          >
            Auch zufrieden? Bewerten Sie uns auf Google →
          </a>
        </div>
      </div>
    </section>
  );
}
