"use client";

import { useState } from "react";
import { Product } from "@/lib/products";
import JackfruitButton from "@/components/ui/JackfruitButton";

interface ProductInfoProps {
  product: Product;
}

export default function ProductInfo({ product }: ProductInfoProps) {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    details: true,
    difference: false,
    guarantee: false,
  });

  const toggleSection = (key: string) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const accordionItems = [
    {
      id: "details",
      title: "Product Details",
      content: (
        <p className="text-zinc-600 leading-relaxed text-sm md:text-base font-normal">
          {product.detailedDescription}
        </p>
      ),
    },
    {
      id: "difference",
      title: "The Fruitlok Difference",
      content: (
        <p className="text-zinc-600 leading-relaxed text-sm md:text-base font-normal">
          We utilize advanced low-temperature freeze-drying technology to preserve 100% natural fruit flavours, vibrant colors, and essential nutritional profiles without added sugars, artificial preservatives, or chemical additives.
        </p>
      ),
    },
    {
      id: "guarantee",
      title: "Quality & Purity Guarantee",
      content: (
        <p className="text-zinc-600 leading-relaxed text-sm md:text-base font-normal">
          Every batch of our freeze-dried fruit products undergoes strict moisture testing, microbial safety checks, and flavor verification to ensure premium export grade standards for food manufacturers and retail partners.
        </p>
      ),
    },
  ];

  return (
    <div className="p-6 sm:p-8 md:p-12 lg:p-16 space-y-6 sm:space-y-8 flex flex-col justify-center">
      <div>
        <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.25em] text-brand-green mb-2">
          {product.tagline}
        </p>
        <h1 className="font-flavours text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-green leading-tight mb-3">
          {product.name}
        </h1>

        {/* Star Rating */}
        <div className="flex items-center gap-2">
          <div className="flex text-brand-yellow text-xl">
            {"★".repeat(Math.round(parseFloat(product.rating)))}
          </div>
          <span className="text-sm font-bold text-zinc-600">
            {product.rating} rating
          </span>
        </div>
      </div>

      {/* Accordion Section (Matching requested image layout) */}
      <div className="border-t border-b border-zinc-200 divide-y divide-zinc-200">
        {accordionItems.map((item) => {
          const isOpen = openSections[item.id];
          return (
            <div key={item.id} className="py-4">
              <button
                type="button"
                onClick={() => toggleSection(item.id)}
                className="w-full flex items-center justify-between text-left group focus:outline-none cursor-pointer"
              >
                <span className="text-base md:text-lg font-bold text-zinc-900 group-hover:text-brand-green transition-colors">
                  {item.title}
                </span>
                <svg
                  className={`w-5 h-5 text-zinc-700 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {isOpen && (
                <div className="mt-3 text-zinc-600 transition-all duration-200">
                  {item.content}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Origin & Ingredients Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-zinc-50 p-6 rounded-3xl border border-zinc-100">
        <div>
          <h4 className="text-sm font-bold uppercase text-brand-green mb-1">Origin</h4>
          <p className="text-base text-zinc-900 font-bold">{product.origin}</p>
        </div>
        <div>
          <h4 className="text-sm font-bold uppercase text-brand-green mb-1">Ingredients</h4>
          <p className="text-base text-zinc-900 font-bold">{product.ingredients}</p>
        </div>
      </div>

      {/* Nutritional Table */}
      <div className="space-y-4">
        <h3 className="font-flavours text-2xl font-extrabold text-zinc-900">
          Nutritional Information (Typical Values)
        </h3>
        <div className="border border-zinc-200 rounded-2xl overflow-hidden">
          <div className="grid grid-cols-2 bg-zinc-50 py-3 px-4 border-b border-zinc-200 font-bold text-sm text-zinc-600">
            <div>Nutrient</div>
            <div>Per 100g</div>
          </div>
          <div className="divide-y divide-zinc-200 font-semibold text-zinc-700 text-sm">
            <div className="grid grid-cols-2 py-3 px-4">
              <div>Calories</div>
              <div className="text-zinc-950 font-bold">{product.nutritionalInfo.calories}</div>
            </div>
            <div className="grid grid-cols-2 py-3 px-4">
              <div>Fat</div>
              <div className="text-zinc-950 font-bold">{product.nutritionalInfo.fat}</div>
            </div>
            <div className="grid grid-cols-2 py-3 px-4">
              <div>Carbohydrates</div>
              <div className="text-zinc-950 font-bold">{product.nutritionalInfo.carbs}</div>
            </div>
            <div className="grid grid-cols-2 py-3 px-4">
              <div>Protein</div>
              <div className="text-zinc-950 font-bold">{product.nutritionalInfo.protein}</div>
            </div>
            <div className="grid grid-cols-2 py-3 px-4">
              <div>Dietary Fiber</div>
              <div className="text-zinc-950 font-bold">{product.nutritionalInfo.fiber}</div>
            </div>
          </div>
        </div>
      </div>

      {/* B2B call to action */}
      <div className="bg-brand-green/5 border border-brand-green/15 rounded-[2rem] p-6">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <JackfruitButton variant="filled" className="whitespace-nowrap">
            Request Samples
          </JackfruitButton>
          <p className="text-sm font-bold text-brand-green max-w-sm leading-relaxed">
            *Free sample batches are available for registered food manufacturers and wholesale brands.
          </p>
        </div>
      </div>
    </div>
  );
}
