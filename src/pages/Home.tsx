import Hero from "../components/Hero";
import ServicesSection from "../components/ServicesSection";
import PricingSection from "../components/PricingSection";
import TestimonialsSection from "../components/TestimonialsSection";
import HowItWorksSection from "../components/HowItWorksSection";
import AboutSection from "../components/AboutSection";

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesSection />
      <PricingSection />
      <HowItWorksSection />
      <AboutSection />
      <TestimonialsSection />
    </>
  );
}
