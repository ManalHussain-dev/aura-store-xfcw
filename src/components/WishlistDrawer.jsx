import { motion, AnimatePresence } from "motion/react";
import { X, Heart, ShoppingBag, Trash2 } from "lucide-react";

export function WishlistDrawer({
  isOpen,
  onClose,
  wishlistIds,
  products,
  onRemoveFromWishlist,
  onAddToCart,
  currencySymbol,
  convertPrice,
}) {
  if (!isOpen) return null;

  const wishlistedProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        />

        <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="w-screen max-w-md bg-[#0d0d14] border-l border-white/[0.08] shadow-2xl flex flex-col justify-between"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/[0.08] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-rose-500 fill-rose-500" />
                <h2 className="font-display text-lg font-bold text-white">Saved Instruments</h2>
                <span className="text-xs font-mono text-zinc-500">
                  ({wishlistedProducts.length})
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full p-2 text-zinc-400 hover:text-white"
                aria-label="Close wishlist"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {wishlistedProducts.length === 0 ? (
                <div className="py-24 text-center space-y-3">
                  <Heart className="h-10 w-10 text-zinc-600 mx-auto" />
                  <p className="text-base font-bold text-zinc-300">No saved items</p>
                  <p className="text-xs text-zinc-500 max-w-xs mx-auto">
                    Click the heart icon on any instrument to save it for your studio review.
                  </p>
                </div>
              ) : (
                wishlistedProducts.map((p) => (
                  <div
                    key={p.id}
                    className="flex gap-4 p-3 rounded-2xl border border-white/[0.06] bg-black/30 items-center justify-between"
                  >
                    <div className="h-16 w-16 shrink-0 rounded-xl overflow-hidden bg-black/60 border border-white/[0.06]">
                      <img src={p.images[0]} alt={p.name} className="h-full w-full object-cover" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-white truncate font-display">
                        {p.name}
                      </h4>
                      <p className="text-xs font-mono font-bold text-amber-400 mt-1">
                        {currencySymbol}{convertPrice(p.price)}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          onAddToCart(p, p.colors[0], 1);
                          onRemoveFromWishlist(p.id);
                        }}
                        className="p-2 rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-400 hover:bg-amber-400 hover:text-black transition-all"
                        title="Move to Cart"
                      >
                        <ShoppingBag className="h-4 w-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onRemoveFromWishlist(p.id)}
                        className="p-2 text-zinc-500 hover:text-rose-400 transition-colors"
                        title="Remove"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-white/[0.08] text-center">
              <button
                type="button"
                onClick={onClose}
                className="w-full rounded-2xl border border-white/10 bg-white/[0.04] py-3 text-xs font-mono font-semibold text-zinc-300 hover:bg-white/[0.08] hover:text-white transition-all"
              >
                Close Wishlist
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}
