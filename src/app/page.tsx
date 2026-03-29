export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5">
        <span className="text-xl font-bold tracking-tight">
          <span className="text-[#ff4d1a]">N</span>oddit
        </span>
        <a
          href="/login"
          className="text-sm font-medium text-white/70 hover:text-white transition-colors"
        >
          Přihlásit se
        </a>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-6 pt-40 pb-24 md:pt-52 md:pb-32">
        <div className="animate-fade-in-up">
          <p className="text-sm font-medium tracking-widest uppercase text-[#ff4d1a] mb-6">
            AI Reels Production
          </p>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] max-w-3xl">
            No edit.
            <br />
            <span className="text-[#ff4d1a]">Just approve.</span>
          </h1>
        </div>
        <p className="animate-fade-in-up animation-delay-200 mt-6 text-lg md:text-xl text-[#888] max-w-xl leading-relaxed">
          Nahraj raw video, AI navrhne střihy, efekty a titulky.
          Ty jen schválíš. Hotový Reel za minuty, ne hodiny.
        </p>
        <div className="animate-fade-in-up animation-delay-400 mt-10 flex flex-col sm:flex-row gap-4">
          <a
            href="/login"
            className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-[#ff4d1a] rounded-full hover:bg-[#e6441a] transition-colors animate-pulse-glow"
          >
            Začni zdarma
          </a>
          <a
            href="#jak-to-funguje"
            className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-white/70 border border-white/10 rounded-full hover:border-white/25 hover:text-white transition-colors"
          >
            Jak to funguje?
          </a>
        </div>
      </section>

      {/* How it works */}
      <section
        id="jak-to-funguje"
        className="px-6 py-24 md:py-32 bg-[#141414]"
      >
        <div className="max-w-5xl mx-auto">
          <h2 className="animate-fade-in text-3xl md:text-4xl font-bold text-center mb-4">
            3 kroky. Žádný editing.
          </h2>
          <p className="animate-fade-in animation-delay-100 text-center text-[#888] mb-16 text-lg">
            Od raw videa k hotovému Reelu za minuty.
          </p>

          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            {/* Step 1 */}
            <div className="animate-fade-in-up animation-delay-200 group flex flex-col items-center text-center p-8 rounded-2xl border border-white/5 bg-[#0a0a0a] hover:border-[#ff4d1a]/30 transition-colors">
              <div className="w-16 h-16 rounded-2xl bg-[#ff4d1a]/10 flex items-center justify-center mb-6 group-hover:bg-[#ff4d1a]/20 transition-colors">
                <svg
                  className="w-8 h-8 text-[#ff4d1a]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
                  />
                </svg>
              </div>
              <div className="text-xs font-bold text-[#ff4d1a] tracking-widest uppercase mb-2">
                Krok 1
              </div>
              <h3 className="text-xl font-semibold mb-2">Upload</h3>
              <p className="text-[#888] text-sm leading-relaxed">
                Nahraj raw video z telefonu nebo kamery. MP4, MOV, cokoliv do 10 minut.
              </p>
            </div>

            {/* Step 2 */}
            <div className="animate-fade-in-up animation-delay-400 group flex flex-col items-center text-center p-8 rounded-2xl border border-white/5 bg-[#0a0a0a] hover:border-[#ff4d1a]/30 transition-colors">
              <div className="w-16 h-16 rounded-2xl bg-[#ff4d1a]/10 flex items-center justify-center mb-6 group-hover:bg-[#ff4d1a]/20 transition-colors">
                <svg
                  className="w-8 h-8 text-[#ff4d1a]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z"
                  />
                </svg>
              </div>
              <div className="text-xs font-bold text-[#ff4d1a] tracking-widest uppercase mb-2">
                Krok 2
              </div>
              <h3 className="text-xl font-semibold mb-2">AI navrhne</h3>
              <p className="text-[#888] text-sm leading-relaxed">
                AI rozpozná nejlepší momenty, navrhne střihy, efekty, titulky a hudbu.
              </p>
            </div>

            {/* Step 3 */}
            <div className="animate-fade-in-up animation-delay-600 group flex flex-col items-center text-center p-8 rounded-2xl border border-white/5 bg-[#0a0a0a] hover:border-[#ff4d1a]/30 transition-colors">
              <div className="w-16 h-16 rounded-2xl bg-[#ff4d1a]/10 flex items-center justify-center mb-6 group-hover:bg-[#ff4d1a]/20 transition-colors">
                <svg
                  className="w-8 h-8 text-[#ff4d1a]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <div className="text-xs font-bold text-[#ff4d1a] tracking-widest uppercase mb-2">
                Krok 3
              </div>
              <h3 className="text-xl font-semibold mb-2">Ty schválíš</h3>
              <p className="text-[#888] text-sm leading-relaxed">
                Projdi si návrhy, klikni ANO nebo NE. Hotový Reel. Publikuj na Instagram.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="cenik" className="px-6 py-24 md:py-32">
        <div className="max-w-6xl mx-auto">
          <h2 className="animate-fade-in text-3xl md:text-4xl font-bold text-center mb-4">
            Jednoduchý ceník
          </h2>
          <p className="animate-fade-in animation-delay-100 text-center text-[#888] mb-16 text-lg">
            1 kredit = 1 Reel. Bez skrytých poplatků.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Free */}
            <PricingCard
              name="Free"
              price="0"
              period=""
              credits="3 kredity"
              reels="~3 Reels"
              features={[
                "Bez kreditní karty",
                "Všechny AI funkce",
                "720p export",
              ]}
              cta="Začni zdarma"
              href="/login"
              highlighted={false}
              delay="animation-delay-100"
            />

            {/* Starter */}
            <PricingCard
              name="Starter"
              price="9.99"
              period="/měsíc"
              credits="10 kreditů"
              reels="~10 Reels"
              features={[
                "1080p export",
                "Vlastní hudba",
                "Prioritní zpracování",
              ]}
              cta="Vybrat Starter"
              href="/login"
              highlighted={false}
              delay="animation-delay-200"
            />

            {/* Creator */}
            <PricingCard
              name="Creator"
              price="24.99"
              period="/měsíc"
              credits="40 kreditů"
              reels="~40 Reels"
              features={[
                "Vše ze Starter",
                "Instagram auto-publish",
                "Plánování postů",
              ]}
              cta="Vybrat Creator"
              href="/login"
              highlighted={true}
              delay="animation-delay-300"
            />

            {/* Business */}
            <PricingCard
              name="Business"
              price="59.99"
              period="/měsíc"
              credits="120 kreditů"
              reels="~120 Reels"
              features={[
                "Vše z Creator",
                "Hromadný upload",
                "Prioritní podpora",
              ]}
              cta="Vybrat Business"
              href="/login"
              highlighted={false}
              delay="animation-delay-400"
            />
          </div>

          <p className="text-center text-[#888] text-sm mt-8">
            Extra kredity: €1.50/kredit. Nevyužité kredity se přenášejí (max 2 měsíce).
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 px-6 py-8">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-sm text-[#888]">
            &copy; {new Date().getFullYear()} Noddit. Všechna práva vyhrazena.
          </span>
          <span className="text-xl font-bold tracking-tight">
            <span className="text-[#ff4d1a]">N</span>oddit
          </span>
        </div>
      </footer>
    </div>
  );
}

