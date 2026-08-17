import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogs } from "@/lib/blogs";
import SectionWaveDivider from "@/components/ui/SectionWaveDivider";
import CTASection from "@/components/home/CTASection";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export async function generateStaticParams() {
  return blogs.map((blog) => ({
    id: blog.id,
  }));
}

export default async function BlogDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const post = blogs.find((b) => b.id === resolvedParams.id);

  if (!post) {
    notFound();
  }

  return (
    <main className="flex flex-col flex-1 pt-20 md:pt-32 bg-white text-zinc-950">
      {/* Header Section */}
      <article className="max-w-4xl mx-auto px-6 md:px-12 w-full space-y-8">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 text-sm font-semibold text-zinc-500">
          <Link href="/blogs" className="text-brand-green hover:underline">
            &larr; All Articles
          </Link>
          <span>/</span>
          <span className="text-zinc-700 truncate">{post.title}</span>
        </div>

        {/* Post Category & Meta */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="bg-brand-green/10 text-brand-green text-xs font-semibold px-4 py-1.5 rounded-full">
              {post.category}
            </span>
            <span className="text-xs text-zinc-500 font-medium">
              {post.date} • {post.readTime}
            </span>
          </div>

          <h1 className="font-flavours text-4xl md:text-6xl font-semibold text-zinc-900 leading-tight">
            {post.title}
          </h1>

          {/* Author Card */}
          <div className="flex items-center gap-4 pt-4 border-t border-zinc-100">
            <div className="relative w-12 h-12 rounded-full overflow-hidden border border-zinc-200">
              <Image
                src={post.author.avatar}
                alt={post.author.name}
                fill
                className="object-cover object-center"
              />
            </div>
            <div>
              <p className="text-sm font-semibold text-zinc-900">
                {post.author.name}
              </p>
              <p className="text-xs text-zinc-500 font-medium">
                {post.author.role}
              </p>
            </div>
          </div>
        </div>

        {/* Cover Image Container */}
        <div className="relative aspect-[16/9] w-full rounded-[2.5rem] overflow-hidden border border-zinc-100">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover object-center"
            priority
          />
        </div>

        {/* Post Content */}
        <div className="space-y-8 text-zinc-700 leading-relaxed font-medium text-base md:text-lg pt-4 pb-12 border-b border-zinc-200">
          <p className="text-lg md:text-xl font-semibold text-zinc-900 leading-relaxed bg-brand-green/5 border-l-4 border-brand-green p-6 rounded-r-2xl">
            {post.content.intro}
          </p>

          {post.content.sections.map((sec, idx) => (
            <div key={idx} className="space-y-4 pt-4">
              <h2 className="font-flavours text-2xl md:text-3xl font-semibold text-zinc-900">
                {sec.heading}
              </h2>
              <p className="text-zinc-700 leading-relaxed">{sec.body}</p>

              {sec.bulletPoints && sec.bulletPoints.length > 0 && (
                <ul className="space-y-2 pl-6 list-disc marker:text-brand-green text-zinc-800">
                  {sec.bulletPoints.map((pt, i) => (
                    <li key={i} className="font-medium">
                      {pt}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          <div className="bg-zinc-50 p-6 md:p-8 rounded-3xl border border-zinc-100 space-y-2 mt-8">
            <h3 className="font-flavours text-xl font-semibold text-brand-green">
              Key Takeaway
            </h3>
            <p className="text-zinc-800 font-medium">
              {post.content.conclusion}
            </p>
          </div>
        </div>

        {/* Back Link */}
        <div className="pt-4 pb-12 flex justify-between items-center">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-green hover:underline"
          >
            &larr; Back to all articles
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-green hover:underline"
          >
            Request Samples &rarr;
          </Link>
        </div>
      </article>

      {/* CTA Section */}
      <CTASection />

      {/* Wave Transition */}
      <SectionWaveDivider fill="#218018" overlap={60} />
    </main>
  );
}
