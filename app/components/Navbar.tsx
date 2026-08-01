"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/pricing", label: "Pricing" },
  { href: "/our-approach", label: "How It Works" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();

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

        {/* Nav Links */}
        <div className="flex items-center gap-8">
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
            href="/connect-playlist"
            className="text-sm font-medium tracking-wide bg-rust text-cream px-5 py-2 hover:bg-rust-mid transition-colors"
          >
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  );
}
