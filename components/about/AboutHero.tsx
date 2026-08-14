import Image from "next/image";

export default function AboutHero() {
  return (
    <section className="relative w-full py-20 md:py-32 overflow-hidden bg-[#52a6eb]">
      {/* ── Animated sky background ── */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/hero-section/sky-bg5.png"
          alt=""
          aria-hidden="true"
          className="animate-hero-pan h-full min-w-[200%] w-[200vw] max-w-none object-cover"
        />
      </div>

      {/* Foreground Left Image */}
      <div className="absolute left-0 top-0 bottom-0 z-10 h-full w-[25%] pointer-events-none">
        <Image
          src="/about/banner-l.png"
          alt=""
          fill
          className="object-contain object-left-bottom"
          priority
        />
      </div>

      {/* Foreground Right Image */}
      <div className="absolute right-0 top-0 bottom-0 z-10 h-full w-[25%] pointer-events-none">
        <Image
          src="/about/banner-r3.png"
          alt=""
          fill
          className="object-contain object-right-bottom"
          priority
        />
      </div>

      <div className="relative z-20 max-w-5xl mx-auto px-6 text-center text-white">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-white/90 mb-4">
          Fruitlok Flavours
        </p>
        <h1 className="font-flavours text-5xl md:text-7xl font-extrabold tracking-tight mb-6 drop-shadow-sm">
          Unlock the Real Flavour
        </h1>
        <p className="text-xl md:text-2xl font-bold max-w-3xl mx-auto leading-relaxed">
          Let’s discover the remarkable flavours of tropical India.
        </p>
        {/* <p className="mt-6 text-lg md:text-xl font-medium max-w-2xl mx-auto text-white/90 leading-relaxed">
          India is home to many fruits with unique tastes, colours, aromas, and textures. Some are loved around the world. Others are still waiting to be discovered. Fruitlok brings these tropical flavours to you in a light, crisp, and easy-to-enjoy form.
        </p> */}
      </div>
    </section>
  );
}
