import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  ShoppingBag,
  Sparkles,
  Tag,
  Check,
  Truck,
} from "lucide-react";
import { promoCodes } from "../data/products";

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  appliedPromo,
  onApplyPromo,
  onRemovePromo,
  onOpenCheckout,
  currencySymbol,
  convertPrice,
}) {
  const [promoInput, setPromoInput] = useState("");
  const [promoError, setPromoError] = useState("");

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  // Free shipping threshold = $150 USD
  const freeShippingThreshold = 150;
  const isFreeShipping = subtotal >= freeShippingThreshold || appliedPromo?.freeShipping;
  const progressToFreeShipping = Math.min((subtotal / freeShippingThreshold) * 100, 100);
  const amountNeededForFreeShipping = Math.max(freeShippingThreshold - subtotal, 0);

  // Discount calculation
  let discountAmount = 0;
  if (appliedPromo?.discount) {
    discountAmount = subtotal * appliedPromo.discount;
  }

  // Shipping calculation
  const shippingCost = isFreeShipping || items.length === 0 ? 0 : 25;

  // Tax calculation (8.5%)
  const tax = (subtotal - discountAmount) * 0.085;

  // Total
  const finalTotal = Math.max(subtotal - discountAmount + shippingCost + tax, 0);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const cleanCode = promoInput.trim().toUpperCase();
    if (promoCodes[cleanCode]) {
      onApplyPromo({ code: cleanCode, ...promoCodes[cleanCode] });
      setPromoInput("");
      setPromoError("");
    } else {
      setPromoError("Invalid promo code. Try UPWORK20 or FREESHIP");
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop blur */}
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
            <div className="p-6 border-b border-white/[0.08]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="h-5 w-5 text-amber-400" />
                  <h2 className="font-display text-lg font-bold text-white">Your Cart</h2>
                  <span className="text-xs font-mono text-zinc-500">
                    ({items.reduce((sum, item) => sum + item.quantity, 0)} items)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full p-2 text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-colors"
                  aria-label="Close cart"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Free Shipping Progress Meter */}
              <div className="mt-4 rounded-2xl border border-white/[0.06] bg-black/40 p-3">
                <div className="flex items-center justify-between text-xs font-mono mb-1.5">
                  <span className="flex items-center gap-1.5 text-zinc-300">
                    <Truck className="h-3.5 w-3.5 text-amber-400" />
                    {isFreeShipping ? (
                      <span className="text-emerald-400 font-bold">Free Worldwide Express Unlocked!</span>
                    ) : (
                      <span>
                        Add{" "}
                        <strong className="text-amber-400 font-semibold">
                          {currencySymbol}{convertPrice(amountNeededForFreeShipping)}
                        </strong>{" "}
                        for Free Shipping
                      </span>
                    )}
                  </span>
                  <span className="text-zinc-500">{Math.round(progressToFreeShipping)}%</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                  <div
                    style={{ width: `${progressToFreeShipping}%` }}
                    className="h-full bg-gradient-to-r from-amber-500 to-orange-400 rounded-full transition-all duration-500"
                  />
                </div>
              </div>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 ? (
                <div className="py-20 text-center space-y-3">
                  <ShoppingBag className="h-10 w-10 text-zinc-600 mx-auto" />
                  <p className="text-base font-bold text-zinc-300">Your bag is empty</p>
                  <p className="text-xs text-zinc-500 max-w-xs mx-auto">
                    Explore our acoustic instruments and add studio-grade hardware to your collection.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-2 inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-500/15 px-5 py-2 text-xs font-semibold text-amber-300 hover:bg-amber-400 hover:text-black transition-all"
                  >
                    Browse Catalog
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={`${item.product.id}-${item.color.name}`}
                    className="flex gap-4 p-3 rounded-2xl border border-white/[0.06] bg-black/30 items-center justify-between"
                  >
                    {/* Thumbnail */}
                    <div className="h-16 w-16 shrink-0 rounded-xl overflow-hidden bg-black/60 border border-white/[0.06]">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-white truncate font-display">
                        {item.product.name}
                      </h4>
                      <p className="text-[10px] font-mono text-zinc-400">
                        Color: {item.color.name}
                      </p>
                      <p className="text-xs font-mono font-bold text-amber-400 mt-1">
                        {currencySymbol}
                        {convertPrice(item.product.price)}
                      </p>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-1.5 border border-white/10 rounded-full bg-white/[0.02] px-2 py-1">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.product.id, item.color.name, item.quantity - 1)}
                        className="text-zinc-400 hover:text-white p-0.5"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="text-xs font-mono text-white font-bold w-4 text-center">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.product.id, item.color.name, item.quantity + 1)}
                        className="text-zinc-400 hover:text-white p-0.5"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>

                    {/* Remove Button */}
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.product.id, item.color.name)}
                      className="text-zinc-500 hover:text-rose-400 p-1 transition-colors"
                      aria-label="Remove item"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary & Checkout */}
            {items.length > 0 && (
              <div className="p-6 border-t border-white/[0.08] bg-[#0a0a10] space-y-4">
                {/* Promo Code Box */}
                <div>
                  {appliedPromo ? (
                    <div className="flex items-center justify-between p-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-xs font-mono text-emerald-300">
                      <div className="flex items-center gap-1.5">
                        <Tag className="h-3.5 w-3.5 text-emerald-400" />
                        <span>{appliedPromo.code}: {appliedPromo.label}</span>
                      </div>
                      <button
                        type="button"
                        onClick={onRemovePromo}
                        className="text-zinc-400 hover:text-rose-400 text-xs"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleApplyPromo} className="flex gap-2">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => {
                          setPromoInput(e.target.value);
                          setPromoError("");
                        }}
                        placeholder="Promo Code (UPWORK20)"
                        className="flex-1 rounded-xl border border-white/10 bg-black/50 px-3 py-2 text-xs text-white uppercase placeholder-zinc-600 font-mono focus:border-amber-500 focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="rounded-xl border border-white/15 bg-white/[0.05] px-3.5 py-2 text-xs font-mono font-semibold text-zinc-300 hover:bg-white/[0.1] hover:text-white transition-all"
                      >
                        Apply
                      </button>
                    </form>
                  )}
                  {promoError && (
                    <p className="text-[11px] font-mono text-rose-400 mt-1">{promoError}</p>
                  )}
                </div>

                {/* Price Line Items */}
                <div className="space-y-1.5 text-xs font-mono text-zinc-400">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="text-white font-medium">
                      {currencySymbol}{convertPrice(subtotal)}
                    </span>
                  </div>

                  {discountAmount > 0 && (
                    <div className="flex justify-between text-emerald-400">
                      <span>Promo Discount ({appliedPromo.code})</span>
                      <span>-{currencySymbol}{convertPrice(discountAmount)}</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span>Express Worldwide Shipping</span>
                    <span className="text-white">
                      {shippingCost === 0 ? "FREE" : `${currencySymbol}${convertPrice(shippingCost)}`}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span>Estimated Sales Tax (8.5%)</span>
                    <span className="text-white">
                      {currencySymbol}{convertPrice(tax)}
                    </span>
                  </div>

                  <div className="flex justify-between pt-2 border-t border-white/[0.08] text-sm font-bold text-white">
                    <span>Estimated Total</span>
                    <span className="text-amber-400 text-base">
                      {currencySymbol}{convertPrice(finalTotal)}
                    </span>
                  </div>
                </div>

                {/* Proceed to Checkout CTA */}
                <button
                  type="button"
                  onClick={onOpenCheckout}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-2xl border border-amber-500/40 bg-gradient-to-r from-amber-500 via-amber-400 to-orange-500 py-3.5 text-xs font-bold text-black shadow-[0_0_25px_rgba(245,158,11,0.3)] hover:brightness-110 transition-all active:scale-95"
                >
                  <span>Proceed to Stripe Checkout</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}
