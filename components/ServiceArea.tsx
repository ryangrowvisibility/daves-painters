export default function ServiceArea() {
  return (
    <section className="py-20 bg-[oklch(0.97_0.01_50)]" aria-labelledby="area-heading">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="block w-8 h-px bg-[oklch(0.55_0.18_45)]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-widest text-[oklch(0.55_0.18_45)]">
                Service Area
              </span>
            </div>
            <h2
              id="area-heading"
              className="font-[family-name:var(--font-source-serif)] font-900 text-4xl text-[oklch(0.10_0.01_30)] leading-tight tracking-tight mb-6"
              style={{ fontWeight: 900 }}
            >
              Niagara Region
            </h2>
            <div className="space-y-2 font-[family-name:var(--font-dm-sans)]">
              {["Thorold", "St. Catharines", "Welland", "Niagara Falls", "Grimsby", "Lincoln", "Pelham", "Fort Erie"].map((city) => (
                <div key={city} className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[oklch(0.55_0.18_45)]" aria-hidden="true" />
                  <span className="text-[oklch(0.35_0.01_30)] text-sm">{city}</span>
                </div>
              ))}
            </div>
            <p className="mt-6 text-[oklch(0.55_0.01_30)] text-sm font-[family-name:var(--font-dm-sans)]">
              Not on the list? Call us at 289-696-9479 — we may still be able to help.
            </p>
          </div>

          {/* Map */}
          <div className="rounded-none overflow-hidden border border-[oklch(0.85_0.02_50)] shadow-sm h-72">
            <iframe
              title="Dave's Painters location in Thorold, ON"
              src="https://maps.google.com/maps?q=27+King+St+Thorold+ON&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              aria-label="Map showing Dave's Painters location in Thorold, Ontario"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
