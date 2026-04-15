import { Phone, Zap } from "lucide-react";

export function EmergencyBanner() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 sm:hidden">
      <a
        href="tel:03049222267"
        className="flex items-center justify-center gap-2 w-full py-3 bg-gradient-to-r from-electric-amber to-electric-orange text-white font-semibold text-sm"
      >
        <Zap className="w-4 h-4" />
        24/7 Notdienst: 030 4922267
        <Phone className="w-4 h-4" />
      </a>
    </div>
  );
}
