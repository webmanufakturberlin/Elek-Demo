import { motion } from "framer-motion";
import { MapPin, Phone } from "lucide-react";
import { ShimmerButton } from "@/components/effects/ShimmerButton";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export function ServiceArea() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="relative py-24 sm:py-32" style={{ backgroundColor: "#0A0A0F" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left — Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs tracking-[0.3em] text-electric-cyan uppercase mb-3">Standort</p>
            <h2 className="text-3xl md:text-4xl font-black text-foreground mb-4">
              Ihr Elektriker in Berlin-Reinickendorf
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Unser Firmensitz befindet sich in der Residenzstraße 132A in Berlin-Reinickendorf. Von hier aus sind wir für ganz Berlin und Umgebung im Einsatz — schnell und zuverlässig.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-electric-amber" style={{ filter: "drop-shadow(0 0 6px hsl(var(--vivid-amber) / 0.5))" }} />
                <span className="text-foreground">Residenzstraße 132A, 13409 Berlin</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-electric-amber" style={{ filter: "drop-shadow(0 0 6px hsl(var(--vivid-amber) / 0.5))" }} />
                <a href="tel:03049222267" className="text-foreground hover:text-electric-amber transition-colors">
                  030 4922267
                </a>
              </div>
            </div>

            <ShimmerButton
              href="https://maps.google.com/?q=Residenzstraße+132A,+13409+Berlin"
              variant="blue"
            >
              Route planen →
            </ShimmerButton>
          </motion.div>

          {/* Right — Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative rounded-2xl overflow-hidden border border-white/10">
              <iframe
                title="Standort Mario Proplesch Elektrotechnik"
                src="https://maps.google.com/maps?q=Residenzstraße%20132A,%2013409%20Berlin&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="400"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(0.9) contrast(1.1)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
