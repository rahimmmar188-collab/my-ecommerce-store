"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import CartDrawer from "@/components/CartDrawer";
import AuthModal from "@/components/AuthModal";
import { Footer } from "@/components/Sections";
import { useCartStore } from "@/store/cartStore";
import { motion } from "framer-motion";
import { RotateCcw, CheckCircle, XCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

const steps = [
  { num: "01", title: "Contact Us", desc: "Email support@urbandrip.com with your order number and reason for return." },
  { num: "02", title: "Get Approval", desc: "We'll review your request and send you a return shipping label within 24 hours." },
  { num: "03", title: "Ship It Back", desc: "Pack the item in its original packaging and drop it off at your nearest courier." },
  { num: "04", title: "Refund Processed", desc: "Once we receive the item, your refund will be processed within 3–5 business days." },
];

export default function ReturnsPage() {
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
              <RotateCcw size={24} className="text-accent-teal" />
              <p className="text-xs font-display uppercase tracking-widest text-accent-teal">Easy Returns</p>
            </div>
            <h1 className="font-display font-black text-4xl lg:text-6xl text-white mb-4">Returns & Exchanges</h1>
            <p className="text-white/50 text-sm leading-relaxed max-w-2xl mb-12">
              Not the right fit or just changed your mind? No worries — we offer a hassle-free 30-day return and exchange policy.
            </p>
          </motion.div>

          {/* Steps */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * i }}
                className="bg-bg-card border border-white/5 p-6 hover:border-accent-teal/30 transition-all duration-300"
              >
                <span className="font-display font-black text-3xl text-accent-teal/20 block mb-3">{step.num}</span>
                <h3 className="font-display font-bold text-white text-sm mb-2">{step.title}</h3>
                <p className="text-white/50 text-xs leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Eligible / Not Eligible */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="grid md:grid-cols-2 gap-6 mb-16">
            <div className="bg-bg-card border border-accent-teal/20 p-8">
              <h3 className="font-display font-bold text-white text-base mb-4 flex items-center gap-2">
                <CheckCircle size={18} className="text-accent-teal" /> Eligible for Returns
              </h3>
              <ul className="space-y-3">
                {[
                  "Unworn items with original tags",
                  "Items returned within 30 days of delivery",
                  "Wrong size or color received",
                  "Defective or damaged products",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-white/60">
                    <CheckCircle size={14} className="text-accent-teal mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-bg-card border border-red-500/20 p-8">
              <h3 className="font-display font-bold text-white text-base mb-4 flex items-center gap-2">
                <XCircle size={18} className="text-red-400" /> Not Eligible
              </h3>
              <ul className="space-y-3">
                {[
                  "Items washed or worn",
                  "Items without original tags or packaging",
                  "Sale items marked as final sale",
                  "Returns requested after 30 days",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-white/60">
                    <XCircle size={14} className="text-red-400 mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }} className="text-center">
            <p className="text-white/50 text-sm mb-4">Still have questions?</p>
            <Link href="/faq" className="btn-primary">
              View FAQ <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </div>

      <Footer />
      <CartDrawer isOpen={isCartOpen} onClose={() => { setCartOpen(false); closeCart(); }} />
      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
    </div>
  );
}
