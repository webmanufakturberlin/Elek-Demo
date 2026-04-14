import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { SparklesText } from "@/components/effects/SparklesText";
import { ShimmerButton } from "@/components/effects/ShimmerButton";
import DataGridHero from "@/components/ui/data-grid-hero";

export function Hero() {
  return (
    <DataGridHero
      rows={28}
      cols={40}
      spacing={3}
      duration={4}
      color="hsl(38, 92%, 50%)"
      animationType="pulse"
      pulseEffect={true}
      mouseGlow={true}
      opacityMin={0.04}
      opacityMax={0.45}
      background="#0A0A0F"
    >
      {/* Content */}
      <div className="relative z-10 w-full px-4 sm:px-8 xl:px-16 2xl:px-24 mx-auto text-center">
        {/* Kicker */}
        <motion.p
          initial={{ opacity: 0, filter: "blur(10px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.6 }}
          className="text-xs sm:text-sm tracking-[0.3em] text-muted-foreground mb-6 uppercase"
        >
          Mario Proplesch Elektrotechnik GmbH
        </motion.p>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[7rem] 2xl:text-[9rem] font-black leading-[1.1] mb-6"
        >
          Wir bringen{" "}
          <SparklesText className="text-glow-amber text-electric-amber">
            Licht
          </SparklesText>{" "}
          in Ihr Zuhause
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-lg sm:text-xl md:text-2xl 2xl:text-3xl text-muted-foreground max-w-4xl mx-auto mb-10 leading-relaxed"
        >
          Seit Jahren der Elektriker des Vertrauens in Berlin-Reinickendorf. Von der einzelnen Steckdose bis zur kompletten Elektrosanierung — kompetent, freundlich und rund um die Uhr für Sie da.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-14"
        >
          <ShimmerButton href="#kontakt" className="text-base px-8 py-4">
            Jetzt kostenlos anfragen →
          </ShimmerButton>
          <a
            href="#leistungen"
            className="inline-flex items-center justify-center px-8 py-4 rounded-lg text-sm font-semibold border border-white/20 text-foreground hover:bg-white/5 transition-all"
            style={{
              borderImage: "linear-gradient(90deg, hsl(var(--electric-blue)), hsl(var(--electric-cyan))) 1",
            }}
          >
            Unsere Leistungen entdecken
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-2 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground"
        style={{ zIndex: 10 }}
      >
        <span className="text-xs tracking-wider">Mehr entdecken</span>
        <ChevronDown className="w-5 h-5" style={{ animation: "bounce-gentle 2s ease-in-out infinite" }} />
      </motion.div>
    </DataGridHero>
  );
}