function PricingCard({
  name,
  price,
  period,
  credits,
  reels,
  features,
  cta,
  href,
  highlighted,
  delay,
}: {
  name: string;
  price: string;
  period: string;
  credits: string;
  reels: string;
  features: string[];
  cta: string;
  href: string;
  highlighted: boolean;
  delay: string;
}) {
  return (
    <div
      className={`animate-fade-in-up ${delay} relative flex flex-col p-6 rounded-2xl border transition-colors ${
        highlighted
          ? "border-[#ff4d1a]/50 bg-[#ff4d1a]/5"
          : "border-white/5 bg-[#141414] hover:border-white/10"
      }`}
    >
      {highlighted && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-[#ff4d1a] text-xs font-bold rounded-full uppercase tracking-wider">
          Populární
        </div>
      )}
      <h3 className="text-lg font-semibold mb-1">{name}</h3>
      <div className="flex items-baseline gap-1 mb-4">
        <span className="text-4xl font-bold">
          {price === "0" ? "Zdarma" : `€${price}`}
        </span>
        {period && <span className="text-[#888] text-sm">{period}</span>}
      </div>
      <div className="flex gap-3 text-sm text-[#888] mb-6">
        <span>{credits}</span>
        <span className="text-white/10">|</span>
        <span>{reels}</span>
      </div>
      <ul className="flex-1 space-y-3 mb-6">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2 text-sm text-[#888]">
            <svg
              className="w-4 h-4 text-[#ff4d1a] mt-0.5 shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
            {f}
          </li>
        ))}
      </ul>
      <a
        href={href}
        className={`block text-center py-3 rounded-full text-sm font-semibold transition-colors ${
          highlighted
            ? "bg-[#ff4d1a] text-white hover:bg-[#e6441a]"
            : "bg-white/5 text-white hover:bg-white/10"
        }`}
      >
        {cta}
      </a>
    </div>
  );
}
