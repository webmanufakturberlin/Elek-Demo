import { Link } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Zap, Phone } from "lucide-react";

const NotFound = () => (
  <div className="min-h-screen flex flex-col" style={{ backgroundColor: "#0A0A0F" }}>
    <Navbar />
    <main id="main-content" className="flex-1 flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-white/5 border border-white/10 mb-8">
          <Zap className="w-10 h-10 text-electric-amber" style={{ filter: "drop-shadow(0 0 12px hsl(38 92% 50% / 0.6))" }} />
        </div>
        <h1 className="text-7xl font-black text-foreground mb-4">404</h1>
        <p className="text-xl text-muted-foreground mb-8">
          Diese Seite wurde leider nicht gefunden.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm bg-gradient-to-r from-electric-amber to-electric-orange text-white hover:scale-[1.02] transition-transform focus-visible:ring-2 focus-visible:ring-electric-amber"
          >
            Zur Startseite
          </Link>
          <a
            href="tel:03049222267"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm border border-white/10 text-foreground hover:bg-white/5 transition-colors focus-visible:ring-2 focus-visible:ring-electric-amber"
          >
            <Phone className="w-4 h-4" />
            030 4922267 anrufen
          </a>
        </div>
      </div>
    </main>
    <Footer />
  </div>
);

export default NotFound;
