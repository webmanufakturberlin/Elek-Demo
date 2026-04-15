import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { EmergencyBanner } from "@/components/layout/EmergencyBanner";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { Services } from "@/components/sections/Services";
import { WhyUs } from "@/components/sections/WhyUs";
import { Testimonials } from "@/components/sections/Testimonials";
import { ServiceArea } from "@/components/sections/ServiceArea";
import { Contact } from "@/components/sections/Contact";

const Index = () => {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#0A0A0F" }}>
      <Navbar />
      <main id="main-content">
        <Hero />
        <TrustBar />
        <Services />
        <WhyUs />
        <Testimonials />
        <ServiceArea />
        <Contact />
      </main>
      <Footer />
      <EmergencyBanner />
    </div>
  );
};

export default Index;
