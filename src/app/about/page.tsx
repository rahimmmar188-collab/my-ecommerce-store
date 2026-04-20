"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import CartDrawer from "@/components/CartDrawer";
import AuthModal from "@/components/AuthModal";
import { Footer } from "@/components/Sections";
import { useCartStore } from "@/store/cartStore";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const values = [
  { title: "Quality First", desc: "Every product is crafted from premium fabrics — 380–430gsm cotton fleece that lasts." },
  { title: "Affordable Streetwear", desc: "We cut out the middlemen. Premium quality at prices that make sense." },
  { title: "Community Driven", desc: "Built by the streets, for the streets. Your feedback shapes every new drop." },
  { title: "Sustainable Approach", desc: "We use eco-conscious packaging and ethically sourced materials wherever possible." },
];

export default function AboutPage() {
  const [cartOpen, setCartOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const { isOpen: cartStoreOpen, closeCart } = useCartStore();
  const isCartOpen = cartOpen || cartStoreOpen;

  return (
    <div className="min-h-screen bg-bg-primary">
      <Navbar onAuthOpen={() => setAuthOpen(true)} onCartOpen={() => setCartOpen(true)} />

      {/* Hero */}
      <div className="relative pt-24 pb-24 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#0f0f0f] to-[#130800]" />
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(255,106,0,0.08) 0%, transparent 70%)" }} />
        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-xs font-display uppercase tracking-widest text-accent-teal mb-4">Our Story</p>
            <h1 className="font-display font-black text-5xl lg:text-7xl text-white mb-6">
              ABOUT <span className="text-gradient">URBAN DRIP</span>
            </h1>
            <p className="text-white/50 text-lg leading-relaxed max-w-2xl mx-auto">
              Born in the streets of Pakistan, built for the world. Urban Drip is more than a clothing brand — it&apos;s a movement.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 pb-16">
        {/* Story Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-12 items-center mb-24"
        >
          <div className="relative h-[400px] overflow-hidden">
            <Image src="/images/story.jpg" alt="The Urban Drip Story" fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-bg-primary/40" />
          </div>
          <div>
            <h2 className="font-display font-black text-3xl text-white mb-6">The Beginning</h2>
            <p className="text-white/60 leading-relaxed mb-4">
              Urban Drip started in 2024 with a simple idea: premium streetwear shouldn&apos;t cost a fortune. We saw a gap in the market — people were either paying too much for brand names or settling for low-quality alternatives.
            </p>
            <p className="text-white/60 leading-relaxed mb-4">
              So we built something different. We source the finest cotton fleece, partner with skilled craftsmen, and sell directly to you — no retail markups, no compromises.
            </p>
            <p className="text-white/60 leading-relaxed">
              Today, Urban Drip serves over 2,400 customers across Pakistan and internationally. Every hoodie, every crewneck, every piece is designed with obsessive attention to detail.
            </p>
          </div>
        </motion.div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <h2 className="font-display font-black text-3xl text-white mb-2 text-center">Our Values</h2>
          <p className="text-white/40 text-sm text-center mb-10">What drives everything we do</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * i }}
                className="bg-bg-card border border-white/5 p-6 hover:border-accent-teal/30 hover:-translate-y-1 transition-all duration-300"
              >
                <span className="font-display font-black text-3xl text-accent-teal/20 block mb-3">0{i + 1}</span>
                <h3 className="font-display font-bold text-white text-sm mb-2">{v.title}</h3>
                <p className="text-white/50 text-xs leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="font-display font-black text-3xl text-white mb-4">Ready to Join the Movement?</h2>
          <p className="text-white/50 text-sm mb-8">Explore our collection and find your next favorite piece.</p>
          <Link href="/shop" className="btn-primary">
            Shop the Collection <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>

      <Footer />
      <CartDrawer isOpen={isCartOpen} onClose={() => { setCartOpen(false); closeCart(); }} />
      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
    </div>
  );
}
