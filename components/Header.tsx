"use client";

import { useState, useEffect } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/96 backdrop-blur-md border-b border-gray-100 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Wordmark */}
        <a
          href="#"
          className="font-[family-name:var(--font-source-serif)] font-900 text-xl text-[oklch(0.10_0.01_30)] tracking-tight italic"
          style={{ fontWeight: 900 }}
          aria-label="Dave's Painters home"
        >
          Dave&apos;s Painters
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {[
            { href: "#services", label: "Services" },
            { href: "#process", label: "How It Works" },
            { href: "#reviews", label: "Reviews" },
            { href: "#faq", label: "FAQ" },
            { href: "#contact", label: "Contact" },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[oklch(0.45_0.01_30)] hover:text-[oklch(0.10_0.01_30)] transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="tel:+12896969479"
          className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-[oklch(0.10_0.01_30)] text-white text-sm font-semibold font-[family-name:var(--font-dm-sans)] transition-all duration-150 hover:bg-[oklch(0.20_0.01_30)] active:scale-[0.97]"
        >
          289-696-9479
        </a>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 text-[oklch(0.30_0.01_30)] hover:bg-gray-100 rounded transition-colors"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {menuOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </>
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
              </>
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 px-6 pb-6">
          <nav className="flex flex-col gap-4" aria-label="Mobile navigation">
            {[
              { href: "#services", label: "Services" },
              { href: "#process", label: "How It Works" },
              { href: "#reviews", label: "Reviews" },
              { href: "#faq", label: "FAQ" },
              { href: "#contact", label: "Contact" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-base font-medium text-[oklch(0.35_0.01_30)] py-1"
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:+12896969479"
              className="px-5 py-3 bg-[oklch(0.10_0.01_30)] text-white text-sm font-semibold text-center rounded-sm mt-2"
            >
              Call 289-696-9479
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
