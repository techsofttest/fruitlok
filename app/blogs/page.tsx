import React from "react";
import Image from "next/image";
import Link from "next/link";
import { blogs } from "@/lib/blogs";
import SectionWaveDivider from "@/components/ui/SectionWaveDivider";
import CTASection from "@/components/home/CTASection";

export const metadata = {
  title: "Blog & Insights | Fruitlok Flavours",
  description:
    "Explore articles, technical insights, and industry trends on freeze-dried fruit powders, jackfruit processing, and clean-label ingredients.",
};

export default function BlogsPage() {
  return (
    <main className="flex flex-col flex-1 pt-14 md:pt-24 bg-white text-zinc-950">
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
            Knowledge &amp; Innovation
          </p>
          <h1 className="font-flavours text-5xl md:text-7xl font-semibold tracking-tight">
            Blog &amp; Industry Insights
          </h1>
          <p className="mt-4 text-lg md:text-xl font-medium text-white/90 max-w-2xl mx-auto">
            Discover the latest trends in freeze-drying technology, clean-label superfoods, and global fruit ingredient compliance.
          </p>
        </div>
      </section>

      {/* Organic Wave Divider */}
      <SectionWaveDivider fill="#ffffff" overlap={60} />

      {/* Blogs Listing Grid Section */}
      <section className="py-16 md:py-24 px-6 md:px-12 max-w-7xl mx-auto w-full relative z-30">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {blogs.map((post) => (
            <Link
              key={post.id}
              href={`/blogs/${post.id}`}
              className="group bg-white border border-zinc-200 rounded-[2.5rem] p-6 flex flex-col justify-between hover:border-brand-green transition-all duration-300"
            >
              <div className="space-y-4">
                {/* Cover Image Container */}
                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-zinc-100">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Category & Date */}
                <div className="flex items-center justify-between gap-2 pt-1">
                  <span className="bg-brand-green/10 text-brand-green text-xs font-semibold px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                  <span className="text-xs text-zinc-500 font-medium">
                    {post.date} • {post.readTime}
                  </span>
                </div>

                {/* Post Title */}
                <h2 className="font-flavours text-xl md:text-2xl font-semibold text-zinc-900 group-hover:text-brand-green transition-colors leading-snug">
                  {post.title}
                </h2>

                {/* Excerpt */}
                <p className="text-zinc-600 text-sm font-medium leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />

      {/* Wave Transition */}
      <SectionWaveDivider fill="#218018" overlap={60} />
    </main>
  );
}
