export default function ReviewStrip() {
  return (
    <section className="bg-[oklch(0.55_0.18_45)] py-8" aria-label="Rating summary">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-white">
          {/* Stars */}
          <div className="flex items-center gap-3">
            <div className="flex gap-1" aria-label="4.7 out of 5 stars">
              {[0, 1, 2, 3, 4].map((i) => (
                <svg key={i} width="20" height="20" viewBox="0 0 24 24" fill="white" aria-hidden="true">
                  <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
                </svg>
              ))}
            </div>
            <span className="font-[family-name:var(--font-source-serif)] font-700 text-2xl" style={{ fontWeight: 700 }}>4.7</span>
            <span className="text-orange-100 text-sm">/ 5.0</span>
          </div>

          <div className="hidden md:block w-px h-8 bg-white/20" aria-hidden="true" />

          <div className="text-center">
            <span className="font-[family-name:var(--font-source-serif)] font-700 text-2xl" style={{ fontWeight: 700 }}>49</span>
            <span className="text-orange-100 text-sm ml-2">Google reviews</span>
          </div>

          <div className="hidden md:block w-px h-8 bg-white/20" aria-hidden="true" />

          <div className="text-center">
            <span className="font-[family-name:var(--font-dm-sans)] font-semibold text-sm">
              Niagara Region&apos;s trusted painting team &mdash; since 2019
            </span>
          </div>

          <div className="hidden md:block w-px h-8 bg-white/20" aria-hidden="true" />

          <a
            href="tel:+12896969479"
            className="px-6 py-2.5 bg-white text-[oklch(0.55_0.18_45)] font-semibold font-[family-name:var(--font-dm-sans)] text-sm transition-all duration-150 hover:bg-orange-50 active:scale-[0.97]"
          >
            289-696-9479
          </a>
        </div>
      </div>
    </section>
  );
}
