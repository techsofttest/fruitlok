import Image from "next/image";

export default function AboutProcess() {
  return (
    <section className="bg-white py-16 px-6 md:px-12 relative z-30">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row-reverse items-center gap-12 md:gap-16">
        {/* Right: Another beautiful image */}
        <div className="relative w-full md:w-[45%] aspect-[4/3] md:aspect-square flex-shrink-0 -rotate-2 overflow-hidden">
          <Image
            src="/about-page/process.png"
            alt="Freeze-Drying Sourcing"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 500px"
          />
        </div>

        {/* Left: Text content */}
        <div className="flex-1 text-left">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-brand-green mb-3">
            Our Process
          </p>
          <h2 className="font-flavours text-4xl md:text-5xl font-extrabold text-brand-green leading-tight mb-6">
            Discover Fruitlok
          </h2>
          <p className="text-lg text-zinc-700 leading-relaxed mb-6 font-medium">
            Fruitlok is made only from real fruit. Its sweetness comes naturally from the fruit itself. We use carefully controlled freeze-drying technology to gently remove moisture. First, the fruit is frozen. Its water is then removed under vacuum at a low temperature.
          </p>
          <p className="text-lg text-zinc-700 leading-relaxed font-medium">
            This process helps protect the qualities that make each fruit special—retaining natural flavour, aroma, colour, shape, and nutrients. Removing the water gives a light, crisp texture, making it easy to store and enjoy anywhere without artificial flavours or added preservatives.
          </p>
        </div>
      </div>
    </section>
  );
}
