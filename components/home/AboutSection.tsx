// components/home/AboutSection.tsx
// Short about blurb with image on the left and text on the right.
import Image from "next/image";
import JackfruitButton from "@/components/ui/JackfruitButton";

export default function AboutSection() {
  return (
    <section id="about-intro" className="bg-white py-24 px-6 md:px-12">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 md:gap-16">

        {/* Left side: Rotated image without shadows or borders */}
        <div className="relative w-full md:w-[45%] aspect-square flex-shrink-0 rotate-3">
          <Image
            src="/about/about2.png"
            alt="Fruitlok Flavours Sourcing"
            fill
            quality={100}
            sizes="(max-width: 768px) 100vw, 500px"
            className="object-cover"
            priority
          />
        </div>

        {/* Right side: Text content */}
        <div className="flex-1 text-left">
          {/* Brand-green label */}
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-brand-green mb-4">
            Who We Are
          </p>

          {/* High-contrast bold heading */}
          <h2 className="font-flavours text-4xl md:text-5xl font-extrabold text-brand-green leading-tight mb-6">
            Kerala&apos;s Finest, Delivered Worldwide.
          </h2>

          {/* Bold supporting description */}
          <p className="text-lg md:text-2xl font-semibold text-zinc-800 leading-relaxed">
            Fruitlok Flavours Pvt. Ltd is a B2B supplier of premium freeze-dried tropical
            fruit ingredients sourced from the lush, sun-drenched farms of Kerala,
            India. We transform nature&apos;s best — jackfruit, mango, and more —
            into consistent, shelf-stable powders and pieces trusted by food
            manufacturers worldwide.
          </p>

          {/* Outline CTA button */}
          <div className="mt-8">
            <JackfruitButton id="about-us-cta-btn">
              About Fruitlok Flavours
            </JackfruitButton>
          </div>
        </div>

      </div>
    </section>
  );
}
