import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Star,
  ShoppingBag,
  ShieldCheck,
  Check,
  Sliders,
  Sparkles,
  Truck,
} from "lucide-react";

export function ProductModal({
  product,
  isOpen,
  onClose,
  onAddToCart,
  currencySymbol,
  convertPrice,
}) {
  const [selectedImgIndex, setSelectedImgIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product?.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedImgIndex(0);
      setSelectedColor(product.colors[0]);
      setQuantity(1);
      setAdded(false);
    }
  }, [product]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
    };
  }, [isOpen, onClose]);

  if (!isOpen || !product) return null;

  const handleAdd = () => {
    onAddToCart(product, selectedColor, quantity);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 1200);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop blur */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          className="relative z-10 w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl border border-white/15 bg-[#0e0e16] p-6 sm:p-8 shadow-[0_20px_70px_rgba(0,0,0,0.9)]"
        >
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-5 right-5 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-md hover:bg-white/20 transition-all"
            aria-label="Close product modal"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="grid gap-8 lg:grid-cols-12 items-start">
            {/* Gallery Left (Cols 6) */}
            <div className="lg:col-span-6 space-y-3">
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-black/60 border border-white/10">
                <img
                  src={product.images[selectedImgIndex] || product.images[0]}
                  alt={product.name}
                  className="h-full w-full object-cover object-center"
                />
                {product.badge && (
                  <span className="absolute top-3 left-3 rounded-full border border-amber-500/40 bg-black/75 px-3 py-1 text-[11px] font-mono font-bold text-amber-300 backdrop-blur-md">
                    {product.badge}
                  </span>
                )}
              </div>

              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex gap-2.5">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setSelectedImgIndex(i)}
                      className={`h-16 w-16 rounded-xl overflow-hidden border transition-all ${
                        selectedImgIndex === i
                          ? "border-amber-400 scale-105"
                          : "border-white/10 opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img src={img} alt="Thumbnail" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Details Right (Cols 6) */}
            <div className="lg:col-span-6 space-y-5">
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-zinc-400 mb-1">
                  <span>{product.category}</span>
                  <div className="flex items-center gap-1 text-amber-400">
                    <Star className="h-3.5 w-3.5 fill-amber-400" />
                    <span className="font-bold text-white">{product.rating}</span>
                    <span className="text-zinc-500">({product.reviewCount} customer reviews)</span>
                  </div>
                </div>

                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  {product.name}
                </h2>

                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  {product.description}
                </p>
              </div>

              {/* Price Row */}
              <div className="flex items-baseline gap-3 pb-3 border-b border-white/[0.08]">
                <span className="font-mono text-2xl font-bold text-white">
                  {currencySymbol}{convertPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="font-mono text-sm text-zinc-500 line-through">
                    {currencySymbol}{convertPrice(product.originalPrice)}
                  </span>
                )}
                <span className="text-[11px] font-mono text-emerald-400">
                  Free Express Shipping
                </span>
              </div>

              {/* Color Swatches */}
              <div>
                <span className="block text-xs font-mono text-zinc-400 mb-2">
                  Finish: <strong className="text-white">{selectedColor.name}</strong>
                </span>
                <div className="flex gap-2">
                  {product.colors.map((color) => {
                    const isSelected = selectedColor.name === color.name;
                    return (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() => setSelectedColor(color)}
                        className={`h-7 w-7 rounded-full border-2 transition-all flex items-center justify-center ${
                          isSelected ? "border-amber-400 scale-110" : "border-white/20 hover:scale-105"
                        }`}
                        style={{ backgroundColor: color.hex }}
                        title={color.name}
                      >
                        {isSelected && <Check className="h-3 w-3 text-white drop-shadow" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Technical Specifications */}
              <div className="rounded-2xl border border-white/[0.08] bg-black/40 p-4 space-y-2">
                <span className="text-xs font-mono text-amber-400 font-bold block mb-1">
                  Acoustic Specifications
                </span>
                <div className="space-y-1.5 text-xs font-mono">
                  {Object.entries(product.specs).map(([key, val]) => (
                    <div key={key} className="flex justify-between text-zinc-400">
                      <span className="text-zinc-500">{key}:</span>
                      <span className="text-zinc-200 text-right">{val}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions & Add to Cart */}
              <div className="flex items-center gap-3 pt-2">
                {/* Quantity */}
                <div className="flex items-center gap-3 border border-white/10 rounded-full bg-white/[0.03] px-3 py-2 text-xs font-mono">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(q - 1, 1))}
                    className="text-zinc-400 hover:text-white"
                  >
                    -
                  </button>
                  <span className="text-white font-bold w-4 text-center">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="text-zinc-400 hover:text-white"
                  >
                    +
                  </button>
                </div>

                {/* Add to Bag CTA */}
                <button
                  type="button"
                  onClick={handleAdd}
                  disabled={added}
                  className={`flex-1 inline-flex items-center justify-center gap-2 rounded-full py-3.5 text-xs font-bold transition-all ${
                    added
                      ? "bg-emerald-500 text-black shadow-[0_0_20px_rgba(16,185,129,0.5)]"
                      : "border border-amber-500/40 bg-gradient-to-r from-amber-500 to-orange-500 text-black shadow-[0_0_25px_rgba(245,158,11,0.3)] hover:brightness-110 active:scale-95"
                  }`}
                >
                  {added ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Added to Bag!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-4 w-4" />
                      <span>
                        Add to Bag — {currencySymbol}{convertPrice(product.price * quantity)}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
