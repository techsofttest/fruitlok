import React from "react";
import Image from "next/image";
import SectionWaveDivider from "@/components/ui/SectionWaveDivider";
import JackfruitButton from "@/components/ui/JackfruitButton";
import CTASection from "@/components/home/CTASection";

export const metadata = {
  title: "Contact Us | Fruitlok Flavours",
  description:
    "Get in touch with Fruitlok Flavours for export-grade freeze-dried fruit powders, slices, and sample requests.",
};

export default function ContactPage() {
  return (
    <main className="flex flex-col flex-1 pt-24 bg-white text-zinc-950">
      {/* Hero Banner (Same design as Products Listing page) */}
      <section className="relative w-full py-20 md:py-24 overflow-hidden bg-brand-green text-center text-white">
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
            Get In Touch
          </p>
          <h1 className="font-flavours text-5xl md:text-7xl font-extrabold tracking-tight">
            We’d Love To Hear From You
          </h1>
          <p className="mt-4 text-lg md:text-xl font-medium text-white/90 max-w-2xl mx-auto">
            Have questions about our freeze-dried fruit solutions, custom mesh sizes, or wholesale sample orders? Reach out to our team directly.
          </p>
        </div>
      </section>

      {/* Organic Wave Divider */}
      <SectionWaveDivider fill="#ffffff" overlap={60} />

      {/* Main Contact Section: Light BGs & Clean Design System (NO SHADOWS) */}
      <section className="py-16 px-6 md:px-12 max-w-7xl mx-auto w-full relative z-30">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Contact Information Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2 className="font-flavours text-3xl md:text-4xl font-extrabold text-brand-green mb-3">
                Contact Information
              </h2>
              <p className="text-zinc-700 font-semibold text-base leading-relaxed">
                Connect with our team for export inquiries, product samples, or business partnerships.
              </p>
            </div>

            {/* Address Card */}
            <div className="bg-zinc-50 border border-zinc-100 rounded-3xl p-6 md:p-8 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-green text-white flex items-center justify-center font-bold text-xl">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-brand-green mb-1">
                  Company Address
                </h3>
                <p className="text-zinc-900 font-extrabold text-lg leading-snug">
                  Kappany House, Varandarappilly P.O, Amballur, Thrissur, Kerala, India
                </p>
              </div>
            </div>

            {/* Phone Card */}
            <div className="bg-zinc-50 border border-zinc-100 rounded-3xl p-6 md:p-8 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-green text-white flex items-center justify-center font-bold text-xl">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-brand-green mb-1">
                  Phone Support
                </h3>
                <div className="space-y-1">
                  <p className="text-zinc-900 font-extrabold text-lg">
                    International: <a href="tel:+15194764300" className="text-brand-green hover:underline">+1 5194764300</a>
                  </p>
                  <p className="text-zinc-900 font-extrabold text-lg">
                    India Office: <a href="tel:+919995030846" className="text-brand-green hover:underline">+91 9995030846</a>
                  </p>
                </div>
              </div>
            </div>

            {/* Email Card */}
            <div className="bg-zinc-50 border border-zinc-100 rounded-3xl p-6 md:p-8 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-green text-white flex items-center justify-center font-bold text-xl">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-brand-green mb-1">
                  Email Address
                </h3>
                <a href="mailto:info@fruitlok.com" className="text-zinc-900 font-extrabold text-xl hover:text-brand-green transition-colors">
                  info@fruitlok.com
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form Panel */}
          <div className="lg:col-span-7 bg-brand-green/5 border border-brand-green/15 rounded-[2.5rem] p-8 md:p-12">
            <h2 className="font-flavours text-3xl md:text-4xl font-extrabold text-brand-green mb-2">
              Send Us A Message
            </h2>
            <p className="text-zinc-700 font-bold mb-8 text-base">
              Fill out the form below and our team will get back to you within 24 hours.
            </p>

            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-extrabold text-zinc-900 mb-2 uppercase tracking-wide">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    className="w-full bg-white border border-zinc-200 rounded-2xl px-5 py-3.5 text-base font-bold text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-brand-green transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-extrabold text-zinc-900 mb-2 uppercase tracking-wide">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="john@company.com"
                    className="w-full bg-white border border-zinc-200 rounded-2xl px-5 py-3.5 text-base font-bold text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-brand-green transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-extrabold text-zinc-900 mb-2 uppercase tracking-wide">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    className="w-full bg-white border border-zinc-200 rounded-2xl px-5 py-3.5 text-base font-bold text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-brand-green transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-extrabold text-zinc-900 mb-2 uppercase tracking-wide">
                    Inquiry Type
                  </label>
                  <select className="w-full bg-white border border-zinc-200 rounded-2xl px-5 py-3.5 text-base font-bold text-zinc-900 focus:outline-none focus:border-brand-green transition-colors">
                    <option>Request Free Samples</option>
                    <option>Wholesale & Bulk Orders</option>
                    <option>Custom Mesh & Thickness</option>
                    <option>General Question</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-extrabold text-zinc-900 mb-2 uppercase tracking-wide">
                  Message *
                </label>
                <textarea
                  rows={5}
                  required
                  placeholder="Tell us about your product needs or formulation requirements..."
                  className="w-full bg-white border border-zinc-200 rounded-2xl p-5 text-base font-bold text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-brand-green transition-colors resize-y"
                />
              </div>

              <div className="pt-2">
                <JackfruitButton variant="filled" size="md" type="submit" className="w-full sm:w-auto">
                  Submit Message
                </JackfruitButton>
              </div>
            </form>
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
