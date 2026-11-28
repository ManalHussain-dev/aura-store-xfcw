import { Filter, ArrowUpDown, X } from "lucide-react";

export function Filters({
  categories,
  selectedCategory,
  onSelectCategory,
  sortBy,
  setSortBy,
  inStockOnly,
  setInStockOnly,
  maxPrice,
  setMaxPrice,
  currencySymbol,
  convertPrice,
  onResetFilters,
  totalResults,
}) {
  return (
    <div className="space-y-4 mb-8">
      {/* Category Pills & Sort Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onSelectCategory(cat)}
                className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-200 ${
                  isSelected
                    ? "bg-amber-400 text-black font-bold shadow-[0_0_15px_rgba(245,158,11,0.3)]"
                    : "border border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white hover:border-white/20"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Sort & Quick Filter Controls */}
        <div className="flex flex-wrap items-center gap-3">
          {/* In-Stock Toggle */}
          <label className="flex items-center gap-2 cursor-pointer text-xs font-mono text-zinc-400 hover:text-white transition-colors">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
              className="rounded border-zinc-700 bg-black/40 text-amber-500 focus:ring-amber-500/30"
            />
            <span>In-Stock Only</span>
          </label>

          {/* Sort Selector */}
          <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-black/40 px-3 py-1.5 text-xs font-mono text-zinc-300">
            <ArrowUpDown className="h-3 w-3 text-amber-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent text-xs text-zinc-200 focus:outline-none cursor-pointer"
            >
              <option value="featured" className="bg-[#12121a]">Featured</option>
              <option value="price-asc" className="bg-[#12121a]">Price: Low to High</option>
              <option value="price-desc" className="bg-[#12121a]">Price: High to Low</option>
              <option value="rating" className="bg-[#12121a]">Highest Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Secondary Filter Info Line */}
      <div className="flex items-center justify-between text-xs font-mono text-zinc-500">
        <div className="flex items-center gap-3">
          <span>Showing {totalResults} precision instruments</span>
          {(selectedCategory !== "All" || inStockOnly || sortBy !== "featured") && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1 text-amber-400 hover:text-amber-300 transition-colors"
            >
              <X className="h-3 w-3" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>

        <span>SLA: Worldwide Express Shipping</span>
      </div>
    </div>
  );
}
