import { motion } from "motion/react";
import { Volume2, ArrowRight, ShieldCheck, Sparkles, Sliders } from "lucide-react";

export function Hero({ onExplore, onSelectProduct, flagshipProduct, currencySymbol, convertPrice }) {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-24 border-b border-white/[0.08] bg-studio-grid">
      {/* Radial lighting glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gradient-to-tr from-amber-500/12 via-orange-500/10 to-transparent blur-[140px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          
          {/* Left Column: Headlines & CTAs (Cols 7) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-mono text-amber-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Flagship Acoustic Engineering 2026</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl leading-[1.08]">
              Pure acoustic <br />
              <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-orange-400 bg-clip-text text-transparent">
                mastery & form.
              </span>
            </h1>

            <p className="max-w-xl text-sm sm:text-base leading-relaxed text-zinc-400">
              Hand-finished aerospace titanium, 50mm planar magnetic transducers, and uncompromised spatial resolution engineered for audio purists and mixing professionals.
            </p>

            {/* Feature Pills */}
            <div className="flex flex-wrap gap-2.5 pt-2 text-xs font-mono text-zinc-300">
              <span className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5">
                <Sliders className="h-3.5 w-3.5 text-amber-400" /> 50mm Planar Magnetic
              </span>
              <span className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-amber-400" /> Bluetooth 5.4 LDAC
              </span>
              <span className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5">
                <Volume2 className="h-3.5 w-3.5 text-amber-400" /> 45-Hour Battery
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <a
                href="#catalog"
                onClick={onExplore}
                className="inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-3 text-xs font-bold text-black shadow-[0_0_25px_rgba(245,158,11,0.3)] hover:brightness-110 transition-all active:scale-95"
              >
                <span>Shop Collection</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              {flagshipProduct && (
                <button
                  type="button"
                  onClick={() => onSelectProduct(flagshipProduct)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-xs font-medium text-zinc-300 hover:border-white/25 hover:text-white transition-all"
                >
                  <span>Quick View Horizon ({currencySymbol}{convertPrice(flagshipProduct.price)})</span>
                </button>
              )}
            </div>
          </div>

          {/* Right Column: Hero Visual Showcase (Cols 5) */}
          <div className="lg:col-span-5 relative flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative w-full max-w-md"
            >
              {/* Outer Glow Card */}
              <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-b from-[#181824] to-[#0e0e16] p-4 shadow-2xl">
                <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-black/60">
                  <img
                    src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80"
                    alt="AURA Horizon Headphones"
                    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                  {/* Top Floating Badge */}
                  <div className="absolute top-3 left-3">
                    <span className="rounded-full border border-amber-500/40 bg-black/70 px-3 py-1 text-[10px] font-mono font-bold text-amber-300 backdrop-blur-md">
                      BESTSELLER • 4.9 ★ (128)
                    </span>
                  </div>

                  {/* Bottom Product Info in Banner */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                    <div>
                      <p className="font-mono text-xs text-zinc-400">Flagship Studio Model</p>
                      <h3 className="font-display text-xl font-bold text-white">AURA Horizon</h3>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-xs text-zinc-500 line-through">
                        {currencySymbol}{convertPrice(449)}
                      </p>
                      <p className="font-mono text-lg font-bold text-amber-400">
                        {currencySymbol}{convertPrice(399)}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Sub-bar */}
                <div className="mt-3 flex items-center justify-between px-2 text-[11px] font-mono text-zinc-500">
                  <span>Free Worldwide Shipping Over $150</span>
                  <span className="text-emerald-400">● In Stock (Ships Today)</span>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
