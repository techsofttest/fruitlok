"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/products";

interface ProductGalleryProps {
  product: Product;
}

export default function ProductGallery({ product }: ProductGalleryProps) {
  const [activeImage, setActiveImage] = useState(product.image);

  return (
    <div className="lg:sticky lg:top-28 bg-brand-green/10 p-8 md:p-12 lg:p-16 rounded-r-[2.5rem] lg:self-start">
      {/* Breadcrumbs inside the green panel */}
      <nav className="text-sm font-bold text-brand-green/90 mb-6 flex items-center gap-2">
        <Link href="/" className="hover:underline">Home</Link>
        <span>&gt;</span>
        <Link href="/products" className="hover:underline">Products</Link>
        <span>&gt;</span>
        <span className="text-zinc-700 font-bold">{product.name}</span>
      </nav>

      <div className="relative w-full aspect-square bg-white rounded-[2.5rem] border border-zinc-100 flex items-center justify-center p-8 overflow-hidden shadow-sm">
        {/* Background design pattern */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: "url('/pattern/pattern.png')",
            backgroundSize: "cover",
          }}
        />
        <div className="relative w-full h-full">
          <Image
            src={activeImage}
            alt={product.name}
            fill
            className="object-contain object-center transition-all duration-300"
            priority
          />
        </div>
      </div>

      {/* Thumbnails list */}
      <div className="flex gap-4 overflow-x-auto py-4 justify-center">
        {product.additionalImages.map((img, idx) => (
          <button
            key={idx}
            onClick={() => setActiveImage(img)}
            className={`relative w-20 h-20 rounded-2xl bg-white border-1 overflow-hidden flex-shrink-0 cursor-pointer transition-all ${
              activeImage === img ? "border-brand-green scale-105" : "border-zinc-200 hover:border-brand-green/50"
            }`}
          >
            <Image
              src={img}
              alt={`${product.name} gallery ${idx + 1}`}
              fill
              className="object-contain p-2"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
