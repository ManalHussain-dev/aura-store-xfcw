import { useState } from "react";
import { Star, Heart, Eye, ShoppingBag, Check } from "lucide-react";

export function ProductCard({
  product,
  onAddToCart,
  onOpenQuickView,
  isWishlisted,
  onToggleWishlist,
  currencySymbol,
  convertPrice,
}) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [isHovered, setIsHovered] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = (e) => {
    e.stopPropagation();
    onAddToCart(product, selectedColor);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  };

  const currentImg = isHovered && product.images[1] ? product.images[1] : product.images[0];

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="glass-card group relative flex flex-col justify-between rounded-3xl p-4 sm:p-5 transition-all duration-300"
    >
      <div>
        {/* Product Image Frame */}
        <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-black/60 border border-white/[0.06]">
          <img
            src={currentImg}
            alt={product.name}
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          />

          {/* Badge */}
          {product.badge && (
            <div className="absolute top-3 left-3">
              <span className="rounded-full border border-amber-500/40 bg-black/75 px-2.5 py-0.5 text-[10px] font-mono font-bold text-amber-300 backdrop-blur-md">
                {product.badge}
              </span>
            </div>
          )}

          {/* Wishlist Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(product.id);
            }}
            className={`absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-md transition-all ${
              isWishlisted
                ? "border-rose-500 bg-rose-500/20 text-rose-400"
                : "border-white/10 bg-black/60 text-zinc-400 hover:text-white hover:border-white/30"
            }`}
            aria-label="Save to wishlist"
          >
            <Heart className={`h-4 w-4 ${isWishlisted ? "fill-rose-500 text-rose-500" : ""}`} />
          </button>

          {/* Quick View Button on Image Hover */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-[2px]">
            <button
              type="button"
              onClick={() => onOpenQuickView(product)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md hover:bg-white/20 transition-transform duration-200 hover:scale-105"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>Quick View</span>
            </button>
          </div>
        </div>

        {/* Content Section */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs font-mono text-zinc-500 mb-1">
            <span>{product.category}</span>
            <div className="flex items-center gap-1 text-amber-400">
              <Star className="h-3 w-3 fill-amber-400" />
              <span className="font-bold text-zinc-200">{product.rating}</span>
              <span className="text-[10px] text-zinc-500">({product.reviewCount})</span>
            </div>
          </div>

          <h3
            onClick={() => onOpenQuickView(product)}
            className="font-display text-base font-bold text-white group-hover:text-amber-400 transition-colors cursor-pointer"
          >
            {product.name}
          </h3>

          <p className="mt-1 text-xs text-zinc-400 line-clamp-2 leading-relaxed">
            {product.tagline}
          </p>
        </div>
      </div>

      {/* Bottom Row: Colors, Price & Add Button */}
      <div className="mt-5 pt-3 border-t border-white/[0.06]">
        {/* Color Swatches */}
        <div className="flex items-center gap-1.5 mb-3">
          {product.colors.map((color) => {
            const isSelected = selectedColor.name === color.name;
            return (
              <button
                key={color.name}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedColor(color);
                }}
                className={`h-4 w-4 rounded-full border transition-all ${
                  isSelected ? "scale-125 border-amber-400" : "border-white/20 hover:scale-110"
                }`}
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            );
          })}
          <span className="ml-1.5 text-[10px] font-mono text-zinc-500">{selectedColor.name}</span>
        </div>

        {/* Price & Add to Cart Button */}
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-mono text-base font-bold text-white">
                {currencySymbol}
                {convertPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="font-mono text-xs text-zinc-500 line-through">
                  {currencySymbol}
                  {convertPrice(product.originalPrice)}
                </span>
              )}
            </div>
            <span className="text-[10px] font-mono text-emerald-400">In Stock</span>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-all duration-300 active:scale-95 ${
              justAdded
                ? "bg-emerald-500 text-black shadow-[0_0_15px_rgba(16,185,129,0.4)]"
                : "border border-amber-500/40 bg-amber-500/15 text-amber-300 hover:bg-amber-400 hover:text-black hover:border-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.15)]"
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Added!</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>Add</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
