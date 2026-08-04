// app/page.tsx
import HeroSection from "@/components/home/HeroSection";
import AboutSection from "@/components/home/AboutSection";
import ProductsSection from "@/components/home/ProductsSection";
import JackfruitFeature from "@/components/home/JackfruitFeature";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import WhyUsSection from "@/components/home/WhyUsSection";
import CTASection from "@/components/home/CTASection";
import SectionWaveDivider from "@/components/ui/SectionWaveDivider";

export default function Home() {
  return (
    <main className="flex flex-col flex-1">
      <HeroSection />

      {/* White organic wave that overlaps the hero bottom */}
      <SectionWaveDivider fill="#ffffff" overlap={80} />

      <ProductsSection />

      {/* Jackfruit spotlight */}
      <JackfruitFeature />

      {/* Short brand intro — white bg, brand-green title */}
      <AboutSection />

      {/* Client testimonials — green bg slider */}
      <TestimonialsSection />

      <WhyUsSection />

      {/* CTA Section with cta.png background */}
      <CTASection />

      {/* Green organic wave overlapping the CTA section bottom to transition into the green footer */}
      <SectionWaveDivider fill="#218018" overlap={60} />
    </main>
  );
}