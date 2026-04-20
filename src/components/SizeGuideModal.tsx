"use client";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const measurements = [
  { size: "XS", chest: "32–34", length: "26", shoulder: "16", sleeve: "24" },
  { size: "S", chest: "34–36", length: "27", shoulder: "17", sleeve: "24.5" },
  { size: "M", chest: "38–40", length: "28", shoulder: "18", sleeve: "25" },
  { size: "L", chest: "42–44", length: "29", shoulder: "19", sleeve: "25.5" },
  { size: "XL", chest: "46–48", length: "30", shoulder: "20", sleeve: "26" },
  { size: "XXL", chest: "50–52", length: "31", shoulder: "21", sleeve: "26.5" },
];

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SizeGuideModal({ isOpen, onClose }: SizeGuideModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3 }}
            className="relative w-full max-w-2xl glass border border-white/10 p-6 sm:p-8 max-h-[85vh] overflow-y-auto"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>

            <h2 className="font-display font-black text-2xl text-white mb-1">Size Guide</h2>
            <p className="text-xs text-white/40 font-display mb-6">All measurements in inches</p>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-accent-teal/10 border border-accent-teal/20">
                    <th className="text-left px-4 py-3 text-xs font-display font-bold uppercase tracking-widest text-accent-teal">Size</th>
                    <th className="text-left px-4 py-3 text-xs font-display font-bold uppercase tracking-widest text-accent-teal">Chest</th>
                    <th className="text-left px-4 py-3 text-xs font-display font-bold uppercase tracking-widest text-accent-teal">Length</th>
                    <th className="text-left px-4 py-3 text-xs font-display font-bold uppercase tracking-widest text-accent-teal">Shoulder</th>
                    <th className="text-left px-4 py-3 text-xs font-display font-bold uppercase tracking-widest text-accent-teal">Sleeve</th>
                  </tr>
                </thead>
                <tbody>
                  {measurements.map((row, i) => (
                    <tr key={row.size} className={`border border-white/5 ${i % 2 === 0 ? "bg-white/[0.02]" : ""}`}>
                      <td className="px-4 py-3 font-display font-bold text-white text-sm">{row.size}</td>
                      <td className="px-4 py-3 text-white/60 text-sm font-display">{row.chest}</td>
                      <td className="px-4 py-3 text-white/60 text-sm font-display">{row.length}</td>
                      <td className="px-4 py-3 text-white/60 text-sm font-display">{row.shoulder}</td>
                      <td className="px-4 py-3 text-white/60 text-sm font-display">{row.sleeve}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-xs text-white/30 font-display mt-4">
              Tip: If you&apos;re between sizes, size up for a relaxed fit or size down for a slim fit.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
