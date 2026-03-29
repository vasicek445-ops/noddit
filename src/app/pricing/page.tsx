import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ceník — Noddit",
  description: "Vyberte si plán, který odpovídá vašemu obsahu. Od 3 bezplatných kreditů po 120 Reels měsíčně.",
};

const plans = [
  {
    name: "Free",
    price: "0",
    credits: 3,
    reels: "~3",
    popular: false,
    features: [
      "3 kredity na začátek",
      "AI analýza videa",
      "Schvalování momentů",
      "Základní efekty",
      "Export MP4",
    ],
    cta: "Začít zdarma",
  },
  {
    name: "Starter",
    price: "9.99",
    credits: 10,
    reels: "~10",
    popular: false,
    features: [
      "10 kreditů / měsíc",
      "AI analýza videa",
      "Schvalování momentů",
      "Všechny efekty",
      "Export MP4",
      "Instagram publikace",
      "Rollover kreditů (2 měsíce)",
    ],
    cta: "Vybrat Starter",
  },
  {
    name: "Creator",
    price: "24.99",
    credits: 40,
    reels: "~40",
    popular: true,
    features: [
      "40 kreditů / měsíc",
      "AI analýza videa",
      "Schvalování momentů",
      "Všechny efekty + prémiové",
      "Export MP4",
      "Instagram publikace",
      "Plánování příspěvků",
      "Rollover kreditů (2 měsíce)",
      "Prioritní zpracování",
    ],
    cta: "Vybrat Creator",
  },
  {
    name: "Business",
    price: "59.99",
    credits: 120,
    reels: "~120",
    popular: false,
    features: [
      "120 kreditů / měsíc",
      "AI analýza videa",
      "Schvalování momentů",
      "Všechny efekty + prémiové",
      "Export MP4",
      "Instagram publikace",
      "Plánování příspěvků",
      "Rollover kreditů (2 měsíce)",
      "Prioritní zpracování",
      "Vlastní styly a presety",
      "Hromadné zpracování",
    ],
    cta: "Vybrat Business",
  },
];

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] px-4 py-16 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mx-auto max-w-4xl text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Jednoduchý ceník
        </h1>
        <p className="mt-4 text-lg text-[#888]">
          Vyberte si plán podle počtu Reels, které potřebujete měsíčně.
          <br />
          Žádné skryté poplatky. Zrušte kdykoliv.
        </p>
      </div>

      {/* Plan Grid */}
      <div className="mx-auto max-w-7xl grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`relative flex flex-col rounded-2xl p-6 ${
              plan.popular
                ? "bg-[#141414] ring-2 ring-[#ff4d1a]"
                : "bg-[#141414] ring-1 ring-white/10"
            }`}
          >
            {/* Popular Badge */}
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="inline-block rounded-full bg-[#ff4d1a] px-4 py-1 text-xs font-semibold text-white uppercase tracking-wide">
                  Nejoblíbenější
                </span>
              </div>
            )}

            {/* Plan Name */}
            <h2 className="text-lg font-semibold text-white">{plan.name}</h2>

            {/* Price */}
            <div className="mt-4 flex items-baseline gap-1">
              <span className="text-4xl font-bold text-white">
                €{plan.price}
              </span>
              {plan.price !== "0" && (
                <span className="text-sm text-[#888]">/měsíc</span>
              )}
            </div>

            {/* Credits & Reels */}
            <div className="mt-3 space-y-1">
              <p className="text-sm text-[#888]">
                <span className="font-medium text-white">{plan.credits}</span>{" "}
                kreditů
              </p>
              <p className="text-sm text-[#888]">
                {plan.reels} Reels / měsíc
              </p>
            </div>

            {/* Divider */}
            <div className="my-6 h-px bg-white/10" />

            {/* Features */}
            <ul className="flex-1 space-y-3">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm">
                  <svg
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#ff4d1a]"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2.5}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.5 12.75l6 6 9-13.5"
                    />
                  </svg>
                  <span className="text-[#ccc]">{feature}</span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <button
              className={`mt-8 w-full rounded-lg py-3 px-4 text-sm font-semibold transition-colors ${
                plan.popular
                  ? "bg-[#ff4d1a] text-white hover:bg-[#e6441a]"
                  : "bg-white/10 text-white hover:bg-white/15"
              }`}
            >
              {plan.cta}
            </button>
          </div>
        ))}
      </div>

      {/* Credit Logic */}
      <div className="mx-auto mt-16 max-w-3xl">
        <div className="rounded-2xl bg-[#141414] ring-1 ring-white/10 p-8">
          <h3 className="text-xl font-semibold text-white mb-4">
            Jak fungují kredity?
          </h3>
          <div className="space-y-3 text-sm text-[#ccc]">
            <p>
              <span className="font-medium text-white">1 kredit = 1 Reel</span>{" "}
              (až 60 sekund, jakákoliv složitost efektů)
            </p>
            <p>
              Kredity se odečítají až po finálním renderu — ne při nahrání videa.
              Můžete experimentovat bez rizika.
            </p>
            <p>
              Nevyužité kredity se přenášejí do dalšího měsíce (max 2 měsíce).
            </p>
            <p>
              Potřebujete víc?{" "}
              <span className="font-medium text-[#ff4d1a]">
                Extra kredity za €1.50/kredit
              </span>{" "}
              — kupte kdykoliv, bez závazků.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
