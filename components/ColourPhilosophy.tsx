// Long-form standards statement — dark band
export default function ColourPhilosophy() {
  return (
    <section
      className="py-28 bg-[oklch(0.97_0.01_50)]"
      aria-labelledby="philosophy-heading"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: standards statement */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="block w-8 h-px bg-[oklch(0.55_0.18_45)]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-widest text-[oklch(0.55_0.18_45)]">
                How We Work
              </span>
            </div>
            <h2
              id="philosophy-heading"
              className="font-[family-name:var(--font-source-serif)] font-900 text-4xl md:text-5xl text-[oklch(0.10_0.01_30)] leading-tight tracking-tight mb-8"
              style={{ fontWeight: 900 }}
            >
              Colour is precise work.
              <br />
              <em className="italic">We treat it that way.</em>
            </h2>

            <div className="space-y-5 text-[oklch(0.38_0.01_30)] leading-relaxed font-[family-name:var(--font-dm-sans)]">
              <p>
                Dave started Dave&apos;s Painters in 2019 with a clear idea of what a painting job should be: done properly, from prep to final coat, with communication throughout that makes the whole experience easy on the homeowner.
              </p>
              <p>
                Seven years and nearly 50 Google reviews later, that&apos;s still what drives every project. The reviews that keep coming back say the same things: professional, precise, transformative. We&apos;re proud of the consistency.
              </p>
              <p>
                Colour selection is part of our process, not an afterthought. Dave is experienced with the kinds of contrast decisions — Snowbound walls with Tricorn Black accents, for example — that can make a room feel completely different. We talk through colour early, get it right on the sample, and then execute it properly.
              </p>
              <p>
                Prep is non-negotiable. Clients often don&apos;t see what we do before the first brushstroke, but it&apos;s where the quality is built. Surface repairs, proper priming, taping that doesn&apos;t leave marks — these are the things that separate a paint job that looks great on day one from one that looks great five years later.
              </p>
            </div>
          </div>

          {/* Right: credential pillar + stats */}
          <div className="space-y-5">
            {[
              {
                label: "Founded",
                value: "2019",
                note: "7 years serving the Niagara Region",
              },
              {
                label: "Google Reviews",
                value: "49",
                note: "4.7 average rating",
              },
              {
                label: "Service Area",
                value: "Niagara",
                note: "Thorold, St. Catharines, and surrounding communities",
              },
              {
                label: "Listed On",
                value: "HomeStars",
                note: "Verified contractor profile",
              },
              {
                label: "Team",
                value: "Dave & Marcel",
                note: "Consistent crew — same people, same standard",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-6 p-5 bg-white border border-[oklch(0.88_0.02_50)]"
              >
                <div className="shrink-0 w-24 text-xs font-semibold uppercase tracking-widest text-[oklch(0.55_0.18_45)] pt-0.5">
                  {item.label}
                </div>
                <div>
                  <div className="font-[family-name:var(--font-source-serif)] font-700 text-[oklch(0.10_0.01_30)] text-lg" style={{ fontWeight: 700 }}>
                    {item.value}
                  </div>
                  <div className="font-[family-name:var(--font-dm-sans)] text-[oklch(0.55_0.01_30)] text-sm">
                    {item.note}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
