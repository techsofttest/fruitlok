// components/ui/HeroSection.tsx
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">

      {/* Animated sky background — wide image panning right-to-left */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* We use a native <img> here so we can apply the CSS animation class freely */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/hero-section/sky-bg5.png"
          alt=""
          aria-hidden="true"
          className="animate-hero-pan h-full w-auto max-w-none object-cover"
        />
      </div>

      {/* Logo + description — top-centre */}
      <div className="absolute top-0 inset-x-0 z-20 flex flex-col items-center pt-28 px-6 text-center">
        <Image
          src="/hero-section/logo.png"
          alt="Fruitlok Flavours Logo"
          width={290}
          height={160}
          className="h-auto"
          priority
        />
        <p className="mt-4 font-flavours text-2xl md:text-3xl font-bold tracking-wide text-white max-w-[15rem]">
          Freeze-Dried Kerala Tropical Fruit Powders.
        </p>
        <p className="mt-2 font-flavours text-lg md:text-xl tracking-widest text-white/80 max-w-[12rem]">
          MRL-tested. Every lot.
        </p>
      </div>

      {/* Foreground illustration — full width, pinned to bottom */}
      <div className="absolute inset-x-0 bottom-0 z-10 w-full pointer-events-none">
        <Image
          src="/hero-section/foreground3.png"
          alt="Fruitlok tropical fruit foreground"
          width={1920}
          height={600}
          className="w-full h-auto object-cover object-bottom"
          priority
        />
      </div>

    </section>
  );
}
