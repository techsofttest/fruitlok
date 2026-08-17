// app/about/page.tsx
import SectionWaveDivider from "@/components/ui/SectionWaveDivider";
import AboutHero from "@/components/about/AboutHero";
import AboutSourcing from "@/components/about/AboutSourcing";
import AboutProcess from "@/components/about/AboutProcess";
import AboutStandFor from "@/components/about/AboutStandFor";
import AboutRoots from "@/components/about/AboutRoots";
import AboutFounder from "@/components/about/AboutFounder";
import AboutCTA from "@/components/about/AboutCTA";
import CTASection from "@/components/home/CTASection";


export const metadata = {
  title: "About Us | Fruitlok Flavours",
  description: "Learn more about Fruitlok Flavours, our sourcing philosophy, freeze-drying technology, and our mission to share India's tropical fruits.",
};

export default function AboutPage() {
  return (
    <main className="flex flex-col flex-1 pt-14 md:pt-24">
      {/* 1. Hero Section */}
      <AboutHero />

      {/* Wave divider into the next white section */}
      <SectionWaveDivider fill="#ffffff" overlap={60} />

      {/* 2. What We Offer & Sourcing Philosophy */}
      <AboutSourcing />

      {/* 3. Discover Fruitlok & Freeze-Drying Technology */}
      <AboutProcess />

      {/* 4. What We Stand For Section */}
      <AboutStandFor />

      {/* 5. Why India? & Our Promise */}
      <AboutRoots />

      {/* 6. Founder Section */}
      <AboutFounder />

      {/* CTA Section with cta.png background */}
      <CTASection />

      {/* Green organic wave overlapping the CTA section bottom to transition into the green footer */}
      <SectionWaveDivider fill="#218018" overlap={60} />

    </main>
  );
}
