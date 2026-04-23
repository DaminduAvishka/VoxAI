import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { SectionDivider } from "./components/SectionDivider";
import { ProblemSection } from "./components/ProblemSection";
import { ProcessSection } from "./components/ProcessSection";
import { BenefitsSection } from "./components/BenefitsSection";
import { FAQSection } from "./components/FAQSection";
import { CTASection } from "./components/CTASection";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#050301] text-white selection:bg-brand-orange selection:text-white font-sans overflow-x-hidden relative">
      <Navbar />
      <Hero />
      <SectionDivider />
      <ProblemSection />
      <SectionDivider />
      <ProcessSection />
      <SectionDivider />
      <BenefitsSection />
      <SectionDivider />
      <FAQSection />
      <SectionDivider />
      <CTASection />
      <SectionDivider />
      <Footer />
    </div>
  );
}
