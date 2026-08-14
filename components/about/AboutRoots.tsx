export default function AboutRoots() {
  return (
    <section className="bg-white py-20 px-6 md:px-12 relative z-30">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-brand-green mb-3">
            Our Roots
          </p>
          <h2 className="font-flavours text-brand-green text-5xl md:text-6xl font-extrabold tracking-tight">
            Why India?
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-6 text-lg text-zinc-700 leading-relaxed font-medium">
            <p>
              India’s tropical fruits are shaped by a unique combination of climate, landscape, and generations of farming knowledge. Southern India enjoys warm tropical weather and seasonal monsoon rains that support vibrant growth all year round.
            </p>
            <p>
              The Western Ghats mountains rise along India’s western coast, catching moisture-filled winds to create rain-rich coastal areas, cooler highlands, green valleys, and drier inland regions. Each area has its own perfect growing conditions.
            </p>
          </div>
          <div className="space-y-6 text-lg text-zinc-700 leading-relaxed font-medium">
            <p>
              This allows a wonderful diversity of mangoes, bananas, jackfruit, guava, kokum, papaya, and sapota to thrive. Every fruit has its own story, its own character, and its own unique flavours.
            </p>
            <div className="p-6 bg-brand-green/10 rounded-2xl">
              <h4 className="font-flavours text-brand-green text-2xl font-bold mb-2">Our Promise</h4>
              <p className="text-base text-brand-green font-semibold">
                We believe good products begin with good fruit. We focus on careful sourcing, thoughtful selection, and controlled processing to connect trusted Indian growers with fruit lovers worldwide.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
