// components/home/ProductsSection.tsx
"use client";
import React, { useRef } from "react";
import Image from "next/image";
import JackfruitButton from "@/components/ui/JackfruitButton";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

// Import Swiper styles
import "swiper/css";

const products = [
  {
    name: "Freeze-dried Jackfruit Powder",
    tagline: "the super ingredient",
    description: "Intense & 100% natural flavor enhancer",
    image: "/product/Freeze-dried Jackfruit Powder.png",
    cardBg: "#218018", // solid brand green
    panelBg: "#69cf60ff", // flat brand green pocket
    rating: "4.9",
    reviews: "2830",
  },
  {
    name: "Freeze-dried Mango Powder",
    tagline: "taste of pure sunshine",
    description: "Vibrant color & tropical sweetness",
    image: "/product/Freeze-dried Mango Powder.png",
    cardBg: "#218018", // solid brand yellow
    panelBg: "#69cf60ff", // flat brand yellow pocket
    rating: "4.8",
    reviews: "1107",
  },
  {
    name: "Freeze-Dried Jackfruit Slices",
    tagline: "exotic crunchy bites",
    description: "Perfect texture for cereals & snacks",
    image: "/product/Freeze-Dried Jackfruit Slices.png",
    cardBg: "#218018", // solid brand yellow
    panelBg: "#69cf60ff", // flat brand yellow pocket
    rating: "5.0",
    reviews: "4746",
  },
  {
    name: "Freeze-Dried Mango Slices",
    tagline: "natural golden treats",
    description: "Packed with natural vitamins & flavor",
    image: "/product/Freeze-Dried Mango Slices.png",
    cardBg: "#218018", // solid brand green
    panelBg: "#69cf60ff", // flat brand green pocket
    rating: "4.9",
    reviews: "1656",
  },
  {
    name: "Freeze-Dried Green Peppercorns",
    tagline: "bold spicy kick",
    description: "Crisp, aromatic & premium spicy notes",
    image: "/product/Freeze-Dried Green Peppercorns.png",
    cardBg: "#218018", // solid brand green
    panelBg: "#69cf60ff", // flat brand green pocket
    rating: "4.7",
    reviews: "942",
  },
];

export default function ProductsSection() {
  const swiperRef = useRef<any>(null);

  return (
    <section id="products" className="relative bg-white text-foreground pt-36 pb-24 overflow-hidden">
      <div className="container mx-auto px-6">

        {/* Header Section */}
        <div className="text-center mb-24">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-brand-green mb-4">
            Our Portfolio
          </p>
          <h2 className="font-flavours text-brand-green text-5xl md:text-[56px] font-bold tracking-tight">
            Pure &amp; Authentic <br /> Fruit Solutions
          </h2>
        </div>

        {/* Swiper Container with absolute positioned 3D nav buttons on the left and right ends */}
        <div className="max-w-6xl mx-auto px-16 relative overflow-visible pt-16">

          {/* 3D Prev Button - Left End */}
          <button
            onClick={() => swiperRef.current?.slidePrev()}
            aria-label="Previous slide"
            className="absolute left-0 top-1/2 -translate-y-1/2 z-30 group cursor-pointer focus:outline-none select-none"
          >
            {/* Shadow layer */}
            <span className="absolute inset-0 rounded-full bg-[#12470d] translate-y-1" />
            {/* Face layer */}
            <span className="relative flex w-12 h-12 rounded-full bg-white border-2 border-brand-green text-brand-green items-center justify-center transition-transform duration-150 ease-out group-hover:-translate-y-0.5 group-active:translate-y-1">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M15 19l-7-7 7-7" />
              </svg>
            </span>
          </button>

          {/* 3D Next Button - Right End */}
          <button
            onClick={() => swiperRef.current?.slideNext()}
            aria-label="Next slide"
            className="absolute right-0 top-1/2 -translate-y-1/2 z-30 group cursor-pointer focus:outline-none select-none"
          >
            {/* Shadow layer */}
            <span className="absolute inset-0 rounded-full bg-[#12470d] translate-y-1" />
            {/* Face layer */}
            <span className="relative flex w-12 h-12 rounded-full bg-white border-2 border-brand-green text-brand-green items-center justify-center transition-transform duration-150 ease-out group-hover:-translate-y-0.5 group-active:translate-y-1">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" />
              </svg>
            </span>
          </button>

          <Swiper
            onBeforeInit={(swiper) => {
              swiperRef.current = swiper;
            }}
            modules={[Navigation]}
            spaceBetween={32}
            slidesPerView={1}
            loop={true}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 24,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 32,
              },
            }}
            className="w-full !overflow-visible"
          >
            {products.map((product, index) => (
              <SwiperSlide key={index} className="!overflow-visible pt-32 -mt-32 pb-8">
                <div
                  style={{ backgroundColor: product.cardBg }}
                  className="relative overflow-visible rounded-[2.5rem] p-6 pt-0 pb-5 flex flex-col justify-between transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl border border-black/5 h-[370px]"
                >
                  {/* Pattern Overlay on Card Background */}
                  <div
                    className="absolute inset-0 rounded-[2.5rem] opacity-[0.5] pointer-events-none mix-blend-overlay z-0"
                    style={{
                      backgroundImage: "url('/pattern/pattern.png')",
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  />

                  {/* Pocket/Envelope Panel Container with Card Background Color */}
                  <div
                    style={{ backgroundColor: product.panelBg }}
                    className="relative -mx-6 h-48 rounded-t-[2.5rem] rounded-b-[2rem] mb-5 flex items-center justify-center overflow-visible transition-transform duration-500 group-hover:scale-[0.98] z-10"
                  >
                    {/* Black gradient overlay on the bottom to darken it naturally and avoid hardcoded gradients */}
                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/25 to-transparent rounded-b-[2rem] pointer-events-none z-0" />

                    {/* Product PNG Image - taller and wider, overflowing the entire card top */}
                    <div className="absolute -top-32 bottom-2 left-1/2 -translate-x-1/2 w-60 z-10 transition-transform duration-500 ease-out group-hover:scale-105 group-hover:-translate-y-3">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-contain object-bottom"
                        priority={index < 2}
                      />
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="flex-grow flex flex-col items-center justify-center text-center px-4 text-white">
                    {/* Star Ratings */}
                    <div className="flex items-center gap-1.5 mb-2">
                      <div className="flex text-white text-lg">
                        {"★".repeat(Math.round(parseFloat(product.rating)))}
                      </div>
                      <span className="text-sm font-semibold text-white/80">
                        ({product.reviews})
                      </span>
                    </div>

                    {/* Name */}
                    <h3 className="font-flavours text-2xl md:text-3xl font-extrabold text-white mb-2">
                      {product.name}
                    </h3>

                    {/* Description */}
                    <p className="text-xs md:text-sm font-medium text-white/90 line-clamp-3 max-w-sm">
                      {product.description}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="text-center mt-8">
          <JackfruitButton id="explore-products-btn" variant="filled">
            Explore All Products
          </JackfruitButton>
        </div>
      </div>
    </section>
  );
}
