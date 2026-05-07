export default function Hero() {
  return (
    <section
      className="relative min-h-[100dvh] flex items-center bg-white pt-20 pb-24 overflow-hidden"
      aria-label="Hero"
    >
      {/* Decorative warm band */}
      <div
        className="absolute right-0 top-0 bottom-0 w-1/3 bg-[oklch(0.97_0.01_50)]"
        aria-hidden="true"
      />
      <div
        className="absolute right-[33%] top-0 bottom-0 w-px bg-[oklch(0.88_0.02_50)]"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-5 gap-0 items-center">
          {/* Left: 3/5 width — editorial content */}
          <div className="lg:col-span-3 lg:pr-16">
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-10 animate-fade-in">
              <span className="block w-8 h-px bg-[oklch(0.55_0.18_45)]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-widest text-[oklch(0.55_0.18_45)]">
                Niagara Region · Since 2019
              </span>
            </div>

            {/* Big editorial headline */}
            <h1
              className="font-[family-name:var(--font-source-serif)] font-900 text-5xl md:text-6xl lg:text-7xl text-[oklch(0.10_0.01_30)] leading-[1.05] tracking-tight mb-8 animate-fade-up"
              style={{ fontWeight: 900 }}
            >
              Paint done
              <br />
              <em className="italic text-[oklch(0.55_0.18_45)]">precisely.</em>
              <br />
              Dave&apos;s Painters.
            </h1>

            <p
              className="font-[family-name:var(--font-dm-sans)] text-lg text-[oklch(0.40_0.01_30)] leading-relaxed mb-10 max-w-lg animate-fade-up delay-100"
            >
              Interior, exterior, accent walls, trim — every surface painted with the care and precision that transforms a house into a home you&apos;re proud of. Serving Thorold, St. Catharines, and the wider Niagara Region.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-up delay-200">
              <a
                href="tel:+12896969479"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[oklch(0.10_0.01_30)] text-white font-semibold font-[family-name:var(--font-dm-sans)] text-sm tracking-wide transition-all duration-150 hover:bg-[oklch(0.20_0.01_30)] active:scale-[0.97]"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.22 1.18 2 2 0 012.18 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.18 6.18l1.28-1.28a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                </svg>
                Call 289-696-9479
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-[oklch(0.75_0.01_30)] text-[oklch(0.25_0.01_30)] font-semibold font-[family-name:var(--font-dm-sans)] text-sm tracking-wide transition-all duration-200 hover:border-[oklch(0.10_0.01_30)] hover:bg-[oklch(0.97_0.01_50)] active:scale-[0.97]"
              >
                See Our Services
              </a>
            </div>

            {/* Hours note */}
            <p className="mt-8 text-sm text-[oklch(0.55_0.01_30)] animate-fade-in delay-300">
              Mon–Sat 9am–5pm &mdash; Sunday closed
            </p>
          </div>

          {/* Right: 2/5 — trust signals on warm background */}
          <div className="hidden lg:flex lg:col-span-2 flex-col gap-6 pl-8 py-8">
            {/* Rating card */}
            <div className="bg-white border border-[oklch(0.88_0.02_50)] p-6">
              <div className="flex items-center gap-1.5 mb-2" aria-label="4.7 out of 5 stars">
                {[0, 1, 2, 3, 4].map((i) => (
                  <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="oklch(0.55 0.18 45)" aria-hidden="true">
                    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
                  </svg>
                ))}
              </div>
              <div className="font-[family-name:var(--font-source-serif)] font-700 text-3xl text-[oklch(0.10_0.01_30)]" style={{ fontWeight: 700 }}>4.7 / 5.0</div>
              <div className="text-sm text-[oklch(0.55_0.01_30)] mt-1">49 Google reviews</div>
            </div>

            {/* Since card */}
            <div className="bg-[oklch(0.10_0.01_30)] p-6 text-white">
              <div className="font-[family-name:var(--font-source-serif)] italic text-4xl font-400 mb-1" style={{ fontWeight: 400 }}>
                Since
              </div>
              <div className="font-[family-name:var(--font-source-serif)] font-900 text-5xl" style={{ fontWeight: 900 }}>2019</div>
              <div className="text-gray-400 text-sm mt-2">7 years of precise work</div>
            </div>

            {/* Area card */}
            <div className="bg-white border border-[oklch(0.88_0.02_50)] p-6">
              <div className="text-xs font-semibold uppercase tracking-widest text-[oklch(0.55_0.18_45)] mb-2">Service Area</div>
              <div className="font-[family-name:var(--font-source-serif)] font-700 text-lg text-[oklch(0.10_0.01_30)] leading-tight" style={{ fontWeight: 700 }}>
                Thorold<br />St. Catharines<br />Niagara Region
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
