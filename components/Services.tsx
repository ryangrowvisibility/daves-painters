const services = [
  {
    num: "01",
    title: "Interior Painting",
    tags: ["Walls", "Ceilings", "Trim", "Stairs"],
    description:
      "Every room painted to specification. From a single accent wall to a full-home repaint, Dave and the team work with precision — clean edges, smooth coverage, and careful prep that means no drips, no runs, no redos. Your furniture stays where it is; we protect what matters and leave rooms looking exactly the way you imagined them.",
  },
  {
    num: "02",
    title: "Exterior Painting",
    tags: ["Siding", "Trim", "Garage doors", "Fences"],
    description:
      "Curb appeal that holds up to Niagara winters. Proper exterior painting starts with prep — sanding, priming, and protecting every surface before a brush touches paint. We use coatings that last, not just ones that look good on day one. Whether it's the full exterior, a garage door refresh, or fence staining, the outcome is a property that turns heads.",
  },
  {
    num: "03",
    title: "Accent Walls",
    tags: ["Feature walls", "Bold colour", "Contrast"],
    description:
      "The right accent wall changes a room completely. Dave specialises in contrast work — the kind of Snowbound-to-Tricorn-Black transformation that clients describe as 'stunning.' We help you choose the right wall, the right colour, and execute it with crisp edges that make the whole room feel intentional. This is the service clients recommend to friends most.",
  },
  {
    num: "04",
    title: "Trim & Stair Painting",
    tags: ["Baseboards", "Railings", "Crown", "Doors"],
    description:
      "Trim work is where good painters separate from great ones. Cutting in cleanly along a baseboard or railing takes time, patience, and a steady hand. Dave treats it as the finishing work it is — and clients notice. Stairs and railings get the same care: sanded, primed, topcoated in colours that frame the space rather than competing with it.",
  },
  {
    num: "05",
    title: "Ceiling Painting",
    tags: ["Flat", "Textured", "High ceilings"],
    description:
      "Ceilings are the one surface people rarely think about until they see it done right. A freshly painted ceiling — bright, even, with no lap marks — lifts an entire room. We handle high ceilings, textured surfaces, and the kind of careful roller work that doesn't splatter the floors you just finished.",
  },
  {
    num: "06",
    title: "Commercial Painting",
    tags: ["Barbershops", "Offices", "Retail"],
    description:
      "Interior commercial painting for small businesses and professional spaces. We've painted barbershops, offices, and retail spaces where the work needs to be done on schedule and look sharp when customers walk in. Professional attitude, professional result. We work around your business hours where possible.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-28 bg-white"
      aria-labelledby="services-heading"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16 items-end">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="block w-8 h-px bg-[oklch(0.55_0.18_45)]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-widest text-[oklch(0.55_0.18_45)]">
                What We Paint
              </span>
            </div>
            <h2
              id="services-heading"
              className="font-[family-name:var(--font-source-serif)] font-900 text-4xl md:text-5xl text-[oklch(0.10_0.01_30)] leading-tight tracking-tight"
              style={{ fontWeight: 900 }}
            >
              Every surface.
              <br />
              <em className="italic text-[oklch(0.55_0.18_45)]">Done right.</em>
            </h2>
          </div>
          <p className="text-[oklch(0.42_0.01_30)] leading-relaxed text-lg max-w-lg">
            Interior, exterior, residential, commercial — Dave&apos;s Painters handles the full scope of painting work Niagara homeowners and business owners need.
          </p>
        </div>

        {/* Service articles — editorial 2-col */}
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service) => (
            <article
              key={service.title}
              className="border border-[oklch(0.88_0.02_50)] p-8 hover:border-[oklch(0.65_0.10_45)] hover:shadow-sm transition-all duration-200 group"
            >
              {/* Number + title row */}
              <div className="flex items-start gap-4 mb-4">
                <span className="font-[family-name:var(--font-source-serif)] italic text-[oklch(0.80_0.06_45)] text-3xl leading-none" aria-hidden="true">
                  {service.num}
                </span>
                <h3 className="font-[family-name:var(--font-source-serif)] font-700 text-[oklch(0.10_0.01_30)] text-xl leading-tight pt-0.5" style={{ fontWeight: 700 }}>
                  {service.title}
                </h3>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mb-5 ml-10">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2.5 py-0.5 bg-[oklch(0.97_0.01_50)] text-[oklch(0.45_0.10_45)] border border-[oklch(0.88_0.06_45)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Description */}
              <p className="font-[family-name:var(--font-dm-sans)] text-[oklch(0.42_0.01_30)] text-sm leading-relaxed">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
