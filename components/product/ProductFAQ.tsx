export default function ProductFAQ() {
  return (
    <div className="my-24 max-w-4xl mx-auto px-6 space-y-6">
      <h2 className="font-flavours text-3xl md:text-4xl font-extrabold text-center text-brand-green mb-8">
        Frequently Asked Questions
      </h2>
      <div className="space-y-4">
        <div className="bg-zinc-50 p-6 rounded-3xl border border-zinc-100">
          <h4 className="font-flavours text-xl font-extrabold text-brand-green mb-2">How are the fruits processed?</h4>
          <p className="text-zinc-700 font-semibold">
            We freeze the fruits within hours of harvest to lock in the nutrients and structure. Then, we apply gently controlled vacuum drying at low temperatures to extract moisture, preserving full flavour and aroma.
          </p>
        </div>
        <div className="bg-zinc-50 p-6 rounded-3xl border border-zinc-100">
          <h4 className="font-flavours text-xl font-extrabold text-brand-green mb-2">Do you add sugar or preservatives?</h4>
          <p className="text-zinc-700 font-semibold">
            No. Our products are 100% natural fruit with zero additives, added sugar, or preservatives. The sweetness is entirely organic and naturally concentrated.
          </p>
        </div>
        <div className="bg-zinc-50 p-6 rounded-3xl border border-zinc-100">
          <h4 className="font-flavours text-xl font-extrabold text-brand-green mb-2">Can we get custom slice thicknesses or powder meshes?</h4>
          <p className="text-zinc-700 font-semibold">
            Yes, for bulk orders we can customize mesh size and cut shapes to match your formulation requirements. Contact our sales team for support.
          </p>
        </div>
      </div>
    </div>
  );
}
