const testimonials = [
  {
    name: "Susan A.",
    location: "Niagara",
    service: "Full home interior",
    quote:
      "Dave and Marcel painted our home and the results were professional, precise, and truly transformative. You could feel the difference in how they approached each room — the prep, the detail on the trim, the patience. We couldn't be happier.",
    stars: 5,
  },
  {
    name: "MBM",
    location: "Niagara",
    service: "Accent wall — Snowbound/Tricorn Black",
    quote:
      "Dave painted our walls Snowbound with Tricorn Black accents. The contrast is stunning. The transformation is complete. You can tell this is a painter who takes the colour seriously, not just the coverage.",
    stars: 5,
  },
  {
    name: "Sunshine K.",
    location: "St. Catharines",
    service: "Main floor, stairs, and sunroom",
    quote:
      "Dave painted our main floor, stairs, and sunroom when we moved into our new home. His skill, detail-orientation, and hospitality made the whole process easy. We had full confidence the entire time. Highly recommend.",
    stars: 5,
  },
  {
    name: "Trevor M.",
    location: "Thorold",
    service: "Exterior painting",
    quote:
      "Hired Dave for the exterior last summer. He was thorough in the prep work — sanding, priming — everything done properly before the paint went on. The finish looks great even now going into another Niagara winter.",
    stars: 5,
  },
  {
    name: "Patricia L.",
    location: "Welland",
    service: "Interior and trim painting",
    quote:
      "What impressed me most was the trim work. The edges along the baseboards and doorframes were perfect — clean lines, no bleeding. That's where a lot of painters cut corners, and Dave doesn't. Very satisfied.",
    stars: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill="oklch(0.55 0.18 45)" aria-hidden="true">
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const hero = testimonials[1]; // MBM — strongest quote on colour
  const rest = testimonials.filter((_, i) => i !== 1);

  return (
    <section
      id="reviews"
      className="py-28 bg-[oklch(0.10_0.01_30)]"
      aria-labelledby="reviews-heading"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="block w-8 h-px bg-[oklch(0.55_0.18_45)]" aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-widest text-[oklch(0.55_0.18_45)]">
            What Clients Say
          </span>
        </div>
        <h2
          id="reviews-heading"
          className="font-[family-name:var(--font-source-serif)] font-900 text-4xl md:text-5xl text-white leading-tight tracking-tight mb-12"
          style={{ fontWeight: 900 }}
        >
          Transformative results.<br />
          <em className="italic text-[oklch(0.70_0.12_45)]">In their own words.</em>
        </h2>

        {/* Hero pull-quote — full bleed */}
        <blockquote className="mb-12 border-l-4 border-[oklch(0.55_0.18_45)] pl-8 py-4">
          <p className="font-[family-name:var(--font-source-serif)] italic text-2xl md:text-3xl text-white leading-relaxed mb-6">
            &ldquo;{hero.quote}&rdquo;
          </p>
          <footer className="flex items-center gap-3">
            <Stars count={hero.stars} />
            <span className="text-[oklch(0.55_0.01_240)] text-sm font-[family-name:var(--font-dm-sans)]">
              {hero.name} · {hero.location} · {hero.service}
            </span>
          </footer>
        </blockquote>

        {/* Named testimonial cards */}
        <div className="grid md:grid-cols-2 gap-5">
          {rest.map((t) => (
            <article key={t.name} className="border border-white/10 p-6 hover:border-[oklch(0.55_0.18_45)]/40 transition-colors">
              <Stars count={t.stars} />
              <blockquote className="mt-4 mb-5">
                <p className="font-[family-name:var(--font-dm-sans)] text-[oklch(0.75_0.01_240)] text-sm leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </blockquote>
              <footer className="text-[oklch(0.50_0.01_240)] text-xs font-[family-name:var(--font-dm-sans)]">
                <strong className="text-[oklch(0.70_0.01_240)] font-semibold">{t.name}</strong> · {t.location} · {t.service}
              </footer>
            </article>
          ))}
        </div>

        <p className="mt-10 text-center text-[oklch(0.40_0.01_240)] text-sm font-[family-name:var(--font-dm-sans)]">
          4.7 stars across 49 Google reviews · HomeStars profile · Niagara Region
        </p>
      </div>
    </section>
  );
}
