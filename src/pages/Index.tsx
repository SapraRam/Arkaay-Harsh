import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ValueProposition from "@/components/ValueProposition";
import KeyMetrics from "@/components/KeyMetrics";
import SupportedGames from "@/components/SupportedGames";
import ProductExplanation from "@/components/ProductExplanation";
import Testimonials from "@/components/Testimonials";
import AboutSection from "@/components/AboutSection";
import TrustCredibility from "@/components/TrustCredibility";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <KeyMetrics />
        <ValueProposition />
        <SupportedGames />
        <ProductExplanation />
        <Testimonials />
        <AboutSection />
        <TrustCredibility />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
