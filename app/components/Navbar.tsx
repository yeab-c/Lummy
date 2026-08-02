"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { href: "/pricing", label: "Pricing" },
  { href: "/our-approach", label: "How It Works" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="w-full border-b border-border-light bg-cream/95 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-[1200px] mx-auto flex items-center justify-between px-6 py-5">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-sm bg-rust flex items-center justify-center">
            <span className="text-cream text-xs font-bold font-[var(--font-serif)] leading-none">
              L
            </span>
          </div>
          <span className="text-lg font-semibold tracking-tight text-black">
            Lummy
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm tracking-wide transition-colors ${
                pathname === link.href
                  ? "text-black font-medium"
                  : "text-black/55 hover:text-black"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/login?returnUrl=/connect-playlist"
            className="text-sm font-medium tracking-wide bg-rust text-cream px-5 py-2 hover:bg-rust-mid transition-colors"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 text-black"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-border-light bg-cream">
          <div className="px-6 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-sm tracking-wide transition-colors py-2 ${
                  pathname === link.href
                    ? "text-black font-medium"
                    : "text-black/55"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/login?returnUrl=/connect-playlist"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-sm font-medium tracking-wide bg-rust text-cream px-5 py-3 hover:bg-rust-mid transition-colors text-center mt-2"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
