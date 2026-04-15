import { Zap, MapPin, Phone, Mail } from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  { name: "Beleuchtungstechnik", to: "/leistungen/beleuchtungstechnik" },
  { name: "Steckdosen & Schalter", to: "/leistungen/steckdosen-schalter" },
  { name: "Leitungen & Verkabelung", to: "/leistungen/leitungen-verkabelung" },
  { name: "Sicherungen & Schutz", to: "/leistungen/sicherungen-schutz" },
  { name: "Elektrosanierung", to: "/leistungen/elektrosanierung" },
  { name: "24/7 Notdienst", to: "/leistungen/notdienst" },
];

const legal = [
  { label: "Impressum", to: "/impressum" },
  { label: "Datenschutzerklärung", to: "/datenschutz" },
];

export function Footer() {
  return (
    <footer className="relative" style={{ backgroundColor: "#050508" }}>
      {/* Top gradient border */}
      <div className="h-px w-full gradient-electric" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-5 h-5 text-electric-amber" style={{ filter: "drop-shadow(0 0 8px hsl(var(--vivid-amber) / 0.6))" }} />
              <span className="font-extrabold tracking-widest text-foreground">PROPLESCH</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Ihr Elektriker in Berlin — seit Jahren.
            </p>
            <p className="text-xs text-muted-foreground mt-2">Meisterbetrieb für Elektrotechnik</p>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-foreground mb-4 text-sm tracking-wide">LEISTUNGEN</h3>
            <ul className="space-y-2">
              {services.map((s) => (
                <li key={s.name}>
                  <Link to={s.to} className="text-sm text-muted-foreground hover:text-electric-amber transition-colors">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold text-foreground mb-4 text-sm tracking-wide">RECHTLICHES</h3>
            <ul className="space-y-2">
              {legal.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-muted-foreground hover:text-electric-amber transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-foreground mb-4 text-sm tracking-wide">KONTAKT</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 mt-0.5 text-electric-amber shrink-0" />
                Residenzstraße 132A, 13409 Berlin
              </li>
              <li>
                <a href="tel:03049222267" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-electric-amber transition-colors">
                  <Phone className="w-4 h-4 text-electric-amber shrink-0" />
                  030 4922267
                </a>
              </li>
              <li>
                <a href="mailto:info@proplesch-elektro.de" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-electric-amber transition-colors">
                  <Mail className="w-4 h-4 text-electric-amber shrink-0" />
                  info@proplesch-elektro.de
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-xs text-muted-foreground">
            © 2026 Mario Proplesch Elektrotechnik GmbH. Alle Rechte vorbehalten.
          </p>
          <p className="text-xs text-muted-foreground">
            Designed with ⚡ in Berlin
          </p>
        </div>
      </div>
    </footer>
  );
}
