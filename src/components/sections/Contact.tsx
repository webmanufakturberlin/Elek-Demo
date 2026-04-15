import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Zap, Loader2, CheckCircle } from "lucide-react";
import { toast } from "sonner";
import { Particles } from "@/components/effects/Particles";
import { Meteors } from "@/components/effects/Meteors";
import { ShimmerButton } from "@/components/effects/ShimmerButton";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const subjects = [
  "Allgemeine Anfrage",
  "Beleuchtung",
  "Steckdosen & Schalter",
  "Leitungen & Verkabelung",
  "Elektrosanierung",
  "Notdienst",
  "Sonstiges",
];

const contactSchema = z.object({
  name: z.string().min(2, "Bitte geben Sie Ihren Namen ein."),
  email: z.string().email("Bitte geben Sie eine gültige E-Mail-Adresse ein."),
  phone: z.string().optional(),
  subject: z.string().min(1, "Bitte wählen Sie einen Betreff."),
  message: z.string().min(10, "Bitte beschreiben Sie Ihr Anliegen (mind. 10 Zeichen)."),
});

type ContactFormData = z.infer<typeof contactSchema>;

// Configure your form endpoint here (Formspree, Web3Forms, etc.)
const FORM_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";

export function Contact() {
  const { ref, isVisible } = useScrollAnimation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", phone: "", subject: "", message: "" },
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Senden fehlgeschlagen");
      setIsSuccess(true);
      reset();
      toast.success("Nachricht gesendet!", {
        description: "Wir melden uns schnellstmöglich bei Ihnen.",
      });
    } catch {
      toast.error("Fehler beim Senden", {
        description: "Bitte versuchen Sie es erneut oder rufen Sie uns an.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBase =
    "w-full px-4 py-3 rounded-lg bg-white/5 border text-foreground placeholder:text-muted-foreground text-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-amber focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F1629]";
  const inputNormal = `${inputBase} border-white/10 focus:border-electric-blue focus:shadow-[0_0_15px_rgba(59,130,246,0.3)]`;
  const inputError = `${inputBase} border-red-500/50 focus:border-red-400 focus:shadow-[0_0_15px_rgba(239,68,68,0.3)]`;

  return (
    <section id="kontakt" className="relative py-24 sm:py-32 overflow-hidden" style={{ backgroundColor: "#0F1629" }}>
      <Particles density={25} speed={0.15} colors={["#F59E0B", "#3B82F6"]} />
      <Meteors count={3} />
      <div className="ambient-blob" style={{ width: 500, height: 500, top: "20%", left: "30%", background: "hsl(var(--vivid-amber) / 0.06)" }} aria-hidden="true" />
      <div className="ambient-blob" style={{ width: 400, height: 400, bottom: "20%", right: "20%", background: "hsl(var(--electric-blue) / 0.06)" }} aria-hidden="true" />

      <div className="w-full px-4 sm:px-8 xl:px-16 2xl:px-24 mx-auto relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.3em] text-electric-amber uppercase mb-3">Bereit für bestes Licht?</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl 2xl:text-7xl font-black text-foreground mb-4">
            Lassen Sie uns gemeinsam Ihr Projekt{" "}
            <span className="text-electric-amber text-glow-amber">zum Leuchten</span> bringen
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl 2xl:text-3xl text-muted-foreground max-w-4xl mx-auto">
            Schreiben Sie uns oder rufen Sie an — wir melden uns schnellstmöglich bei Ihnen.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left — Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="relative glass-strong rounded-2xl p-8 h-full">
              <h3 className="text-xl font-bold text-foreground mb-6">Mario Proplesch Elektrotechnik GmbH</h3>
              <div className="w-full h-px bg-gradient-to-r from-electric-amber/50 to-transparent mb-6" />

              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-electric-amber shrink-0 mt-0.5" style={{ filter: "drop-shadow(0 0 6px hsl(var(--vivid-amber) / 0.5))" }} />
                  <span className="text-foreground text-sm">Residenzstraße 132A, 13409 Berlin</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-electric-amber shrink-0" style={{ filter: "drop-shadow(0 0 6px hsl(var(--vivid-amber) / 0.5))" }} />
                  <a href="tel:03049222267" className="text-foreground text-sm hover:text-electric-amber transition-colors">
                    030 4922267
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-electric-amber shrink-0" style={{ filter: "drop-shadow(0 0 6px hsl(var(--vivid-amber) / 0.5))" }} />
                  <span className="text-foreground text-sm">Rund um die Uhr geöffnet — 24/7</span>
                </div>
              </div>

              <div className="mt-8">
                <p className="text-sm text-muted-foreground mb-3">Oder rufen Sie direkt an:</p>
                <ShimmerButton href="tel:03049222267" className="w-full text-center justify-center">
                  <Phone className="w-4 h-4" />
                  030 4922267 anrufen
                </ShimmerButton>
              </div>
            </div>
          </motion.div>

          {/* Right — Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {isSuccess ? (
              <div className="glass rounded-2xl p-8 flex flex-col items-center justify-center h-full min-h-[400px] text-center">
                <CheckCircle className="w-16 h-16 text-green-400 mb-4" />
                <h3 className="text-2xl font-bold text-foreground mb-2">Vielen Dank!</h3>
                <p className="text-muted-foreground mb-6">
                  Ihre Nachricht wurde erfolgreich gesendet. Wir melden uns innerhalb von 2 Stunden bei Ihnen.
                </p>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="text-sm text-electric-amber hover:underline focus-visible:ring-2 focus-visible:ring-electric-amber rounded px-2 py-1"
                >
                  Weitere Nachricht senden
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="glass rounded-2xl p-8 space-y-5" noValidate>
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-foreground mb-1.5">
                    Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Ihr Name"
                    className={errors.name ? inputError : inputNormal}
                    aria-invalid={errors.name ? "true" : undefined}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    {...register("name")}
                  />
                  {errors.name && (
                    <p id="name-error" className="text-xs text-red-400 mt-1" role="alert">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-foreground mb-1.5">
                    E-Mail <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    placeholder="Ihre E-Mail-Adresse"
                    className={errors.email ? inputError : inputNormal}
                    aria-invalid={errors.email ? "true" : undefined}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    {...register("email")}
                  />
                  {errors.email && (
                    <p id="email-error" className="text-xs text-red-400 mt-1" role="alert">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block text-sm font-medium text-foreground mb-1.5">
                    Telefon <span className="text-muted-foreground">(optional)</span>
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="Ihre Telefonnummer"
                    className={inputNormal}
                    {...register("phone")}
                  />
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-sm font-medium text-foreground mb-1.5">
                    Betreff <span className="text-red-400">*</span>
                  </label>
                  <select
                    id="contact-subject"
                    className={errors.subject ? inputError : inputNormal}
                    aria-invalid={errors.subject ? "true" : undefined}
                    aria-describedby={errors.subject ? "subject-error" : undefined}
                    defaultValue=""
                    {...register("subject")}
                  >
                    <option value="" disabled>Betreff wählen</option>
                    {subjects.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  {errors.subject && (
                    <p id="subject-error" className="text-xs text-red-400 mt-1" role="alert">{errors.subject.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-foreground mb-1.5">
                    Nachricht <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    placeholder="Beschreiben Sie Ihr Anliegen..."
                    className={errors.message ? inputError : inputNormal}
                    aria-invalid={errors.message ? "true" : undefined}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    {...register("message")}
                  />
                  {errors.message && (
                    <p id="message-error" className="text-xs text-red-400 mt-1" role="alert">{errors.message.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`relative w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-lg font-semibold text-sm text-white overflow-hidden transition-all bg-gradient-to-r from-electric-amber to-electric-orange hover:scale-[1.02] focus-visible:ring-2 focus-visible:ring-electric-amber focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F1629] ${isSubmitting ? "opacity-70 cursor-not-allowed" : "cursor-pointer"}`}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Wird gesendet...
                    </>
                  ) : (
                    <>
                      <Zap className="w-4 h-4" />
                      Nachricht senden
                    </>
                  )}
                  <span
                    className="absolute inset-0 z-0"
                    style={{
                      background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",
                      animation: "shimmer 2.5s ease-in-out infinite",
                    }}
                    aria-hidden="true"
                  />
                </button>

                <p className="text-xs text-muted-foreground text-center">
                  Wir antworten in der Regel innerhalb von 2 Stunden.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
