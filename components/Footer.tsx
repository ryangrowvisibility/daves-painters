export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-[oklch(0.10_0.01_30)] border-t border-white/5 py-12" role="contentinfo">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <div className="font-[family-name:var(--font-source-serif)] italic font-900 text-white text-xl mb-2" style={{ fontWeight: 900 }}>
              Dave&apos;s Painters
            </div>
            <p className="text-gray-500 text-sm max-w-xs font-[family-name:var(--font-dm-sans)]">
              Professional painting across the Niagara Region since 2019.
            </p>
          </div>
          <nav className="flex flex-wrap gap-6" aria-label="Footer navigation">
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
                className="text-sm text-gray-500 hover:text-[oklch(0.70_0.12_45)] transition-colors font-[family-name:var(--font-dm-sans)]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="tel:+12896969479"
            className="font-[family-name:var(--font-source-serif)] font-700 text-[oklch(0.55_0.18_45)] text-xl hover:text-[oklch(0.70_0.18_45)] transition-colors"
            style={{ fontWeight: 700 }}
          >
            289-696-9479
          </a>
        </div>
        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col md:flex-row justify-between gap-3">
          <p className="text-gray-600 text-xs font-[family-name:var(--font-dm-sans)]">
            &copy; {year} Dave&apos;s Painters. 27 King St, Thorold, ON L2V 3T6
          </p>
          <a
            href="https://www.facebook.com/davespainters/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-gray-600 hover:text-[oklch(0.55_0.18_45)] transition-colors font-[family-name:var(--font-dm-sans)]"
          >
            Facebook
          </a>
        </div>
      </div>
    </footer>
  );
}
