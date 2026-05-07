const steps = [
  {
    num: "1",
    title: "First Call",
    description:
      "Tell us what you're painting — the room, the surface, the colour direction if you have one, and roughly when you need it done. We're straightforward on the phone.",
  },
  {
    num: "2",
    title: "On-Site Consult",
    description:
      "We visit, look at the surfaces, and give you an honest assessment and quote. No pressure — just clear information so you can make a good decision.",
  },
  {
    num: "3",
    title: "Colour & Prep Planning",
    description:
      "We discuss colours, finishes, and any repairs needed before paint goes on. Prep is half the job. We don't skip it.",
  },
  {
    num: "4",
    title: "Surface Prep",
    description:
      "Furniture protected, surfaces patched, edges taped, and primer applied where needed. The paint goes on a surface that's ready — not one that just looks ready.",
  },
  {
    num: "5",
    title: "Painting",
    description:
      "Dave and the team work through the scope carefully and completely. We don't rush at the end. Every edge gets cut in, every wall gets full coverage.",
  },
  {
    num: "6",
    title: "Final Walk-Through",
    description:
      "We walk the job with you before we pack up. If anything needs touching up, we do it on the spot. You get the result you were promised.",
  },
];

export default function Process() {
  return (
    <section
      id="process"
      className="py-28 bg-[oklch(0.97_0.01_50)]"
      aria-labelledby="process-heading"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="block w-8 h-px bg-[oklch(0.55_0.18_45)]" aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-widest text-[oklch(0.55_0.18_45)]">
            The Process
          </span>
        </div>
        <h2
          id="process-heading"
          className="font-[family-name:var(--font-source-serif)] font-900 text-4xl md:text-5xl text-[oklch(0.10_0.01_30)] leading-tight tracking-tight mb-4"
          style={{ fontWeight: 900 }}
        >
          Six steps from first call<br />to finished room.
        </h2>
        <p className="text-[oklch(0.42_0.01_30)] text-lg leading-relaxed mb-16 max-w-xl">
          No guesswork. No scope creep. Clear at every stage.
        </p>

        {/* Steps — two column list */}
        <div className="grid md:grid-cols-2 gap-x-16 gap-y-10">
          {steps.map((step) => (
            <div key={step.num} className="flex gap-6">
              <div
                className="shrink-0 w-10 h-10 flex items-center justify-center border-2 border-[oklch(0.55_0.18_45)] text-[oklch(0.55_0.18_45)] font-[family-name:var(--font-source-serif)] font-700 text-lg"
                aria-hidden="true"
                style={{ fontWeight: 700 }}
              >
                {step.num}
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-source-serif)] font-700 text-[oklch(0.10_0.01_30)] text-lg mb-2" style={{ fontWeight: 700 }}>
                  {step.title}
                </h3>
                <p className="font-[family-name:var(--font-dm-sans)] text-[oklch(0.42_0.01_30)] text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA bar */}
        <div className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-[oklch(0.85_0.02_50)] pt-10">
          <p className="font-[family-name:var(--font-source-serif)] italic text-xl text-[oklch(0.25_0.01_30)]">
            &ldquo;Skill, detail, and hospitality — every step.&rdquo;
          </p>
          <a
            href="tel:+12896969479"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-[oklch(0.10_0.01_30)] text-white font-semibold font-[family-name:var(--font-dm-sans)] text-sm whitespace-nowrap transition-all duration-150 hover:bg-[oklch(0.20_0.01_30)] active:scale-[0.97]"
          >
            Call 289-696-9479
          </a>
        </div>
      </div>
    </section>
  );
}
