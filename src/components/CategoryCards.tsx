"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const categories = [
  {
    label: "Hoodies",
    sub: "Premium Streetwear Collection",
    href: "/shop?category=hoodies",
    image: "/images/hoodie.jpg",
    accent: "#FF6A00",
  },
  {
    label: "Sweatshirts",
    sub: "Crewneck Essentials",
    href: "/shop?category=sweatshirts",
    image: "/images/hero-female.jpg",
    accent: "#FF8C38",
  },
  {
    label: "Joggers",
    sub: "Street-Ready Bottoms",
    href: "/shop?category=joggers",
    image: "/images/sneaker.jpg",
    accent: "#E85D04",
  },
  {
    label: "Accessories",
    sub: "Beanies, Caps & Bags",
    href: "/shop?category=accessories",
    image: "/images/accessories-category.jpg",
    accent: "#F48C06",
  },
];

export default function CategoryCards() {
  return (
    <section className="py-12 sm:py-24 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <p className="text-xs font-display uppercase tracking-widest text-accent-teal mb-2">Collections</p>
          <h2 className="font-display font-black text-2xl sm:text-4xl lg:text-5xl text-white">Shop by Category</h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <Link
                href={cat.href}
                className="group relative block h-48 sm:h-72 lg:h-96 overflow-hidden"
                style={{ boxShadow: `0 0 0 1px rgba(255,255,255,0.08)` }}
              >
                <Image
                  src={cat.image}
                  alt={cat.label}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                  style={{ background: `radial-gradient(ellipse at center, ${cat.accent} 0%, transparent 70%)` }}
                />

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-6">
                  <p className="text-[9px] sm:text-xs font-display uppercase tracking-widest mb-1 sm:mb-2" style={{ color: cat.accent }}>
                    {cat.sub}
                  </p>
                  <h3 className="font-display font-black text-lg sm:text-3xl text-white mb-2 sm:mb-4">{cat.label}</h3>
                  <div className="hidden sm:flex items-center gap-2 text-sm font-display font-bold uppercase tracking-widest text-white/60 group-hover:text-white transition-colors">
                    Explore <ArrowRight size={14} className="transform group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>

                {/* Corner accent */}
                <div
                  className="absolute top-4 right-4 w-8 h-8 opacity-0 group-hover:opacity-100 transition-all duration-300"
                  style={{
                    background: cat.accent,
                    clipPath: "polygon(0 0, 100% 0, 100% 100%)",
                  }}
                />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
