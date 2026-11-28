import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import confetti from "canvas-confetti";
import {
  X,
  CreditCard,
  ShieldCheck,
  Lock,
  CheckCircle2,
  Printer,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Truck,
  Building,
} from "lucide-react";

export function CheckoutModal({
  isOpen,
  onClose,
  items,
  appliedPromo,
  onClearCart,
  currencySymbol,
  convertPrice,
}) {
  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Success
  const [loading, setLoading] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");

  const [formData, setFormData] = useState({
    name: "Alex Sterling",
    email: "alex.sterling@example.com",
    address: "742 Evergreen Terrace",
    city: "San Francisco",
    state: "CA",
    zip: "94107",
    country: "United States",
    cardNumber: "4242 •••• •••• 4242",
    cardExp: "12/28",
    cardCvc: "888",
  });

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discountAmount = appliedPromo?.discount ? subtotal * appliedPromo.discount : 0;
  const isFreeShipping = subtotal >= 150 || appliedPromo?.freeShipping;
  const shippingCost = isFreeShipping ? 0 : 25;
  const tax = (subtotal - discountAmount) * 0.085;
  const finalTotal = Math.max(subtotal - discountAmount + shippingCost + tax, 0);

  const handleAutofill = () => {
    setFormData({
      name: "Marcus Vance",
      email: "marcus.vance@studioacoustics.io",
      address: "100 Montgomery St, Suite 1200",
      city: "San Francisco",
      state: "CA",
      zip: "94104",
      country: "United States",
      cardNumber: "4242 4242 4242 4242",
      cardExp: "08/29",
      cardCvc: "921",
    });
  };

  const handleProceedToPayment = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handleProcessPayment = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate Stripe payment intent API latency
    await new Promise((resolve) => setTimeout(resolve, 1800));

    const generatedId = `AURA-ORD-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderNumber(generatedId);
    setLoading(false);
    setStep(3);

    // Confetti celebration
    confetti({ particleCount: 80, spread: 80, origin: { y: 0.6 } });
    onClearCart();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop blur */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={step === 3 ? onClose : undefined}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative z-10 w-full max-w-2xl rounded-3xl border border-white/15 bg-[#0f0f18] p-6 sm:p-8 shadow-[0_20px_70px_rgba(0,0,0,0.9)] max-h-[92vh] overflow-y-auto"
        >
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-5 right-5 flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-black/50 text-zinc-400 hover:text-white transition-all"
            aria-label="Close checkout"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Stepper Header */}
          {step < 3 && (
            <div className="mb-6 pb-4 border-b border-white/[0.08]">
              <div className="flex items-center justify-between text-xs font-mono text-zinc-400 mb-2">
                <span className="flex items-center gap-1.5 text-white font-bold">
                  <CreditCard className="h-4 w-4 text-amber-400" />
                  Stripe Checkout Gateway
                </span>
                <span>Step {step} of 2</span>
              </div>
              <div className="flex gap-2">
                <div className={`h-1 flex-1 rounded-full ${step >= 1 ? "bg-amber-400" : "bg-white/10"}`} />
                <div className={`h-1 flex-1 rounded-full ${step >= 2 ? "bg-amber-400" : "bg-white/10"}`} />
              </div>
            </div>
          )}

          {/* STEP 1: Shipping Details */}
          {step === 1 && (
            <form onSubmit={handleProceedToPayment} className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
                  <Truck className="h-4 w-4 text-amber-400" />
                  <span>Shipping & Contact Information</span>
                </h3>
                <button
                  type="button"
                  onClick={handleAutofill}
                  className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-[11px] font-mono text-amber-300 hover:bg-amber-500/20 transition-all"
                >
                  Autofill Demo Client (1-Click)
                </button>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-mono text-zinc-400 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-black/50 px-3.5 py-2.5 text-xs text-white font-mono focus:border-amber-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-zinc-400 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-black/50 px-3.5 py-2.5 text-xs text-white font-mono focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-zinc-400 mb-1">Street Address</label>
                <input
                  type="text"
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-black/50 px-3.5 py-2.5 text-xs text-white font-mono focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-mono text-zinc-400 mb-1">City</label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-black/50 px-3.5 py-2.5 text-xs text-white font-mono focus:border-amber-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-zinc-400 mb-1">State / Province</label>
                  <input
                    type="text"
                    required
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-black/50 px-3.5 py-2.5 text-xs text-white font-mono focus:border-amber-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-zinc-400 mb-1">Postal Code</label>
                  <input
                    type="text"
                    required
                    value={formData.zip}
                    onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-black/50 px-3.5 py-2.5 text-xs text-white font-mono focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Order Mini Breakdown */}
              <div className="rounded-2xl border border-white/[0.08] bg-black/40 p-4 space-y-1.5 text-xs font-mono text-zinc-400">
                <div className="flex justify-between">
                  <span>Subtotal ({items.length} instruments)</span>
                  <span className="text-white">{currencySymbol}{convertPrice(subtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Discount ({appliedPromo.code})</span>
                    <span>-{currencySymbol}{convertPrice(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-white/[0.08]">
                  <span>Total Due</span>
                  <span className="text-amber-400">{currencySymbol}{convertPrice(finalTotal)}</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-2xl border border-amber-500/40 bg-gradient-to-r from-amber-500 to-orange-500 py-3.5 text-xs font-bold text-black shadow-lg hover:brightness-110 transition-all"
              >
                <span>Continue to Payment</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          )}

          {/* STEP 2: Stripe Payment Simulation */}
          {step === 2 && (
            <form onSubmit={handleProcessPayment} className="space-y-4">
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-white"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Back to Shipping</span>
                </button>
                <span className="flex items-center gap-1 text-[11px] font-mono text-emerald-400">
                  <Lock className="h-3 w-3" /> 256-Bit SSL Encrypted
                </span>
              </div>

              {/* Simulated Card Element */}
              <div className="rounded-2xl border border-white/15 bg-gradient-to-br from-[#1b1b26] to-[#111118] p-5 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-white/[0.08]">
                  <span className="font-mono text-xs text-zinc-400">Stripe Test Card</span>
                  <div className="flex gap-1.5 text-[10px] font-mono text-zinc-500">
                    <span className="px-1.5 py-0.5 rounded bg-white/10 text-white font-bold">VISA</span>
                    <span className="px-1.5 py-0.5 rounded bg-white/10 text-white font-bold">MC</span>
                    <span className="px-1.5 py-0.5 rounded bg-white/10 text-white font-bold">AMEX</span>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-mono text-zinc-400 mb-1">Card Number</label>
                  <input
                    type="text"
                    required
                    value={formData.cardNumber}
                    onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-black/60 px-3.5 py-2.5 text-xs text-white font-mono focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-mono text-zinc-400 mb-1">Expiration (MM/YY)</label>
                    <input
                      type="text"
                      required
                      value={formData.cardExp}
                      onChange={(e) => setFormData({ ...formData, cardExp: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-black/60 px-3.5 py-2.5 text-xs text-white font-mono focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono text-zinc-400 mb-1">Security CVC</label>
                    <input
                      type="password"
                      required
                      maxLength={4}
                      value={formData.cardCvc}
                      onChange={(e) => setFormData({ ...formData, cardCvc: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-black/60 px-3.5 py-2.5 text-xs text-white font-mono focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Summary */}
              <div className="p-4 rounded-2xl border border-white/[0.08] bg-black/40 flex items-center justify-between font-mono text-xs">
                <span className="text-zinc-400">Total Charged:</span>
                <span className="text-amber-400 font-bold text-base">
                  {currencySymbol}{convertPrice(finalTotal)}
                </span>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 rounded-2xl border border-amber-500/40 bg-gradient-to-r from-amber-500 via-amber-400 to-orange-500 py-3.5 text-xs font-bold text-black shadow-lg hover:brightness-110 transition-all disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Sparkles className="h-4 w-4 animate-spin text-black" />
                    <span>Processing via Stripe API...</span>
                  </>
                ) : (
                  <>
                    <Lock className="h-4 w-4" />
                    <span>Authorize Payment ({currencySymbol}{convertPrice(finalTotal)})</span>
                  </>
                )}
              </button>
            </form>
          )}

          {/* STEP 3: Order Receipt & Confirmation */}
          {step === 3 && (
            <div className="text-center py-6 space-y-5">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                <CheckCircle2 className="h-8 w-8" />
              </div>

              <div>
                <h3 className="font-display text-2xl font-bold text-white">Order Confirmed!</h3>
                <p className="text-xs font-mono text-zinc-400 mt-1">
                  Thank you, <strong className="text-white">{formData.name}</strong>. Your acoustic instruments have been reserved.
                </p>
              </div>

              {/* Receipt Box */}
              <div className="rounded-2xl border border-white/[0.08] bg-black/50 p-5 text-left text-xs font-mono space-y-3">
                <div className="flex justify-between pb-2 border-b border-white/[0.06]">
                  <span className="text-zinc-500">Order Reference:</span>
                  <span className="text-amber-400 font-bold">{orderNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Estimated Dispatch:</span>
                  <span className="text-zinc-200">Today via DHL Express</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Destination:</span>
                  <span className="text-zinc-200">{formData.city}, {formData.country}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-white/[0.06] font-bold text-white">
                  <span>Total Paid:</span>
                  <span className="text-emerald-400">{currencySymbol}{convertPrice(finalTotal)}</span>
                </div>
              </div>

              <div className="flex justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-mono text-zinc-300 hover:bg-white/[0.1] hover:text-white transition-all"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print Receipt</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-400 px-5 py-2 text-xs font-mono font-bold text-black shadow-md hover:bg-amber-300 transition-all"
                >
                  <span>Continue Browsing</span>
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
