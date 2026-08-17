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
    <main className="flex flex-col flex-1 pt-14 md:pt-24 bg-white text-zinc-950">
      {/* Hero Banner (Same design system as Products Listing page, font-semibold max) */}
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
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-white/80 mb-3">
            Get In Touch
          </p>
          <h1 className="font-flavours text-5xl md:text-7xl font-semibold tracking-tight">
            We’d Love To Hear From You
          </h1>
          <p className="mt-4 text-lg md:text-xl font-medium text-white/90 max-w-2xl mx-auto">
            Have questions about our freeze-dried fruit solutions, custom mesh sizes, or wholesale sample orders? Reach out to our team directly.
          </p>
        </div>
      </section>

      {/* Organic Wave Divider */}
      <SectionWaveDivider fill="#ffffff" overlap={60} />

      {/* SECTION 1: Contact Information (No boxed cards, side-by-side with imagery) */}
      <section className="py-16 md:py-24 px-6 md:px-12 max-w-7xl mx-auto w-full relative z-30">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left Column: Contact Details Text */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-green mb-2">
                Reach Our Team
              </p>
              <h2 className="font-flavours text-4xl md:text-5xl font-semibold text-brand-green leading-tight mb-4">
                Contact Information
              </h2>
              <p className="text-zinc-700 font-medium text-lg leading-relaxed">
                Connect with our specialists for export inquiries, custom specifications, or sample requests. We are here to help scale your business.
              </p>
            </div>

            {/* Direct Contact Items (Fluid & Open, No Boxed Containers) */}
            <div className="space-y-6 pt-2">
              {/* Address */}
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-2xl bg-brand-green/10 text-brand-green flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-brand-green mb-1">
                    Company Address
                  </h3>
                  <p className="text-zinc-900 font-semibold text-lg leading-snug">
                    Kappany House, Varandarappilly P.O, Amballur, Thrissur, Kerala, India
                  </p>
                </div>
              </div>

              {/* Phone Support */}
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-2xl bg-brand-green/10 text-brand-green flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-brand-green mb-1">
                    Phone Support
                  </h3>
                  <div className="space-y-1">
                    <p className="text-zinc-900 font-semibold text-lg">
                      International: <a href="tel:+15194764300" className="text-brand-green hover:underline font-semibold">+1 5194764300</a>
                    </p>
                    <p className="text-zinc-900 font-semibold text-lg">
                      India Office: <a href="tel:+919995030846" className="text-brand-green hover:underline font-semibold">+91 9995030846</a>
                    </p>
                  </div>
                </div>
              </div>

              {/* Email Address */}
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-2xl bg-brand-green/10 text-brand-green flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-brand-green mb-1">
                    Email Address
                  </h3>
                  <a href="mailto:info@fruitlok.com" className="text-zinc-900 font-semibold text-xl hover:text-brand-green transition-colors">
                    info@fruitlok.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Section Image */}
          <div className="lg:col-span-6 relative h-[500px] md:h-[600px] lg:h-[650px] w-full overflow-hidden rotate-2 hover:rotate-0 transition-transform duration-300">
            <Image
              src="/contact/c1.png"
              alt="Fruitlok Flavours Facilities and Fruit Sourcing"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

        </div>
      </section>

      {/* SECTION: Google Map Location */}
      <section className="py-12 px-6 md:px-12 max-w-7xl mx-auto w-full relative z-30">
        <div className="space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-green mb-2">
              Our Location
            </p>
            <h2 className="font-flavours text-3xl md:text-4xl font-semibold text-brand-green">
              Find Us On The Map
            </h2>
          </div>

          <div className="w-full h-[380px] md:h-[480px] rounded-[2.5rem] overflow-hidden border border-zinc-200">
            <iframe
              title="Fruitlok Flavours Location Map"
              src="https://maps.google.com/maps?q=Varandarappilly%2C%20Amballur%2C%20Thrissur%2C%20Kerala%2C%20India&t=&z=13&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* SECTION 2: Contact Form (Separate section with section image, fluid design) */}
      <section className="py-16 md:py-24 bg-zinc-50/70 border-t border-zinc-100">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

            {/* Left Column: Form Section Image */}
            <div className="lg:col-span-5 order-2 lg:order-1 relative h-[500px] md:h-[620px] lg:h-[680px] w-full overflow-hidden -rotate-2 hover:rotate-0 transition-transform duration-300">
              <Image
                src="/contact/c2.png"
                alt="Fruitlok Premium Freeze-Dried Ingredients"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
            </div>

            {/* Right Column: Open Fluid Contact Form */}
            <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-green mb-2">
                  Send A Message
                </p>
                <h2 className="font-flavours text-4xl md:text-5xl font-semibold text-brand-green leading-tight mb-3">
                  Let’s Start A Conversation
                </h2>
                <p className="text-zinc-700 font-medium text-base leading-relaxed">
                  Fill out the details below and our technical sales team will contact you within 24 hours.
                </p>
              </div>

              <form className="space-y-6 pt-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-zinc-800 mb-2 uppercase tracking-wide">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="John Doe"
                      className="w-full bg-white border border-zinc-200 rounded-2xl px-5 py-3.5 text-base font-semibold text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-brand-green transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-zinc-800 mb-2 uppercase tracking-wide">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="john@company.com"
                      className="w-full bg-white border border-zinc-200 rounded-2xl px-5 py-3.5 text-base font-semibold text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-brand-green transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-zinc-800 mb-2 uppercase tracking-wide">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      className="w-full bg-white border border-zinc-200 rounded-2xl px-5 py-3.5 text-base font-semibold text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-brand-green transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-zinc-800 mb-2 uppercase tracking-wide">
                      Inquiry Type
                    </label>
                    <select className="w-full bg-white border border-zinc-200 rounded-2xl px-5 py-3.5 text-base font-semibold text-zinc-900 focus:outline-none focus:border-brand-green transition-colors">
                      <option>Request Free Samples</option>
                      <option>Wholesale & Bulk Orders</option>
                      <option>Custom Mesh & Thickness</option>
                      <option>General Question</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-zinc-800 mb-2 uppercase tracking-wide">
                    Message *
                  </label>
                  <textarea
                    rows={5}
                    required
                    placeholder="Tell us about your product needs or formulation requirements..."
                    className="w-full bg-white border border-zinc-200 rounded-2xl p-5 text-base font-semibold text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-brand-green transition-colors resize-y"
                  />
                </div>

                <div>
                  <JackfruitButton variant="filled" size="md" type="submit" textClass="font-semibold text-white">
                    Submit Message
                  </JackfruitButton>
                </div>
              </form>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Section */}
      {/* <CTASection /> */}

      {/* Wave Transition */}
      <SectionWaveDivider fill="#218018" overlap={60} />
    </main>
  );
}
