import Link from "next/link";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/pricing", label: "Pricing" },
  { href: "/our-approach", label: "How It Works" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="bg-rust text-cream/70">
      <div className="max-w-[1200px] mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row justify-between items-start gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-6 h-6 rounded-sm bg-cream/15 flex items-center justify-center">
                <span className="text-cream text-[10px] font-bold font-[var(--font-serif)] leading-none">
                  L
                </span>
              </div>
              <span className="text-base font-semibold text-cream tracking-tight">
                Lummy
              </span>
            </div>
            <p className="text-sm text-cream/45 max-w-[260px] leading-relaxed">
              Discover the music you have been missing.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-x-10 gap-y-3">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-cream/50 hover:text-cream transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-14 pt-6 border-t border-cream/10">
          <p className="text-xs text-cream/30">
            2025 Lummy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
