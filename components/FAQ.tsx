"use client";

import { useState } from "react";

const faqs = [
  {
    q: "What areas do you serve?",
    a: "Dave's Painters serves Thorold, St. Catharines, and the broader Niagara Region. Not sure if we cover your area? Give us a call at 289-696-9479 and we'll tell you right away.",
  },
  {
    q: "Do you do both interior and exterior painting?",
    a: "Yes. We handle full interior repaintings, single-room work, accent walls, trim, ceilings, stairs, and railings. On the exterior, we paint siding, trim, garage doors, and fences. We also do commercial interiors for small businesses.",
  },
  {
    q: "How do you handle colour selection?",
    a: "We discuss colour as part of the initial consult. We'll talk about finishes, undertones, and how your existing elements (floors, cabinets, lighting) will interact with the colours you're considering. We can work from your colour choices or help you think through the decision.",
  },
  {
    q: "Do you move and protect furniture?",
    a: "Yes. We protect floors and furniture before we start. For larger pieces we'll discuss the best approach at the consult. We don't paint around things — we paint right.",
  },
  {
    q: "Do you charge for quotes?",
    a: "No. We visit, look at the project, and give you a clear quote at no charge. No obligation to book after.",
  },
  {
    q: "What's included in surface prep?",
    a: "Prep includes filling holes and cracks, light sanding of rough areas, taping edges, and priming where needed. The specific prep depends on the surface condition — we assess this at the consult and tell you exactly what will be done.",
  },
  {
    q: "Are you available on weekends?",
    a: "Dave's Painters is available Monday through Saturday, 9am–5pm. We're closed Sunday. Weekend availability varies by season, so it's worth booking a few days ahead during busy periods.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="py-28 bg-white"
      aria-labelledby="faq-heading"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-3 gap-16">
          {/* Left */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="block w-8 h-px bg-[oklch(0.55_0.18_45)]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-widest text-[oklch(0.55_0.18_45)]">
                Questions
              </span>
            </div>
            <h2
              id="faq-heading"
              className="font-[family-name:var(--font-source-serif)] font-900 text-4xl text-[oklch(0.10_0.01_30)] leading-tight tracking-tight mb-6"
              style={{ fontWeight: 900 }}
            >
              Before you call.
            </h2>
            <p className="font-[family-name:var(--font-dm-sans)] text-[oklch(0.55_0.01_30)] text-sm leading-relaxed mb-8">
              Still have questions? We&apos;re straightforward on the phone. Call Dave directly.
            </p>
            <a
              href="tel:+12896969479"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[oklch(0.10_0.01_30)] text-white font-semibold font-[family-name:var(--font-dm-sans)] text-sm transition-all duration-150 hover:bg-[oklch(0.20_0.01_30)] active:scale-[0.97]"
            >
              289-696-9479
            </a>
          </div>

          {/* Right: accordion */}
          <div className="lg:col-span-2 space-y-2">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="border border-[oklch(0.88_0.02_50)]"
              >
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 p-5 text-left"
                  aria-expanded={open === i}
                  aria-controls={`faq-${i}`}
                >
                  <span className="font-[family-name:var(--font-source-serif)] font-600 text-[oklch(0.10_0.01_30)] text-sm" style={{ fontWeight: 600 }}>
                    {faq.q}
                  </span>
                  <span
                    className={`shrink-0 text-[oklch(0.55_0.18_45)] transition-transform duration-200 ${open === i ? "rotate-45" : ""}`}
                    aria-hidden="true"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                    </svg>
                  </span>
                </button>
                <div
                  id={`faq-${i}`}
                  className={`overflow-hidden transition-all duration-200 ${open === i ? "max-h-48" : "max-h-0"}`}
                >
                  <p className="px-5 pb-5 font-[family-name:var(--font-dm-sans)] text-[oklch(0.42_0.01_30)] text-sm leading-relaxed border-t border-[oklch(0.93_0.01_50)] pt-4">
                    {faq.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
