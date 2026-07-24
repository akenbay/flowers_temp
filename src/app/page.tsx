import Header from "@/components/Header";
import Hero from "@/components/Hero";
import SectionDivider from "@/components/SectionDivider";
import ShopSection from "@/components/ShopSection";
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/AboutSection";
import VisitSection from "@/components/VisitSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <SectionDivider />
        <ShopSection />
        <ServicesSection />
        <AboutSection />
        <VisitSection />
      </main>
      <Footer />
    </>
  );
}
