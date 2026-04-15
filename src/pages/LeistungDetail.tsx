import { useParams, Link, Navigate } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

const serviceDetails: Record<string, { title: string; subtitle: string; description: string[]; benefits: string[] }> = {
  "beleuchtungstechnik": {
    title: "Beleuchtungstechnik",
    subtitle: "Rücken Sie Ihr Zuhause ins perfekte Licht",
    description: [
      "Eine gut durchdachte Beleuchtungsanlage ist das A und O für Atmosphäre und Produktivität. Wir konzipieren und installieren moderne Beleuchtungstechnik für private und gewerbliche Räume.",
      "Von energieeffizienten LED-Systemen bis hin zu stimmungsvoller Außenbeleuchtung – wir bringen Licht exakt dorthin, wo Sie es brauchen."
    ],
    benefits: ["Individuelle Lichtplanung", "Energieeffiziente LED-Umrüstung", "Smart-Home Integration", "Gewerbliche und private Beleuchtung"]
  },
  "steckdosen-schalter": {
    title: "Steckdosen & Schalter",
    subtitle: "Installation & Modernisierung",
    description: [
      "Wir kümmern uns um den professionellen Einbau, die Versetzung und die Reparatur von Steckdosen und Schaltern. Mit der richtigen Planung vermeiden Sie Kabelsalat und gefährliche Überlastungen.",
      "Egal ob Sie Schalter im Neubau installieren oder in einem Altbau erweitern wollen – wir beraten Sie zu Design und Sicherheit."
    ],
    benefits: ["Sichere Installation nach VDE", "Moderne Designs und Smart-Schalter", "Fehleranalyse bei defekten Dosen", "Erweiterung bestehender Anlagen"]
  },
  "leitungen-verkabelung": {
    title: "Leitungen & Verkabelung",
    subtitle: "Das Rückgrat Ihrer Elektrik",
    description: [
      "Die Verkabelung ist das Herzstück jeder Elektroinstallation. Wir prüfen bestehende Leitungen auf Beschädigung und Überlastungsrisiken und verlegen fachmännisch Neue.",
      "Auch bei Sanierungen oder Umbauten sind wir Ihr Ansprechpartner für das unsichtbare aber wichtigste Netzwerk in Ihren Wänden."
    ],
    benefits: ["Störungsfreie Stromversorgung", "Sichere Kabelverlegung unter und auf Putz", "Behebung von Kabelbrüchen", "Vorbereitung für Starkstrom (z.B. E-Auto)"]
  },
  "sicherungen-schutz": {
    title: "Sicherungen & Schutz",
    subtitle: "Sicherheit auf höchstem Niveau",
    description: [
      "Der Schutz Ihrer Familie und Ihrer elektronischen Geräte hat oberste Priorität. Veraltete Sicherungskästen stellen ein enormes Risiko dar.",
      "Wir modernisieren Ihren Zählerschrank, installieren hochempfindliche FI-Schutzschalter (RCD) und integrieren wirksamen Überspannungsschutz gegen Blitzeinschläge."
    ],
    benefits: ["Einbau moderner Leitungsschutzschalter", "FI-Schutzschalter (RCD) Nachrüstung", "Überspannungsschutz", "E-Check Prüfung"]
  },
  "elektrosanierung": {
    title: "Elektrosanierung",
    subtitle: "Modernisierung für Altbauten",
    description: [
      "Altbauten haben oft nicht die nötige Kapazität für moderne Haushaltsgeräte. Wir sanieren Ihre Elektrik von Grund auf, um sie zukunftssicher und feuerfest zu machen.",
      "Unser Team übernimmt die gesamte Neuplanung der Leitungswege, die Verteilung und Inbetriebnahme – ganz nach heutigen VDE-Richtlinien."
    ],
    benefits: ["Komplette Neuverkabelung", "Kapazitätserweiterung für moderne Geräte", "Steigerung des Immobilienwerts", "Reduzierung der Brandgefahr"]
  },
  "notdienst": {
    title: "24/7 Notdienst",
    subtitle: "Schnelle Hilfe, wenn es drauf ankommt",
    description: [
      "Ein plötzlicher Stromausfall oder ein Kurzschluss hält sich nicht an Geschäftszeiten. Für solche Fälle steht Ihnen unser Notdienst in ganz Berlin rund um die Uhr zur Verfügung.",
      "Wir sind schnell vor Ort, analysieren das Problem professionell und beheben es sofort, damit Sie nicht im Dunkeln stehen."
    ],
    benefits: ["Rund um die Uhr erreichbar", "Schnelle Reaktionszeiten in Berlin", "Transparente Kosten", "Direkte Behebung von Stromausfällen"]
  }
};

export default function LeistungDetail() {
  const { id } = useParams<{ id: string }>();
  
  if (!id || !serviceDetails[id]) {
    return <Navigate to="/#leistungen" replace />;
  }

  const service = serviceDetails[id];

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "#0A0A0F" }}>
      <Navbar />
      
      <main id="main-content" className="flex-1 pt-32 pb-24 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Link to="/#leistungen" className="inline-flex items-center gap-2 text-muted-foreground hover:text-electric-amber transition-colors mb-12">
            <ArrowLeft className="w-4 h-4" />
            Zurück zur Übersicht
          </Link>

          <p className="text-sm tracking-[0.3em] text-electric-cyan uppercase mb-4">{service.subtitle}</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-foreground mb-8">
            {service.title}
          </h1>

          <div className="prose prose-invert prose-lg max-w-none mb-12">
            {service.description.map((paragraph, idx) => (
              <p key={idx} className="text-muted-foreground leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
            <h3 className="text-2xl font-bold text-foreground mb-6">Ihre Vorteile</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {service.benefits.map((benefit, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-electric-amber shrink-0" />
                  <span className="text-foreground">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
