import { Star, Clock, MapPin, Shield, Wrench } from "lucide-react";
import { Marquee } from "@/components/effects/Marquee";

const badges = [
  { icon: Star, label: "4.9 Sterne auf Google", color: "text-electric-amber" },
  { icon: Clock, label: "24/7 Erreichbar", color: "text-electric-blue" },
  { icon: MapPin, label: "Berlin-Reinickendorf", color: "text-electric-cyan" },
  { icon: Shield, label: "Meisterbetrieb", color: "text-electric-purple" },
  { icon: Wrench, label: "Alle Elektroarbeiten", color: "text-electric-blue" },
];

export function TrustBar() {
  return (
    <section className="relative py-8 border-t border-white/5" style={{ backgroundColor: "#0F1629" }}>
      <Marquee duration={25}>
        {badges.map((b, i) => (
          <div
            key={i}
            className="flex items-center gap-3 px-6 py-3 rounded-xl glass whitespace-nowrap"
          >
            <b.icon className={`w-4 h-4 ${b.color} shrink-0`} />
            <span className="text-sm text-foreground">{b.label}</span>
          </div>
        ))}
      </Marquee>
    </section>
  );
}
