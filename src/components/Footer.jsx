import { Volume2, ShieldCheck, Truck, RefreshCw, ExternalLink } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#07070a] text-zinc-400">
      {/* Guarantees Bar */}
      <div className="border-b border-white/[0.06] py-10 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid gap-6 sm:grid-cols-3 text-center sm:text-left">
          <div className="flex items-center gap-4 justify-center sm:justify-start">
            <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <Truck className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white font-display">Complimentary Express</h4>
              <p className="text-xs text-zinc-500">Free worldwide shipping on all orders over $150.</p>
            </div>
          </div>

          <div className="flex items-center gap-4 justify-center sm:justify-start">
            <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <RefreshCw className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white font-display">30-Day Studio Trial</h4>
              <p className="text-xs text-zinc-500">Listen in your own environment with zero return fees.</p>
            </div>
          </div>

          <div className="flex items-center gap-4 justify-center sm:justify-start">
            <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white font-display">2-Year Full Warranty</h4>
              <p className="text-xs text-zinc-500">Precision parts and labor guaranteed by AURA.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Bio */}
      <div className="py-12 px-4 sm:px-6 lg:px-8 mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-amber-500 to-amber-200 text-black font-bold">
              <Volume2 className="h-4 w-4" />
            </div>
            <div>
              <span className="font-display text-sm font-extrabold tracking-wider text-white">
                AURA SOUND
              </span>
              <p className="text-xs text-zinc-500">
                Aerospace-grade acoustic transducers and minimalist luxury audio design.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono">
            <a
              href="https://github.com/ManalHussain-dev"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
              <span>GitHub</span>
            </a>
            <span className="text-zinc-700">|</span>
            <a
              href="https://manal-portfolio-bxe2-chi.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-amber-400 hover:text-amber-300 transition-colors"
            >
              <span>Developer Portfolio</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono text-zinc-600">
          <p>© {new Date().getFullYear()} AURA Acoustics Inc. All rights reserved.</p>
          <p>Full-Stack E-Commerce Architecture engineered with React 19, Tailwind CSS v4 & Stripe Checkout Simulation</p>
        </div>
      </div>
    </footer>
  );
}
