// app/products/page.tsx
import Image from "next/image";
import { products } from "@/lib/products";
import SectionWaveDivider from "@/components/ui/SectionWaveDivider";
import ProductCard from "@/components/product/ProductCard";
import CTASection from "@/components/home/CTASection";

export const metadata = {
  title: "Our Products | Fruitlok Flavours",
  description: "Browse our premium portfolio of freeze-dried tropical fruit powders, slices, and spices.",
};

export default function ProductsPage() {
  return (
    <main className="flex flex-col flex-1 pt-14 md:pt-24 bg-white text-foreground">
      {/* Product Hero Banner */}
      <section className="relative w-full py-12 sm:py-16 md:py-24 overflow-hidden bg-brand-green text-center text-white">
        {/* Animated panning sky or tropical pattern overlay */}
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
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-white/80 mb-3">
            Pure &amp; Natural
          </p>
          <h1 className="font-flavours text-5xl md:text-7xl font-extrabold tracking-tight drop-shadow-sm">
            Our Tropical Portfolio
          </h1>
          <p className="mt-4 text-lg md:text-xl font-medium text-white/90 max-w-2xl mx-auto">
            100% natural, premium freeze-dried solutions for B2B food manufacturers, retail brands, and food service.
          </p>
        </div>
      </section>

      {/* Organic Wave Divider */}
      <SectionWaveDivider fill="#ffffff" overlap={60} />

      {/* Product Cards Grid (Centered layout) */}
      <section className="py-16 px-6 md:px-12 relative z-30">
        <div className="max-w-6xl mx-auto">
          {/* Centered Flexbox wrap to beautifully align uneven rows (like 5 items) in the center */}
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-16 mt-8">
            {products.map((product, index) => (
              <div key={product.id} className="w-full sm:w-[340px]">
                <ProductCard product={product} priority={index < 3} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />

      {/* Wave Transition */}
      <SectionWaveDivider fill="#218018" overlap={60} />
    </main>
  );
}
