import { useState } from "react";
import {
  ShoppingBag,
  Heart,
  Search,
  SlidersHorizontal,
  Volume2,
  Globe,
  Sparkles,
} from "lucide-react";
import { currencies } from "../data/products";

export function Navbar({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  currency,
  setCurrency,
  searchQuery,
  setSearchQuery,
}) {
  const [showSearch, setShowSearch] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/[0.08] bg-[#09090d]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <div className="flex items-center gap-8">
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-amber-500 to-amber-200 text-black shadow-[0_0_20px_rgba(245,158,11,0.35)] transition-transform duration-300 group-hover:scale-105">
              <Volume2 className="h-5 w-5" />
            </div>
            <div>
              <span className="font-display text-base font-extrabold tracking-widest text-white">
                AURA
              </span>
              <span className="block text-[9px] font-mono tracking-widest text-zinc-500 uppercase">
                Studio Acoustics
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-zinc-400">
            <a href="#catalog" className="hover:text-amber-400 transition-colors">
              Instruments
            </a>
            <a href="#philosophy" className="hover:text-amber-400 transition-colors">
              Acoustic Engineering
            </a>
            <a href="#specs" className="hover:text-amber-400 transition-colors">
              Planar Drivers
            </a>
            <a href="#reviews" className="hover:text-amber-400 transition-colors">
              Reviews
            </a>
          </nav>
        </div>

        {/* Right Action Controls */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Currency Switcher */}
          <div className="flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-xs font-mono text-zinc-300">
            <Globe className="h-3 w-3 text-amber-400" />
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="bg-transparent text-xs text-zinc-200 focus:outline-none cursor-pointer"
            >
              {Object.keys(currencies).map((c) => (
                <option key={c} value={c} className="bg-[#12121a] text-white">
                  {currencies[c].label}
                </option>
              ))}
            </select>
          </div>

          {/* Search Toggle */}
          <div className="relative">
            {showSearch ? (
              <div className="flex items-center rounded-full border border-amber-500/40 bg-black/60 px-3 py-1 shadow-lg">
                <Search className="h-3.5 w-3.5 text-amber-400 mr-2" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search audio instruments..."
                  className="w-36 sm:w-52 bg-transparent text-xs text-white placeholder-zinc-500 focus:outline-none font-sans"
                />
                <button
                  type="button"
                  onClick={() => setShowSearch(false)}
                  className="text-xs text-zinc-500 hover:text-white ml-1"
                >
                  ✕
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setShowSearch(true)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white hover:border-white/20 transition-all"
                aria-label="Search products"
              >
                <Search className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            type="button"
            onClick={onOpenWishlist}
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white hover:border-white/20 transition-all"
            aria-label="View wishlist"
          >
            <Heart className="h-4 w-4" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white shadow-md">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Shopping Cart Button */}
          <button
            type="button"
            onClick={onOpenCart}
            className="relative flex items-center gap-2 rounded-full border border-amber-500/35 bg-gradient-to-r from-amber-500/20 via-amber-400/10 to-orange-500/20 px-3.5 py-1.5 text-xs font-semibold text-amber-300 shadow-[0_0_20px_rgba(245,158,11,0.2)] hover:border-amber-400 hover:bg-amber-500/25 transition-all active:scale-95"
            aria-label="View cart"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline font-mono">Cart</span>
            <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-400 px-1 text-[10px] font-bold text-black font-mono">
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
