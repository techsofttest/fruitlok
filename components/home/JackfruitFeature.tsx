import Image from "next/image";
import JackfruitButton from "@/components/ui/JackfruitButton";

export default function JackfruitFeature() {
  return (
    <section
      id="jackfruit-feature"
      className="relative w-full h-[100vh] overflow-visible"
    >
      {/* Section background image — same as AboutBanner */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/section-bg/section-bg.svg"
          alt=""
          fill
          className="object-cover object-center"
          priority
          aria-hidden="true"
        />
      </div>

      {/* Yellow colour overlay — same tint as AboutBanner */}
      {/* <div
        className="absolute inset-0 z-10"
        style={{ backgroundColor: "rgba(228, 180, 1, 0.82)" }}
      /> */}

      {/* Jackfruit PNG — left, taller than the section so it bleeds top & bottom */}
      <div
        className="absolute left-0 z-20 pointer-events-none"
        style={{ width: "42%", height: "160%", top: "-35%" }}
      >
        <Image
          src="/pngs/jack-fruit2.png"
          alt="Fresh Jackfruit"
          fill
          quality={100}
          sizes="55vw"
          className="object-contain object-left drop-shadow-2xl"
          priority
        />
      </div>

      {/* Text content — occupies the right ~55%, centred within it */}
      <div className="relative z-30 h-full flex items-center">
        {/* Spacer that pushes content past the jackfruit */}
        <div className="w-[35%] shrink-0" />

        <div className="flex-1 flex flex-col items-center text-center px-8 md:px-12">
          {/* <p className="text-sm font-bold uppercase tracking-[0.25em] text-brand-green mb-3">
            Our Hero Ingredient
          </p> */}
          <h2 className="font-flavours text-3xl md:text-4xl font-extrabold text-white leading-tight mb-8  max-w-lg">
            Harvested at peak ripeness from Kerala&apos;s tropical groves and
            freeze-dried within hours — our jackfruit powder and pieces deliver
            bold, authentic flavour with zero additives.
          </h2>
          {/* <p className="text-lg md:text-2xl font-semibold text-white/90 leading-relaxed mb-8 max-w-md">
            Harvested at peak ripeness from Kerala&apos;s tropical groves and
            freeze-dried within hours — our jackfruit powder and pieces deliver
            bold, authentic flavour with zero additives.
          </p> */}
          <JackfruitButton
            id="jackfruit-cta-btn"
            variant="filled"
            colorClass="text-brand-green"
            textClass="text-white group-hover:text-brand-green"
          >
            Explore Jackfruit Products
          </JackfruitButton>
        </div>
      </div>
    </section>
  );
}
