"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import CartDrawer from "@/components/CartDrawer";
import AuthModal from "@/components/AuthModal";
import { Footer } from "@/components/Sections";
import { useCartStore } from "@/store/cartStore";
import { motion } from "framer-motion";
import { Truck, Globe, Clock, Package } from "lucide-react";

const shippingZones = [
  { region: "Pakistan (Major Cities)", delivery: "2–4 Business Days", cost: "Free over PKR 5,000 / $20", icon: Truck },
  { region: "Pakistan (Other Areas)", delivery: "4–7 Business Days", cost: "PKR 250 / $1", icon: Package },
  { region: "UAE, Saudi Arabia, Gulf States", delivery: "5–9 Business Days", cost: "$8 flat rate", icon: Globe },
  { region: "USA, Canada, UK, Europe", delivery: "8–14 Business Days", cost: "$12 flat rate", icon: Globe },
  { region: "Rest of World", delivery: "10–18 Business Days", cost: "$15 flat rate", icon: Globe },
];

export default function ShippingPage() {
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
              <Truck size={24} className="text-accent-teal" />
              <p className="text-xs font-display uppercase tracking-widest text-accent-teal">Delivery Info</p>
            </div>
            <h1 className="font-display font-black text-4xl lg:text-6xl text-white mb-4">Shipping</h1>
            <p className="text-white/50 text-sm leading-relaxed max-w-2xl mb-12">
              We ship worldwide from our warehouse in Pakistan. All orders are packed within 24 hours and shipped via trusted courier services.
            </p>
          </motion.div>

          {/* Shipping Zones */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="space-y-4 mb-16">
            {shippingZones.map((zone, i) => (
              <motion.div
                key={zone.region}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * i }}
                className="bg-bg-card border border-white/5 p-6 flex flex-col sm:flex-row sm:items-center gap-4 hover:border-accent-teal/30 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-accent-teal/10 border border-accent-teal/20 flex items-center justify-center flex-shrink-0">
                  <zone.icon size={20} className="text-accent-teal" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display font-bold text-white text-sm mb-1">{zone.region}</h3>
                  <div className="flex flex-wrap gap-4 text-xs text-white/50 font-display">
                    <span className="flex items-center gap-1.5"><Clock size={12} className="text-accent-teal" /> {zone.delivery}</span>
                    <span>{zone.cost}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Extra Info */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}>
            <h2 className="font-display font-black text-2xl text-white mb-6">Tracking & Updates</h2>
            <div className="bg-bg-card border border-white/5 p-8">
              <ul className="space-y-4">
                {[
                  "Once your order ships, you'll receive a tracking number via email and SMS.",
                  "All domestic orders within Pakistan include free tracking.",
                  "International orders are shipped with full tracking and insurance.",
                  "For bulk orders (5+ items), contact us for custom shipping rates.",
                  "Orders placed before 2 PM PKT are shipped the same day.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-white/60">
                    <div className="w-1.5 h-1.5 bg-accent-teal rounded-full mt-1.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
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
