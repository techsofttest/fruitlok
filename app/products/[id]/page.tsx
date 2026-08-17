// app/products/[id]/page.tsx
import { notFound } from "next/navigation";
import { products } from "@/lib/products";
import ProductGallery from "@/components/product/ProductGallery";
import ProductInfo from "@/components/product/ProductInfo";
import ProductMarquee from "@/components/product/ProductMarquee";
import ProductFAQ from "@/components/product/ProductFAQ";
import OtherProductsCarousel from "@/components/product/OtherProductsCarousel";
import SectionWaveDivider from "@/components/ui/SectionWaveDivider";
import CTASection from "@/components/home/CTASection";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

// Next.js dynamic routing configuration
export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export default async function ProductDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const product = products.find((p) => p.id === resolvedParams.id);

  if (!product) {
    notFound();
  }

  return (
    <main className="flex flex-col flex-1 pt-14 md:pt-24 bg-white max-w-full">
      {/* 50/50 Screen Split Layout */}
      <div className="w-full max-w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-start">
          {/* Left Sticky Gallery Column */}
          <ProductGallery product={product} />

          {/* Right Product Details Info Column */}
          <ProductInfo product={product} />
        </div>
      </div>

      {/* Marquee slider */}
      <ProductMarquee />

      {/* Other Products Carousel */}
      <OtherProductsCarousel
        currentProductId={product.id}
        title="Explore Other Refreshing Flavours"
        subtitle="You May Also Like"
      />

      {/* Frequently Asked Questions */}
      <ProductFAQ />

      {/* CTA Section */}
      <CTASection />

      {/* Wave Transition */}
      <SectionWaveDivider fill="#218018" overlap={60} />
    </main>
  );
}
