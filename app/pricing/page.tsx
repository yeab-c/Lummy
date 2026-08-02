import { Metadata } from "next";
import { Button } from "@/app/components/Button";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple pricing for music discovery. Start free, upgrade when you need more.",
};

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Try Lummy with no commitment.",
    features: [
      "1 playlist generation",
      "3 single song searches",
      "Basic recommendations",
      "Standard processing",
    ],
    cta: "Get started free",
    href: "/connect-playlist",
    featured: false,
  },
  {
    name: "Basic",
    price: "$2",
    period: "/month",
    description: "For regular listeners who want more.",
    features: [
      "4 playlist generations per month",
      "10 single song searches per month",
      "Higher quality recommendations",
      "Save and export playlists",
      "Faster processing",
    ],
    cta: "Start with Basic",
    href: "/connect-playlist",
    featured: true,
  },
  {
    name: "Premium",
    price: "$7",
    period: "/month",
    description: "Unlimited discovery, no restrictions.",
    features: [
      "Unlimited playlist generations",
      "Unlimited single song searches",
      "Highest quality recommendations",
      "Save, export, and share playlists",
      "Priority processing",
      "Early access to new features",
    ],
    cta: "Go Premium",
    href: "/connect-playlist",
    featured: false,
  },
];

export default function PricingPage() {
  return (
    <main>
      {/* Header */}
      <section className="section-dark py-16 md:py-20 lg:py-28 px-6">
        <div className="max-w-[1200px] mx-auto text-center">
          <h1 className="text-cream mb-4 text-3xl md:text-4xl lg:text-5xl">Simple, honest pricing</h1>
          <p className="text-cream/70 text-base md:text-lg max-w-xl mx-auto">
            Start discovering new music for free. Upgrade only when you want
            more.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="section-light py-16 md:py-20 lg:py-28 px-6">
        <div className="max-w-[1000px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`flex flex-col p-8 border transition-all ${
                  plan.featured
                    ? "border-accent bg-white shadow-[0_2px_24px_rgba(196,149,106,0.12)] relative"
                    : "border-border-light bg-white/60"
                }`}
              >
                {plan.featured && (
                  <span className="absolute -top-3 left-8 bg-accent text-cream text-xs font-semibold tracking-wider uppercase px-3 py-1">
                    Popular
                  </span>
                )}

                <h3 className="text-lg font-semibold text-black mb-1 !font-[var(--font-sans)]">
                  {plan.name}
                </h3>
                <p className="text-sm text-black/50 mb-6">{plan.description}</p>

                <div className="mb-8">
                  <span className="text-4xl font-bold text-black tracking-tight">
                    {plan.price}
                  </span>
                  <span className="text-sm text-black/45 ml-1">
                    {plan.period}
                  </span>
                </div>

                <ul className="flex-1 space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-black/70"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        className="shrink-0 mt-0.5"
                      >
                        <path
                          d="M3.5 8.5L6.5 11.5L12.5 4.5"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  variant={plan.featured ? "primary" : "secondary"}
                  href={`/login?returnUrl=${encodeURIComponent(plan.href)}`}
                  className="w-full justify-center"
                >
                  {plan.cta}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ / Bottom note */}
      <section className="section-cream py-16 px-6">
        <div className="max-w-[600px] mx-auto text-center">
          <h2 className="text-2xl mb-4">No surprises</h2>
          <p className="text-black/60 leading-relaxed">
            Cancel anytime. No contracts, no hidden fees. Your free tier never
            expires. If you run out of generations, you can upgrade
            mid-month and the new limits apply immediately.
          </p>
        </div>
      </section>
    </main>
  );
}
