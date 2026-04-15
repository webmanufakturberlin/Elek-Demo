import { Link } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

{/* FILL WITH REAL PRIVACY POLICY BEFORE LAUNCH */}
const Datenschutz = () => (
  <div className="min-h-screen" style={{ backgroundColor: "#0A0A0F" }}>
    <Navbar />
    <main id="main-content" className="max-w-3xl mx-auto px-4 pt-32 pb-24 text-foreground">
      <h1 className="text-3xl font-black mb-8">Datenschutzerklärung</h1>

      <div className="space-y-8 text-muted-foreground leading-relaxed">
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-2">1. Verantwortlicher</h2>
          <p>Mario Proplesch Elektrotechnik GmbH</p>
          <p>Residenzstraße 132A, 13409 Berlin</p>
          <p>Telefon: 030 4922267</p>
          <p>E-Mail: info@proplesch-elektro.de</p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-foreground mb-2">2. Erhebung und Speicherung personenbezogener Daten</h2>
          <p>Beim Besuch unserer Website werden automatisch Informationen allgemeiner Natur erfasst (Server-Logfiles). Diese umfassen den Browsertyp, das verwendete Betriebssystem, den Referrer URL, den Hostnamen des zugreifenden Rechners, die Uhrzeit der Serveranfrage und die IP-Adresse.</p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-foreground mb-2">3. Kontaktformular</h2>
          <p>Wenn Sie uns über das Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem Formular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage bei uns gespeichert.</p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-foreground mb-2">4. Google Maps</h2>
          <p>Diese Website nutzt Google Maps zur Darstellung unseres Standorts. Bei der Nutzung von Google Maps können Daten über die Nutzung der Maps-Funktionen an Google übermittelt werden. Weitere Informationen finden Sie in der Datenschutzerklärung von Google.</p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-foreground mb-2">5. Cookies</h2>
          <p>Unsere Website verwendet Cookies. Details zu den eingesetzten Cookies und wie Sie diese verwalten können, finden Sie in unseren Cookie-Einstellungen.</p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-foreground mb-2">6. Ihre Rechte</h2>
          <p>Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit sowie das Recht auf Widerspruch. Bitte wenden Sie sich hierzu an die oben genannten Kontaktdaten.</p>
        </div>
      </div>

      <div className="mt-12">
        <Link to="/" className="text-electric-amber hover:underline text-sm">← Zurück zur Startseite</Link>
      </div>
    </main>
    <Footer />
  </div>
);

export default Datenschutz;
