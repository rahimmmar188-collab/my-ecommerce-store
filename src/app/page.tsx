"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CategoryCards from "@/components/CategoryCards";
import ProductCard from "@/components/ProductCard";
import CartDrawer from "@/components/CartDrawer";
import AuthModal from "@/components/AuthModal";
import Testimonials, { StorySection, Newsletter, Footer, LimitedDrop, WhyChooseUs, DiscountBanner, ContactSection, TheBlackEdit } from "@/components/Sections";
import InstagramStrip from "@/components/InstagramStrip";
import { useCartStore } from "@/store/cartStore";
import { getFeaturedProducts, getNewArrivals, products } from "@/lib/products";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Home() {
  const [cartOpen, setCartOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const { isOpen: cartStoreOpen, closeCart } = useCartStore();

  const featuredProducts = getFeaturedProducts().slice(0, 4);
  const newArrivals = getNewArrivals().slice(0, 4);

  const isCartOpen = cartOpen || cartStoreOpen;
  const handleCartClose = () => {
    setCartOpen(false);
    closeCart();
  };

  return (
    <div className="min-h-screen w-full bg-bg-primary">
      <Navbar
        onAuthOpen={() => setAuthOpen(true)}
        onCartOpen={() => setCartOpen(true)}
      />

      <Hero />

      <CategoryCards />

      {/* Featured Products */}
      <section className="py-12 sm:py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-10"
          >
            <div>
              <p className="text-xs font-display uppercase tracking-widest text-accent-teal mb-2">Curated</p>
              <h2 className="font-display font-black text-2xl sm:text-4xl lg:text-5xl text-white">Featured Pieces</h2>
            </div>
            <Link href="/shop" className="btn-outline inline-flex text-xs py-2 px-6 self-start">
              View All
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <StorySection />

      <TheBlackEdit />

      {/* New Arrivals */}
      <section className="py-12 sm:py-24 px-4 sm:px-6 bg-bg-secondary">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-10"
          >
            <div>
              <p className="text-xs font-display uppercase tracking-widest text-accent-green mb-2">Just Dropped</p>
              <h2 className="font-display font-black text-2xl sm:text-4xl lg:text-5xl text-white">New Arrivals</h2>
            </div>
            <Link href="/shop?filter=new" className="btn-outline inline-flex text-xs py-2 px-6 self-start">
              View All
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {(newArrivals.length >= 4 ? newArrivals : products.slice(0, 4)).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <WhyChooseUs />

      <LimitedDrop />

      <DiscountBanner />

      <Testimonials />

      <Newsletter />

      <ContactSection />

      <InstagramStrip />

      <Footer />

      {/* Modals */}
      <CartDrawer isOpen={isCartOpen} onClose={handleCartClose} />
      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
    </div>
  );
}
