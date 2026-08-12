"use client";
// components/home/TestimonialsSection.tsx
// Testimonials slider — styled after the reference image.
// Green textured bg (section-bg-green.svg), left photo with quote marks, right text.

import Image from "next/image";
import { useState } from "react";

const testimonials = [
  {
    id: 1,
    heading: "A WHOLE lotta love for our whole fruit!",
    quote:
      "Fruitlok's freeze-dried jackfruit powder is unlike anything else on the market. The flavour is incredibly authentic — our customers love the difference it makes in our product formulation.",
    author: "Ananya R.",
    role: "Product Development Lead, NutriCraft Foods",
    photo: "/awatar/Photo by Luise and Nic.jpg",
  },
  {
    id: 2,
    heading: "Unmatched quality and consistency!",
    quote:
      "Consistent quality, lot after lot. The MRL testing gives us full confidence when exporting to European markets. Fruitlok has become our most trusted ingredient partner.",
    author: "Priya M.",
    role: "Quality Assurance Manager, TropicBlend Exports",
    photo: "/awatar/Photo by Taylor.jpg",
  },
  {
    id: 3,
    heading: "Pure tropical goodness in every pack!",
    quote:
      "Working with Fruitlok means we never compromise on tropical authenticity. Their mango powder gives our beverages a freshness no artificial flavouring can replicate.",
    author: "Rajan K.",
    role: "CEO, SunSip Beverages",
    photo: "/awatar/Photo by Luise and Nic-1.jpg",
  },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const current = testimonials[active];

  const prev = () => setActive((a) => (a - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive((a) => (a + 1) % testimonials.length);

  return (
    <section id="testimonials" className="relative w-full min-h-screen md:h-[110vh] overflow-hidden">
      {/* Green textured background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/section-bg/bg-green2.svg"
          alt=""
          fill
          className="object-cover object-center"
          aria-hidden="true"
          priority
        />
      </div>

      {/* Content wrapper */}
      <div className="relative z-10 flex flex-col md:flex-row items-stretch h-full">

        {/* ── Left: photo card ── */}
        <div className="relative md:w-[45%] flex-shrink-0 flex flex-col items-center justify-center py-16 px-10">

          {/* Outer box of Photo frame with absolute quotes overlapping it */}
          <div className="relative w-80 h-96 md:w-96 md:h-[28rem]">

            {/* Opening large double quote mark “ (66) */}
            <span
              className="absolute -top-16 -left-12 font-serif text-brand-yellow leading-none select-none pointer-events-none z-20"
              style={{ fontSize: "14rem", lineHeight: 1 }}
              aria-hidden="true"
            >
              “
            </span>

            {/* Photo frame - removed rounded corners and shadows, rotated slightly to the right */}
            <div className="relative w-full h-full overflow-hidden rotate-2">
              <Image
                src={current.photo}
                alt={current.author}
                fill
                quality={100}
                sizes="380px"
                className="object-cover object-center"
              />
            </div>

            {/* Closing double quote mark ” (99) */}
            <span
              className="absolute -bottom-24 -right-12 font-serif text-brand-yellow leading-none select-none pointer-events-none z-20"
              style={{ fontSize: "14rem", lineHeight: 1 }}
              aria-hidden="true"
            >
              ”
            </span>
          </div>

          {/* Dot indicators */}
          <div className="absolute bottom-28 left-1/2 -translate-x-1/2 flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${i === active
                  ? "w-18 bg-brand-yellow"
                  : "w-2 bg-white/60 hover:bg-white"
                  }`}
              />
            ))}
          </div>
        </div>

        {/* ── Right: text (fully centered) ── */}
        <div className="relative md:w-[55%] flex-1 flex flex-col justify-center py-16 px-8 md:pl-8 md:pr-32">
          <div className="flex flex-col gap-5 max-w-xl">
            {/* Label */}
            <p className="text-sm font-extrabold uppercase tracking-[0.3em] text-brand-yellow">
              Client Reviews
            </p>

            {/* Heading quote (Dynamic) */}
            <h2 className="font-flavours text-3xl md:text-4xl lg:text-5xl text-white font-bold leading-tight">
              {current.heading}
            </h2>

            {/* Testimonial body */}
            <p className="text-white text-lg md:text-2xl font-medium leading-relaxed italic">
              &ldquo;{current.quote}&rdquo;
            </p>

            {/* Author */}
            <div className="flex flex-col">
              <p className="font-flavours text-brand-yellow text-2xl font-bold">
                — {current.author}
              </p>
              <p className="text-white text-base mt-0.5">{current.role}</p>
            </div>
          </div>
        </div>

        {/* 3D Prev Button - Left Side */}
        <button
          onClick={prev}
          aria-label="Previous testimonial"
          className="absolute left-6 top-1/2 -translate-y-1/2 z-20 group cursor-pointer focus:outline-none select-none"
        >
          {/* Shadow layer */}
          <span className="absolute inset-0 rounded-full bg-[#12470d] translate-y-1" />
          {/* Face layer */}
          <span className="relative flex w-14 h-14 rounded-full bg-white border-2 border-brand-green text-brand-green items-center justify-center transition-transform duration-150 ease-out group-hover:-translate-y-0.5 group-active:translate-y-1">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M15 19l-7-7 7-7" />
            </svg>
          </span>
        </button>

        {/* 3D Next Button - Right Side */}
        <button
          onClick={next}
          aria-label="Next testimonial"
          className="absolute right-6 top-1/2 -translate-y-1/2 z-20 group cursor-pointer focus:outline-none select-none"
        >
          {/* Shadow layer */}
          <span className="absolute inset-0 rounded-full bg-[#12470d] translate-y-1" />
          {/* Face layer */}
          <span className="relative flex w-14 h-14 rounded-full bg-white border-2 border-brand-green text-brand-green items-center justify-center transition-transform duration-150 ease-out group-hover:-translate-y-0.5 group-active:translate-y-1">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </button>
      </div>
    </section>
  );
}
