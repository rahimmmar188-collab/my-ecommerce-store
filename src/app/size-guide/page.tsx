"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import CartDrawer from "@/components/CartDrawer";
import AuthModal from "@/components/AuthModal";
import { Footer } from "@/components/Sections";
import { useCartStore } from "@/store/cartStore";
import { motion } from "framer-motion";
import { Ruler } from "lucide-react";

const measurements = [
  { size: "XS", chest: "32–34", length: "26", shoulder: "16", sleeve: "24" },
  { size: "S", chest: "34–36", length: "27", shoulder: "17", sleeve: "24.5" },
  { size: "M", chest: "38–40", length: "28", shoulder: "18", sleeve: "25" },
  { size: "L", chest: "42–44", length: "29", shoulder: "19", sleeve: "25.5" },
  { size: "XL", chest: "46–48", length: "30", shoulder: "20", sleeve: "26" },
  { size: "XXL", chest: "50–52", length: "31", shoulder: "21", sleeve: "26.5" },
];

export default function SizeGuidePage() {
  const [cartOpen, setCartOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const { isOpen: cartStoreOpen, closeCart } = useCartStore();
  const isCartOpen = cartOpen || cartStoreOpen;

  return (
    <div className="min-h-screen bg-bg-primary">
      <Navbar onAuthOpen={() => setAuthOpen(true)} onCartOpen={() => setCartOpen(true)} />

      <div className="pt-24 pb-16 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="flex items-center gap-3 mb-2">
              <Ruler size={24} className="text-accent-teal" />
              <p className="text-xs font-display uppercase tracking-widest text-accent-teal">Fit Guide</p>
            </div>
            <h1 className="font-display font-black text-4xl lg:text-6xl text-white mb-4">Size Guide</h1>
            <p className="text-white/50 text-sm leading-relaxed max-w-2xl mb-12">
              All measurements are in inches. For the best fit, measure your body and compare with the chart below.
              If you&apos;re between sizes, we recommend sizing up for an oversized look or sizing down for a slim fit.
            </p>
          </motion.div>

          {/* Size Chart Table */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="overflow-x-auto mb-16"
          >
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-accent-teal/10 border border-accent-teal/20">
                  <th className="text-left px-6 py-4 text-xs font-display font-bold uppercase tracking-widest text-accent-teal">Size</th>
                  <th className="text-left px-6 py-4 text-xs font-display font-bold uppercase tracking-widest text-accent-teal">Chest (in)</th>
                  <th className="text-left px-6 py-4 text-xs font-display font-bold uppercase tracking-widest text-accent-teal">Length (in)</th>
                  <th className="text-left px-6 py-4 text-xs font-display font-bold uppercase tracking-widest text-accent-teal">Shoulder (in)</th>
                  <th className="text-left px-6 py-4 text-xs font-display font-bold uppercase tracking-widest text-accent-teal">Sleeve (in)</th>
                </tr>
              </thead>
              <tbody>
                {measurements.map((row, i) => (
                  <tr key={row.size} className={`border border-white/5 transition-colors hover:bg-white/5 ${i % 2 === 0 ? "bg-bg-card/50" : ""}`}>
                    <td className="px-6 py-4 font-display font-bold text-white text-sm">{row.size}</td>
                    <td className="px-6 py-4 text-white/60 text-sm font-display">{row.chest}</td>
                    <td className="px-6 py-4 text-white/60 text-sm font-display">{row.length}</td>
                    <td className="px-6 py-4 text-white/60 text-sm font-display">{row.shoulder}</td>
                    <td className="px-6 py-4 text-white/60 text-sm font-display">{row.sleeve}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>

          {/* How to Measure */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.35 }}>
            <h2 className="font-display font-black text-2xl text-white mb-6">How to Measure</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { title: "Chest", desc: "Measure around the fullest part of your chest, keeping the tape horizontal." },
                { title: "Body Length", desc: "Measure from the highest point of your shoulder down to the hem." },
                { title: "Shoulder", desc: "Measure from one shoulder seam to the other across your back." },
                { title: "Sleeve Length", desc: "Measure from the shoulder seam to the end of the cuff." },
              ].map((item) => (
                <div key={item.title} className="bg-bg-card border border-white/5 p-6 hover:border-accent-teal/30 transition-all duration-300">
                  <h3 className="font-display font-bold text-white text-sm mb-2">{item.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <Footer />
      <CartDrawer isOpen={isCartOpen} onClose={() => { setCartOpen(false); closeCart(); }} />
      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
    </div>
  );
}
