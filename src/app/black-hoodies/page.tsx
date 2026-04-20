"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import CartDrawer from "@/components/CartDrawer";
import AuthModal from "@/components/AuthModal";
import { Footer } from "@/components/Sections";
import { getBlackHoodies } from "@/lib/products";
import { useCartStore } from "@/store/cartStore";

export default function BlackHoodiesPage() {
  const [authOpen, setAuthOpen] = useState(false);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const { isOpen: cartStoreOpen, closeCart } = useCartStore();
  const isCartOpen = cartDrawerOpen || cartStoreOpen;

  const blackHoodies = getBlackHoodies();

  return (
    <div className="min-h-screen bg-bg-primary">
      <Navbar onAuthOpen={() => setAuthOpen(true)} onCartOpen={() => setCartDrawerOpen(true)} />

      {/* Dark Hero Banner */}
      <section className="relative pt-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a0a0a] to-bg-primary" />
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: `radial-gradient(circle at 30% 50%, rgba(255,106,0,0.15) 0%, transparent 50%),
                            radial-gradient(circle at 70% 30%, rgba(255,255,255,0.05) 0%, transparent 40%)`
        }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 lg:py-36 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs font-display uppercase tracking-[0.4em] text-accent-teal mb-4 block">
              Urban Drip Exclusive
            </span>
            <h1 className="font-display font-black text-3xl sm:text-5xl lg:text-8xl text-white mb-4 leading-none">
              THE DARKEST
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/80 to-white/40">
                COLLECTION
              </span>
            </h1>
            <p className="text-white/40 text-sm lg:text-base max-w-lg mx-auto font-display">
              All-black everything. Our curated collection of the most premium black hoodies —
              from heavyweight fleece to stealth tech, from cropped to oversized.
            </p>
          </motion.div>

          {/* Floating accent lines */}
          <div className="absolute left-0 top-1/2 w-1/4 h-px bg-gradient-to-r from-transparent to-accent-teal/20" />
          <div className="absolute right-0 top-1/2 w-1/4 h-px bg-gradient-to-l from-transparent to-accent-teal/20" />
        </div>
      </section>

      {/* Stats Bar */}
      <div className="border-y border-white/5 bg-bg-elevated/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-center gap-6 sm:gap-8 lg:gap-16">
          {[
            { value: `${blackHoodies.length}`, label: "Black Hoodies" },
            { value: "450+gsm", label: "Max Weight" },
            { value: "100%", label: "Dark Energy" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-display font-black text-lg text-white">{stat.value}</p>
              <p className="text-[10px] font-display uppercase tracking-widest text-white/30">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <div className="flex items-center justify-between mb-10">
          <div>
            <p className="text-xs font-display uppercase tracking-widest text-accent-teal mb-1">Shop the void</p>
            <h2 className="font-display font-black text-2xl text-white">
              {blackHoodies.length} Black Hoodies
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
          {blackHoodies.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <Footer />
      <CartDrawer isOpen={isCartOpen} onClose={() => { setCartDrawerOpen(false); closeCart(); }} />
      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
    </div>
  );
}
