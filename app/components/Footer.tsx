import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-rust text-cream/70 border-t border-cream/10">
      <div className="max-w-[1200px] mx-auto px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12">
          {/* Brand Section */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-7 h-7 rounded-sm bg-cream/15 flex items-center justify-center">
                <span className="text-cream text-xs font-bold font-[var(--font-serif)] leading-none">
                  L
                </span>
              </div>
              <span className="text-lg font-semibold text-cream tracking-tight">
                Lummy
              </span>
            </div>
            <p className="text-sm text-cream/50 leading-relaxed max-w-sm">
              Discover the music you have been missing. Lummy finds songs that match your mood, not the ones you already know.
            </p>
          </div>

          {/* Product Links */}
          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold text-cream mb-4 tracking-wide">Product</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/our-approach"
                  className="text-sm text-cream/50 hover:text-cream transition-colors"
                >
                  How It Works
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="text-sm text-cream/50 hover:text-cream transition-colors"
                >
                  Pricing
                </Link>
              </li>
              <li>
                <Link
                  href="/connect-playlist"
                  className="text-sm text-cream/50 hover:text-cream transition-colors"
                >
                  Analyze Playlist
                </Link>
              </li>
              <li>
                <Link
                  href="/song-search"
                  className="text-sm text-cream/50 hover:text-cream transition-colors"
                >
                  Find a Song
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold text-cream mb-4 tracking-wide">Company</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-sm text-cream/50 hover:text-cream transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-cream/50 hover:text-cream transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-cream mb-4 tracking-wide">Legal</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/privacy"
                  className="text-sm text-cream/50 hover:text-cream transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-sm text-cream/50 hover:text-cream transition-colors"
                >
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-cream/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-cream/30">
            © 2025 Lummy. All rights reserved.
          </p>
          
        </div>
      </div>
    </footer>
  );
}
