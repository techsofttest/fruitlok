// components/home/CTASection.tsx
// Call-To-Action (CTA) section using the local cta.png background image.
// Only contains the heading title and the filled JackfruitButton.
import Image from "next/image";
import JackfruitButton from "@/components/ui/JackfruitButton";

export default function CTASection() {
  return (
    <section
      id="cta"
      className="relative w-full h-[80vh] overflow-hidden flex items-start justify-center"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/cta/cta3.png"
          alt="Partner with Fruitlok"
          fill
          className="object-cover object-center"
          priority
        />
      </div>

      {/* Dark overlay for text readability */}
      {/* <div className="absolute inset-0 z-10 bg-zinc-950/40" /> */}

      {/* Title & Button Content */}
      <div className="relative z-20 text-center px-6 max-w-4xl flex flex-col items-center gap-8">
        <h2 className="font-flavours text-4xl md:text-5xl font-extrabold text-brand-green leading-tight">
          Looking for Premium <br /> Tropical Fruit Ingredients?
        </h2>

        <JackfruitButton
          id="cta-button"
          variant="filled"
          colorClass="text-brand-green"
          textClass="text-white group-hover:text-brand-green"
        >
          Get in Touch
        </JackfruitButton>
      </div>
    </section>
  );
}
