import { Link } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

{/* FILL WITH REAL LEGAL DATA BEFORE LAUNCH */}
const Impressum = () => (
  <div className="min-h-screen" style={{ backgroundColor: "#0A0A0F" }}>
    <Navbar />
    <main id="main-content" className="max-w-3xl mx-auto px-4 pt-32 pb-24 text-foreground">
      <h1 className="text-3xl font-black mb-8">Impressum</h1>

      <div className="space-y-6 text-muted-foreground leading-relaxed">
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-2">Angaben gemäß § 5 TMG</h2>
          <p>Mario Proplesch Elektrotechnik GmbH</p>
          <p>Residenzstraße 132A</p>
          <p>13409 Berlin</p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-foreground mb-2">Kontakt</h2>
          <p>Telefon: 030 4922267</p>
          <p>E-Mail: info@proplesch-elektro.de</p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-foreground mb-2">Handelsregister</h2>
          <p>Registergericht: Amtsgericht Charlottenburg</p>
          <p>Registernummer: [HRB XXXXXX]</p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-foreground mb-2">Umsatzsteuer-ID</h2>
          <p>USt-IdNr.: [DE XXXXXXXXX]</p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-foreground mb-2">Geschäftsführer</h2>
          <p>Mario Proplesch</p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-foreground mb-2">Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
          <p>Mario Proplesch</p>
          <p>Residenzstraße 132A, 13409 Berlin</p>
        </div>
      </div>

      <div className="mt-12">
        <Link to="/" className="text-electric-amber hover:underline text-sm">← Zurück zur Startseite</Link>
      </div>
    </main>
    <Footer />
  </div>
);

export default Impressum;
