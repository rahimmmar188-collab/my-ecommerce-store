"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { Camera } from "lucide-react";

const images = [
  "/images/hero-male.jpg",
  "/images/hoodie.jpg",
  "/images/hero-female.jpg",
  "/images/windbreaker.jpg",
  "/images/hero-male2.jpg",
  "/images/jacket.jpg",
];

export default function InstagramStrip() {
  return (
    <section className="py-10 sm:py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-6 sm:mb-8"
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            <Camera size={20} className="text-accent-teal" />
            <p className="text-xs font-display uppercase tracking-widest text-accent-teal">Follow the Drip</p>
          </div>
          <h2 className="font-display font-black text-xl sm:text-2xl lg:text-3xl text-white">Tag us <span className="text-gradient">@urbandrip</span></h2>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
          {images.map((img, i) => (
            <motion.a
              key={i}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.06 * i }}
              className="relative aspect-square overflow-hidden group cursor-pointer"
            >
              <Image src={img} alt={`Urban Drip Style ${i + 1}`} fill className="object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors duration-300 flex items-center justify-center">
                <Camera size={24} className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
