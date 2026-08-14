import Image from "next/image";

export default function AboutSourcing() {
  return (
    <section className="bg-white py-16 px-6 md:px-12 relative z-30">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 md:gap-16">
        {/* Left: Beautiful image of farming/fruit */}
        <div className="relative w-full md:w-[45%] aspect-[4/3] md:aspect-square flex-shrink-0 rotate-2 overflow-hidden">
          <Image
            src="/about-page/v-offer.png"
            alt="Fruitlok Flavours Sourcing"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 500px"
            priority
          />
        </div>

        {/* Right: Text content */}
        <div className="flex-1 text-left">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-brand-green mb-3">
            Our Sourcing
          </p>
          <h2 className="font-flavours text-4xl md:text-5xl font-extrabold text-brand-green leading-tight mb-6">
            What We Offer
          </h2>
          <p className="text-lg text-zinc-700 leading-relaxed mb-6 font-medium">
            At Fruitlok, everything begins with real fruit. We work with trusted farmers who understand their land and care for their trees. Good fruit depends on healthy soil, clean water, suitable weather, and careful farming.
          </p>
          <p className="text-lg text-zinc-700 leading-relaxed font-medium">
            We pay attention to the fruit throughout its growing journey. When harvest time arrives, the fruit is hand-picked and carefully selected for its quality, ripeness, flavour, and aroma. Only fruit that meets our quality standards is chosen.
          </p>
        </div>
      </div>
    </section>
  );
}
