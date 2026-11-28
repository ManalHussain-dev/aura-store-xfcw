import { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, Info, X } from "lucide-react";

export function Toast({ message, onClose }) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => {
      onClose();
    }, 3200);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.94 }}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl border border-amber-500/35 bg-[#12121c]/95 px-4 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.85)] backdrop-blur-xl max-w-sm"
      >
        <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0" />
        <span className="text-xs text-zinc-200 font-medium leading-relaxed">{message}</span>
        <button
          type="button"
          onClick={onClose}
          className="ml-2 text-zinc-500 hover:text-white transition-colors"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
