// components/home/ProductsSection.tsx
import Image from "next/image";
import JackfruitButton from "@/components/ui/JackfruitButton";

// Product data — local images from /public/products
// Cards alternate: brand-green bg ↔ brand-yellow bg
const products = [
  {
    name: "Freeze-dried Jackfruit Powder",
    tagline: "the super ingredient",
    description: "intense & 100% natural flavor enhancer",
    image: "/products/Freeze-dried Jackfruit Powder 1.jpg",
    bgColor: "bg-brand-green",
    textColor: "text-white",
    badgeColor: "bg-brand-yellow text-brand-green",
  },
  {
    name: "Freeze-dried Mango Powder",
    tagline: "taste of pure sunshine",
    description: "vibrant color & tropical sweetness",
    image: "/products/Freeze-dried Mango Powder 1.jpg",
    bgColor: "bg-brand-yellow",
    textColor: "text-brand-green",
    badgeColor: "bg-brand-green text-white",
  },
  {
    name: "Freeze-dried Jackfruit Pieces",
    tagline: "exotic crunchy bites",
    description: "perfect texture for cereals & snacks",
    image: "/products/Freeze-dried Jackfruit Pieces 1.jpg",
    bgColor: "bg-brand-yellow",
    textColor: "text-brand-green",
    badgeColor: "bg-brand-green text-white",
  },
  {
    name: "Freeze-dried Mango Pieces",
    tagline: "natural golden treats",
    description: "packed with natural vitamins & flavor",
    image: "/products/Freeze-dried Mango Pieces 1.jpg",
    bgColor: "bg-brand-green",
    textColor: "text-white",
    badgeColor: "bg-brand-yellow text-brand-green",
  },
];

export default function ProductsSection() {
  return (
    <section id="products" className="relative bg-white text-foreground pt-16 pb-24">

      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-brand-green mb-4">
            Our Portfolio
          </p>
          <h2 className="font-flavours text-brand-green text-5xl md:text-[52px] font-bold tracking-tight">
            Pure &amp; Authentic <br /> Fruit Solutions
          </h2>
        </div>

        {/* 2×2 product grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto">
          {products.map((product, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-[2rem] aspect-square transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${product.bgColor}`}
            >
              {/* Full-card background image with hover zoom */}
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Gradient overlay — strong at top (for text), fades to transparent at 40% */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to bottom, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.30) 35%, transparent 60%)",
                }}
              />

              {/* Header — top 1/3 of the card */}
              <div className="absolute top-0 left-0 right-0 z-10 p-8 md:p-10">
                <span
                  className={`inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-4 ${product.badgeColor}`}
                >
                  {product.tagline}
                </span>
                <h3 className="font-flavours text-3xl md:text-4xl font-extrabold tracking-tight leading-tight text-white">
                  {product.name}
                </h3>
                <p className="mt-2 text-sm md:text-base font-medium text-white/80 max-w-xs">
                  {product.description}
                </p>
              </div>

              {/* Know More Button — revealed on hover */}
              <div className="absolute bottom-8 left-8 md:bottom-10 md:left-10 z-20 opacity-0 translate-y-4 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:translate-y-0">
                <JackfruitButton
                  size="md"
                  variant="outline"
                  colorClass="text-white"
                  textClass="text-brand-green"
                >
                  Know More
                </JackfruitButton>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <JackfruitButton id="explore-products-btn">
            Explore All Products
          </JackfruitButton>
        </div>
      </div>
    </section>
  );
}
