import React from "react";
import SectionWaveDivider from "@/components/ui/SectionWaveDivider";
import ReviewsGrid from "@/components/reviews/ReviewsGrid";
import CTASection from "@/components/home/CTASection";
import PageHeroBanner from "@/components/global/PageHeroBanner";

export const metadata = {
  title: "Client Reviews | Fruitlok Flavours",
  description:
    "Read what food manufacturers, R&D specialists, and wholesale brands say about Fruitlok Flavours freeze-dried fruit ingredients.",
};

export default function ReviewsPage() {
  return (
    <main className="flex flex-col flex-1 pt-14 md:pt-24 bg-white text-foreground">
      {/* Hero Banner Component */}
      <PageHeroBanner
        tagline="What Our Partners Say"
        title="Client Reviews & Testimonials"
        description="Trusted by global food manufacturers, product development leads, and retail brands for authentic tropical fruit flavours."
      />

      {/* Organic Wave Divider */}
      <SectionWaveDivider fill="#ffffff" overlap={60} />

      {/* 2-Column Reviews Grid Component */}
      <ReviewsGrid />

      {/* CTA Section */}
      <CTASection />

      {/* Wave Transition */}
      <SectionWaveDivider fill="#218018" overlap={60} />
    </main>
  );
}
