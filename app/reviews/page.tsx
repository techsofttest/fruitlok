import React from "react";
import Image from "next/image";
import SectionWaveDivider from "@/components/ui/SectionWaveDivider";
import ReviewsGrid from "@/components/reviews/ReviewsGrid";
import CTASection from "@/components/home/CTASection";

export const metadata = {
  title: "Client Reviews | Fruitlok Flavours",
  description:
    "Read what food manufacturers, R&D specialists, and wholesale brands say about Fruitlok Flavours freeze-dried fruit ingredients.",
};

export default function ReviewsPage() {
  return (
    <main className="flex flex-col flex-1 pt-14 md:pt-24 bg-white text-foreground">
      {/* Hero Banner */}
      <section className="relative w-full py-12 sm:py-16 md:py-24 overflow-hidden bg-brand-green text-center text-white">
        <div className="absolute inset-0 z-0 opacity-20">
          <Image
            src="/section-bg/bg-green2.svg"
            alt=""
            fill
            className="object-cover object-center"
            priority
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-white/80 mb-3">
            What Our Partners Say
          </p>
          <h1 className="font-flavours text-5xl md:text-7xl font-semibold tracking-tight">
            Client Reviews &amp; Testimonials
          </h1>
          <p className="mt-4 text-lg md:text-xl font-medium text-white/90 max-w-2xl mx-auto">
            Trusted by global food manufacturers, product development leads, and retail brands for authentic tropical fruit flavours.
          </p>
        </div>
      </section>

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
