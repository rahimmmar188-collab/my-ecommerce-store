"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Zap, Shield, Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 5000, label: "Customers", suffix: "+" },
  { value: 30, label: "Products", suffix: "+" },
  { value: 98, label: "Satisfaction", suffix: "%" },
];

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const startAnimation = () => {
      if (started.current) return;
      started.current = true;
      const duration = 2000;
      const step = target / (duration / 16);
      let current = 0;
      const timer = setInterval(() => {
        current = Math.min(current + step, target);
        setCount(Math.floor(current));
        if (current >= target) clearInterval(timer);
      }, 16);
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) startAnimation();
    });
    if (ref.current) observer.observe(ref.current);

    // Fallback: if observer doesn't fire within 500ms, start anyway
    const fallback = setTimeout(startAnimation, 500);

    return () => {
      observer.disconnect();
      clearTimeout(fallback);
    };
  }, [target]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

export default function Hero() {
  const [bannerDismissed, setBannerDismissed] = useState(true); // start hidden until check

  useEffect(() => {
    const dismissed = sessionStorage.getItem("ud-banner-dismissed");
    if (!dismissed) setBannerDismissed(false);
  }, []);

  const dismissBanner = () => {
    sessionStorage.setItem("ud-banner-dismissed", "1");
    setBannerDismissed(true);
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
      {/* Floating 20% OFF Banner */}
      {!bannerDismissed && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="fixed top-16 left-0 right-0 z-40 bg-accent-teal text-black flex items-center justify-between px-3 sm:px-4 py-2 sm:py-2.5"
        >
          <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs font-display font-black uppercase tracking-widest flex-wrap min-w-0">
            <span>🔥</span>
            <span className="leading-tight">20% OFF All Hoodies!</span>
            <Link href="/shop?category=hoodies" className="underline hover:no-underline">
              Shop Now
            </Link>
          </div>
          <button
            onClick={dismissBanner}
            className="ml-2 sm:ml-4 text-black/70 hover:text-black transition-colors text-xl leading-none font-bold flex-shrink-0 w-8 h-8 flex items-center justify-center"
            aria-label="Close banner"
          >
            ×
          </button>
        </motion.div>
      )}

      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#0f0f0f] to-[#130800]" />
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 80% 60% at 70% 50%, rgba(255,106,0,0.06) 0%, transparent 70%)" }} />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255,106,0,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,106,0,0.4) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative centered-container w-full py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 border border-accent-teal/30 bg-accent-teal/5 mb-6"
            >
              <Zap size={12} className="text-accent-teal" />
              <span className="text-xs font-display font-bold uppercase tracking-widest text-accent-teal">
                SS26 Collection — Now Available
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-display font-black text-[28px] sm:text-4xl md:text-5xl lg:text-7xl xl:text-8xl leading-none tracking-tight mb-6"
            >
              PREMIUM{" "}
              <span className="text-gradient">HOODIES</span>
              <br />
              FOR MODERN{" "}
              <span className="text-gradient">STREETWEAR</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="text-white/60 text-lg leading-relaxed max-w-md mb-8"
            >
              Born in Pakistan. Worn worldwide. Discover high-quality streetwear designed for comfort, confidence, and the streets of Lahore, Karachi & Islamabad.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-10 sm:mb-12"
            >
              <Link href="/shop" className="btn-primary w-full sm:w-auto justify-center">
                Shop Now <ArrowRight size={16} />
              </Link>
              <Link href="/shop?filter=new" className="btn-outline w-full sm:w-auto justify-center">
                New Arrivals
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex gap-6 sm:gap-8"
            >
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="font-display font-black text-xl sm:text-2xl text-accent-teal">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-xs font-display uppercase tracking-widest text-white/40 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex flex-wrap gap-4 mt-8"
            >
              {[
                { icon: Shield, text: "Easy Returns & Exchanges" },
                { icon: Star, text: "4.8★ Rated" },
              ].map((b) => (
                <div key={b.text} className="flex items-center gap-1.5 text-xs text-white/40 font-display">
                  <b.icon size={14} className="text-accent-teal" />
                  {b.text}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            <div className="relative h-[600px]">
              {/* Glow behind image */}
              <div className="absolute inset-0 bg-accent-teal/10 blur-3xl rounded-full scale-75 translate-y-10" />

              {/* Main image */}
              <div className="relative z-10 h-full w-full overflow-hidden">
                <Image
                  src="/images/hero-main.jpg"
                  alt="Urban Drip — Premium Streetwear"
                  fill
                  className="object-cover object-top"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-[#0f0f0f]/80" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f]/90 via-transparent to-transparent" />
              </div>

              {/* Floating product card */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-8 left-4 z-20 glass border border-white/10 p-4 max-w-[210px]"
              >
                <p className="text-xs font-display uppercase tracking-widest text-accent-teal mb-1">New Drop</p>
                <p className="text-sm font-display font-bold text-white">Midnight Black Hoodie</p>
                <p className="text-lg font-display font-black text-white mt-1">PKR 8,500</p>
                <Link href="/product/midnight-black-hoodie" className="mt-3 block btn-primary text-xs py-2 px-4 text-center">
                  Shop Now
                </Link>
              </motion.div>

              {/* Secondary floating image */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                className="absolute top-12 -right-4 z-20 w-28 h-36 overflow-hidden border border-white/10 shadow-xl"
              >
                <Image
                  src="/images/hero-secondary.jpg"
                  alt="Urban Drip Style"
                  fill
                  className="object-cover"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator — hidden on mobile */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 hidden lg:flex"
      >
        <span className="text-xs font-display uppercase tracking-widest text-white/30">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-accent-teal/60 to-transparent" />
      </motion.div>
    </section>
  );
}
