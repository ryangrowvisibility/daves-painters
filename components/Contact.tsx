export default function Contact() {
  return (
    <section
      id="contact"
      className="py-28 bg-white"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="block w-8 h-px bg-[oklch(0.55_0.18_45)]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-widest text-[oklch(0.55_0.18_45)]">
                Get Started
              </span>
            </div>
            <h2
              id="contact-heading"
              className="font-[family-name:var(--font-source-serif)] font-900 text-4xl md:text-5xl text-[oklch(0.10_0.01_30)] leading-tight tracking-tight mb-8"
              style={{ fontWeight: 900 }}
            >
              Ready to transform
              <br />
              <em className="italic text-[oklch(0.55_0.18_45)]">your space?</em>
            </h2>

            {/* Big phone CTA */}
            <a
              href="tel:+12896969479"
              className="block group mb-8"
              aria-label="Call Dave's Painters at 289-696-9479"
            >
              <div className="font-[family-name:var(--font-source-serif)] font-900 text-4xl md:text-5xl text-[oklch(0.10_0.01_30)] group-hover:text-[oklch(0.55_0.18_45)] transition-colors duration-200" style={{ fontWeight: 900 }}>
                289-696-9479
              </div>
              <div className="text-[oklch(0.55_0.01_30)] text-sm font-[family-name:var(--font-dm-sans)] mt-1">
                Mon–Sat, 9am–5pm
              </div>
            </a>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-5 h-5 text-[oklch(0.55_0.18_45)] mt-0.5" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-[oklch(0.10_0.01_30)] text-sm font-[family-name:var(--font-dm-sans)]">27 King St, Thorold, ON L2V 3T6</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-5 h-5 text-[oklch(0.55_0.18_45)] mt-0.5" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/>
                  </svg>
                </div>
                <div className="font-[family-name:var(--font-dm-sans)] text-sm text-[oklch(0.42_0.01_30)]">
                  Monday–Saturday, 9:00am–5:00pm<br />Sunday: Closed
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-5 h-5 text-[oklch(0.55_0.18_45)] mt-0.5" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
                  </svg>
                </div>
                <a
                  href="https://www.facebook.com/davespainters/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[oklch(0.42_0.01_30)] hover:text-[oklch(0.55_0.18_45)] transition-colors font-[family-name:var(--font-dm-sans)]"
                >
                  facebook.com/davespainters
                </a>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className="bg-[oklch(0.97_0.01_50)] border border-[oklch(0.88_0.02_50)] p-8">
            <h3 className="font-[family-name:var(--font-source-serif)] font-700 text-[oklch(0.10_0.01_30)] text-xl mb-6" style={{ fontWeight: 700 }}>
              Request a Free Quote
            </h3>
            <form
              action="mailto:davespainters905@gmail.com"
              method="get"
              encType="text/plain"
              className="space-y-4"
              aria-label="Quote request form"
            >
              <div>
                <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-[oklch(0.45_0.01_30)] mb-1.5">
                  Name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Jane Smith"
                  className="w-full border border-[oklch(0.82_0.02_50)] bg-white px-4 py-3 text-[oklch(0.10_0.01_30)] placeholder-[oklch(0.70_0.01_30)] text-sm focus:outline-none focus:ring-2 focus:ring-[oklch(0.55_0.18_45)]/40 transition-shadow"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wider text-[oklch(0.45_0.01_30)] mb-1.5">
                  Phone <span aria-hidden="true">*</span>
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="289-555-0000"
                  className="w-full border border-[oklch(0.82_0.02_50)] bg-white px-4 py-3 text-[oklch(0.10_0.01_30)] placeholder-[oklch(0.70_0.01_30)] text-sm focus:outline-none focus:ring-2 focus:ring-[oklch(0.55_0.18_45)]/40 transition-shadow"
                />
              </div>
              <div>
                <label htmlFor="project" className="block text-xs font-semibold uppercase tracking-wider text-[oklch(0.45_0.01_30)] mb-1.5">
                  Project Type
                </label>
                <select
                  id="project"
                  name="project"
                  className="w-full border border-[oklch(0.82_0.02_50)] bg-white px-4 py-3 text-[oklch(0.10_0.01_30)] text-sm focus:outline-none focus:ring-2 focus:ring-[oklch(0.55_0.18_45)]/40 transition-shadow"
                >
                  <option value="">Select...</option>
                  <option value="interior">Interior Painting</option>
                  <option value="exterior">Exterior Painting</option>
                  <option value="accent">Accent Wall</option>
                  <option value="trim">Trim &amp; Stair Work</option>
                  <option value="ceiling">Ceiling Painting</option>
                  <option value="commercial">Commercial</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-[oklch(0.45_0.01_30)] mb-1.5">
                  Details
                </label>
                <textarea
                  id="message"
                  name="body"
                  rows={3}
                  placeholder="Tell us about your project..."
                  className="w-full border border-[oklch(0.82_0.02_50)] bg-white px-4 py-3 text-[oklch(0.10_0.01_30)] placeholder-[oklch(0.70_0.01_30)] text-sm focus:outline-none focus:ring-2 focus:ring-[oklch(0.55_0.18_45)]/40 transition-shadow resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-[oklch(0.55_0.18_45)] text-white font-semibold font-[family-name:var(--font-dm-sans)] text-sm tracking-wide transition-all duration-150 hover:bg-[oklch(0.45_0.18_45)] active:scale-[0.97]"
              >
                Request Free Quote
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
