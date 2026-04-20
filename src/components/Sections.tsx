"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Package, Truck, RefreshCw, DollarSign, Mail, MapPin, Phone } from "lucide-react";

const testimonials = [
  {
    name: "Alex K.",
    city: "Karachi",
    text: "The Midnight Black Hoodie is literally the best hoodie I've ever owned. Build quality is insane for the price.",
    rating: 5,
    avatar: "/images/avatar-alex.jpg",
  },
  {
    name: "Zara M.",
    city: "Lahore",
    text: "Urban Drip gets the streetwear aesthetic perfectly. The hoodies are just flawless. Already ordered my second one!",
    rating: 5,
    avatar: "/images/avatar-zara.jpg",
  },
  {
    name: "James T.",
    city: "Islamabad",
    text: "Quality rivals brands 3x the price. The Flame Orange Hoodie has been my go-to for months. Zero complaints.",
    rating: 5,
    avatar: "/images/avatar-james.jpg",
  },
];

const whyChooseUs = [
  {
    icon: Package,
    title: "Premium Quality Fabric",
    desc: "Every hoodie is crafted from 400–420gsm premium cotton fleece built to last and feel incredible.",
  },
  {
    icon: Truck,
    title: "Fast & Reliable Delivery",
    desc: "Orders shipped within 24 hours across Pakistan. Track your package every step of the way.",
  },
  {
    icon: DollarSign,
    title: "Affordable Streetwear",
    desc: "Premium quality without the premium price tag. Looking great shouldn't break the bank.",
  },
  {
    icon: RefreshCw,
    title: "Easy Returns & Exchanges",
    desc: "Not the right fit? Return or exchange within 30 days — no questions asked.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-12 sm:py-24 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-xs font-display uppercase tracking-widest text-accent-teal mb-3">Social Proof</p>
          <h2 className="font-display font-black text-2xl sm:text-4xl lg:text-5xl text-white">Worn &amp; Approved</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="glass-light border border-white/10 p-6 hover:border-accent-teal/30 transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(t.rating)].map((_, idx) => (
                  <span key={idx} className="text-accent-teal text-sm">★</span>
                ))}
              </div>

              <p className="text-white/70 text-sm leading-relaxed mb-6 italic">
                &ldquo;{t.text}&rdquo;
              </p>

              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full overflow-hidden border border-white/10 flex-shrink-0">
                  <Image src={t.avatar} alt={t.name} fill className="object-cover" />
                </div>
                <div>
                  <p className="font-display font-bold text-sm text-white">{t.name}</p>
                  <p className="text-xs text-white/40 font-display">{t.city}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyChooseUs() {
  return (
    <section className="py-12 sm:py-24 px-4 sm:px-6 bg-bg-secondary">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-xs font-display uppercase tracking-widest text-accent-teal mb-3">Our Promise</p>
          <h2 className="font-display font-black text-2xl sm:text-4xl lg:text-5xl text-white">Why Choose Urban Drip?</h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {whyChooseUs.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="bg-bg-card border border-white/5 p-6 hover:border-accent-teal/30 hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-accent-teal/10 border border-accent-teal/20 flex items-center justify-center mb-5 group-hover:bg-accent-teal/20 transition-colors">
                <item.icon size={22} className="text-accent-teal" />
              </div>
              <h3 className="font-display font-black text-white text-base mb-2">{item.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function DiscountBanner() {
  return (
    <section className="py-4 sm:py-6 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-none"
          style={{
            background: "linear-gradient(135deg, #FF6A00 0%, #FF8C38 60%, #FF6A00 100%)",
          }}
        >
          {/* Decorative circles */}
          <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-white/5" />
          <div className="absolute -bottom-8 -left-8 w-36 h-36 rounded-full bg-black/10" />

          <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-8 py-4 sm:py-6 text-center sm:text-left">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🔥</span>
              <div>
                <p className="font-display font-black text-white text-lg lg:text-xl leading-none">
                  Limited Time Offer
                </p>
                <p className="font-display font-bold text-white/90 text-sm mt-1">
                  Get 20% OFF on All Hoodies!
                </p>
              </div>
            </div>
            <Link
              href="/shop?category=hoodies"
              className="flex-shrink-0 px-8 py-3 bg-black text-white font-display font-black text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 shadow-lg"
            >
              Grab Deal
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email address";
    if (!form.subject.trim()) e.subject = "Subject is required";
    if (!form.message.trim()) e.message = "Message is required";
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitted(true);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section className="py-12 sm:py-24 px-4 sm:px-6 bg-bg-secondary" id="contact">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-xs font-display uppercase tracking-widest text-accent-teal mb-3">Support</p>
          <h2 className="font-display font-black text-2xl sm:text-4xl lg:text-5xl text-white">Get in Touch</h2>
          <p className="text-white/50 mt-4 max-w-md mx-auto">
            Have questions or need help? We&apos;re here for you. Reach out anytime.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            {[
              { icon: Mail, label: "Email", value: "support@urbandrip.com", href: "mailto:support@urbandrip.com" },
              { icon: MapPin, label: "Location", value: "Pakistan", href: null },
              { icon: Phone, label: "Phone", value: "+92 300 1234567", href: "tel:+923001234567" },
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-4 p-5 bg-bg-card border border-white/5 hover:border-accent-teal/30 transition-all duration-300 group">
                <div className="w-11 h-11 bg-accent-teal/10 border border-accent-teal/20 flex items-center justify-center flex-shrink-0 group-hover:bg-accent-teal/20 transition-colors">
                  <item.icon size={18} className="text-accent-teal" />
                </div>
                <div>
                  <p className="text-xs font-display uppercase tracking-widest text-white/40 mb-1">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} className="font-display font-bold text-white hover:text-accent-teal transition-colors">
                      {item.value}
                    </a>
                  ) : (
                    <p className="font-display font-bold text-white">{item.value}</p>
                  )}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-green-500/10 border border-green-500/30 p-8 text-center"
              >
                <div className="w-14 h-14 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-green-400 text-2xl">✓</span>
                </div>
                <p className="font-display font-black text-white text-lg mb-2">Message Sent!</p>
                <p className="text-white/60 text-sm">We&apos;ll reply within 24 hours.</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-xs font-display uppercase tracking-widest text-accent-teal hover:text-white transition-colors"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-display uppercase tracking-widest text-white/50 mb-2">Name</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                      placeholder="Your name"
                      className={`w-full bg-bg-elevated border px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-accent-teal/50 transition-colors font-display ${errors.name ? "border-red-500/70" : "border-white/10"}`}
                    />
                    {errors.name && <p className="text-red-400 text-[10px] mt-1 font-display">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-display uppercase tracking-widest text-white/50 mb-2">Email</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                      placeholder="your@email.com"
                      className={`w-full bg-bg-elevated border px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-accent-teal/50 transition-colors font-display ${errors.email ? "border-red-500/70" : "border-white/10"}`}
                    />
                    {errors.email && <p className="text-red-400 text-[10px] mt-1 font-display">{errors.email}</p>}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-display uppercase tracking-widest text-white/50 mb-2">Subject</label>
                  <input
                    type="text"
                    value={form.subject}
                    onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                    placeholder="How can we help?"
                    className={`w-full bg-bg-elevated border px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-accent-teal/50 transition-colors font-display ${errors.subject ? "border-red-500/70" : "border-white/10"}`}
                  />
                  {errors.subject && <p className="text-red-400 text-[10px] mt-1 font-display">{errors.subject}</p>}
                </div>
                <div>
                  <label className="block text-xs font-display uppercase tracking-widest text-white/50 mb-2">Message</label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    placeholder="Write your message here..."
                    className={`w-full bg-bg-elevated border px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-accent-teal/50 transition-colors font-display resize-none ${errors.message ? "border-red-500/70" : "border-white/10"}`}
                  />
                  {errors.message && <p className="text-red-400 text-[10px] mt-1 font-display">{errors.message}</p>}
                </div>
                <button type="submit" className="btn-primary">
                  Send Message <ArrowRight size={16} />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function StorySection() {
  return (
    <section className="py-12 sm:py-24 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 sm:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative h-[300px] sm:h-[500px]"
        >
          <div className="absolute inset-0 overflow-hidden">
            <Image
              src="/images/hero-main.jpg"
              alt="The Urban Drip Story"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0f0f0f]/50" />
          </div>
          {/* Accent corner */}
          <div className="absolute bottom-0 right-0 w-24 h-24 bg-accent-teal/10 border border-accent-teal/30" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <p className="text-xs font-display uppercase tracking-widest text-accent-teal mb-4">The Urban Drip Story</p>
          <h2 className="font-display font-black text-2xl sm:text-4xl lg:text-5xl text-white leading-tight mb-4 sm:mb-6">
            Built for Urban<br />
            <span className="text-gradient">Explorers.</span>
          </h2>
          <p className="text-white/60 leading-relaxed mb-4">
            Born in the streets of Pakistan, Urban Drip merges street culture with premium craftsmanship. Every stitch, every seam, every hoodie is engineered for the modern city dweller.
          </p>
          <p className="text-white/60 leading-relaxed mb-8">
            We don&apos;t follow trends. We build pieces that outlast them. Premium materials sourced for maximum comfort — assembled with obsessive attention to detail.
          </p>
          <Link href="/about" className="btn-outline inline-flex">
            Our Story <ArrowRight size={14} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) { setError("Please enter your email address"); return; }
    if (!/\S+@\S+\.\S+/.test(email)) { setError("Please enter a valid email address"); return; }
    setError("");
    setSubscribed(true);
  };

  return (
    <section className="py-12 sm:py-24 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="glass border border-white/10 p-6 sm:p-12">
            <p className="text-xs font-display uppercase tracking-widest text-accent-teal mb-4">Stay in the Loop</p>
            <h2 className="font-display font-black text-xl sm:text-3xl lg:text-4xl text-white mb-4">
              Early Access. Drops. Exclusives.
            </h2>
            <p className="text-white/50 mb-8">No spam. Just the drops that matter.</p>
            {subscribed ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-green-500/10 border border-green-500/30 px-6 py-4 text-center"
              >
                <p className="font-display font-bold text-green-400 text-sm">
                  You&apos;re in! Watch for exclusive drops and early access. 🎉
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-3 max-w-md mx-auto">
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={e => { setEmail(e.target.value); setError(""); }}
                    placeholder="your@email.com"
                    className={`flex-1 bg-bg-elevated border px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-accent-teal/50 transition-colors font-display ${error ? "border-red-500/70" : "border-white/10"}`}
                  />
                  <button type="submit" className="btn-primary px-6 whitespace-nowrap">
                    Subscribe
                  </button>
                </div>
                {error && <p className="text-red-400 text-xs font-display text-left">{error}</p>}
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const footerLinkMap: Record<string, string> = {
  "All Hoodies": "/shop?category=hoodies",
  "New Arrivals": "/shop?filter=new",
  "Best Sellers": "/shop?filter=featured",
  "Sale": "/shop?filter=sale",
  "Size Guide": "/size-guide",
  "Shipping Info": "/shipping",
  "Returns": "/returns",
  "FAQ": "/faq",
  "Contact Us": "/#contact",
  "About Urban Drip": "/about",
  "Our Story": "/about",
  "Careers": "/about",
  "Brand Partners": "/about",
};

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-10 sm:py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-10 mb-8 sm:mb-12">
          <div className="col-span-2 md:col-span-1">
            <h3 className="font-display font-black text-2xl tracking-widest text-white mb-1">URBAN DRIP</h3>
            <p className="text-xs font-display text-accent-teal mb-3 tracking-widest">Wear the Street. Own the Style.</p>
            <p className="text-white/40 text-sm leading-relaxed">
              Premium streetwear born in Pakistan. Designed for the streets of Lahore, Karachi & Islamabad.
            </p>
          </div>
          {[
            {
              title: "Shop",
              links: ["All Hoodies", "New Arrivals", "Best Sellers", "Sale"],
            },
            {
              title: "Support",
              links: ["Size Guide", "Shipping Info", "Returns", "FAQ", "Contact Us"],
            },
            {
              title: "Company",
              links: ["About Urban Drip", "Our Story", "Careers", "Brand Partners"],
            },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-display font-bold text-xs uppercase tracking-widest text-white/60 mb-4">{col.title}</h4>
              <ul className="flex flex-col gap-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <Link href={footerLinkMap[link] || "/shop"} className="text-sm text-white/40 hover:text-accent-teal transition-colors font-display">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/30 font-display">© 2026 Urban Drip. All rights reserved.</p>
          <div className="flex gap-6">
            {["Privacy", "Terms", "Cookies"].map((item) => (
              <Link key={item} href="#" className="text-xs text-white/30 hover:text-white font-display transition-colors">
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export function LimitedDrop() {
  return (
    <section className="py-12 sm:py-24 px-4 sm:px-6 my-6 sm:my-12">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden glass border border-accent-teal/20"
        >
          <div className="absolute inset-0 bg-accent-teal/5" />
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent-teal/10 blur-3xl rounded-full" />

          <div className="relative z-10 grid lg:grid-cols-2 gap-0 items-center">
            <div className="p-6 sm:p-10 lg:p-16">
              <span className="inline-block badge-new mb-6">Limited Drop</span>
              <h2 className="font-display font-black text-2xl sm:text-4xl lg:text-6xl text-white leading-none mb-4">
                SS26<br />
                <span className="text-gradient">URBAN</span><br />
                COLLECTION
              </h2>
              <p className="text-white/60 text-sm sm:text-lg mb-6 sm:mb-8">
                SS26 Urban Collection — Limited Edition Drop. Exclusive designs. Worldwide shipping. While stocks last.
              </p>
              <Link href="/shop?filter=new" className="btn-primary">
                Shop the Drop <ArrowRight size={16} />
              </Link>
            </div>
            <div className="relative h-72 lg:h-auto lg:min-h-[480px] overflow-hidden">
              <Image
                src="/images/hero-secondary.jpg"
                alt="SS26 Urban Collection Limited Edition Drop"
                fill
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-bg-card/80 via-transparent to-transparent" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function TheBlackEdit() {
  const blackHoodies = [
    {
      id: "void-oversized-hoodie",
      name: "Void Oversized Hoodie",
      price: 10500,
      tag: "Bestseller",
      image: "/images/midnight-black.jpg",
    },
    {
      id: "shadow-zip-up-hoodie",
      name: "Shadow Zip-Up Hoodie",
      price: 11700,
      tag: "New",
      image: "/images/navy-blue.jpg",
    },
    {
      id: "stealth-tech-hoodie",
      name: "Stealth Tech Hoodie",
      price: 13700,
      tag: "Limited",
      image: "/images/midnight-black-hoodie.png",
    },
    {
      id: "eclipse-heavyweight-hoodie",
      name: "Eclipse Heavyweight",
      price: 14500,
      tag: "Premium",
      image: "/images/midnight-black.jpg",
    },
  ];

  return (
    <section className="py-12 sm:py-24 px-4 sm:px-6 relative overflow-hidden">
      {/* Dark atmospheric background */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg-primary via-black to-bg-primary" />
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(255,255,255,0.03) 0%, transparent 50%),
                            radial-gradient(circle at 80% 30%, rgba(255,106,0,0.05) 0%, transparent 40%)`,
        }}
      />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col lg:flex-row items-end justify-between mb-12 gap-4"
        >
          <div>
            <p className="text-xs font-display uppercase tracking-[0.4em] text-white/30 mb-3">
              All Black Everything
            </p>
            <h2 className="font-display font-black text-2xl sm:text-4xl lg:text-6xl text-white leading-none">
              THE BLACK{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/80 to-white/40">
                EDIT
              </span>
            </h2>
            <p className="text-white/40 text-sm mt-3 max-w-md font-display">
              Our darkest, most premium black hoodie collection. Heavyweight fleece,
              stealth details, and void-black colorways.
            </p>
          </div>
          <Link
            href="/black-hoodies"
            className="btn-outline text-xs py-2 px-6 border-white/20 text-white/60 hover:border-white/50 hover:text-white"
          >
            View All Black Hoodies <ArrowRight size={14} />
          </Link>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {blackHoodies.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link
                href={`/product/${item.id}`}
                className="group relative block overflow-hidden bg-bg-elevated border border-white/5 hover:border-white/15 transition-all duration-500"
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Dark overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

                  {/* Tag */}
                  <span className="absolute top-3 left-3 text-[10px] font-display font-black uppercase tracking-widest text-white bg-white/10 backdrop-blur-sm px-2.5 py-1 border border-white/10">
                    {item.tag}
                  </span>

                  {/* Bottom info */}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="font-display font-bold text-sm text-white mb-1">{item.name}</p>
                    <p className="font-display font-black text-base text-white">PKR {item.price.toLocaleString()}</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Accent line */}
        <div className="mt-12 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>
    </section>
  );
}

interface CompleteTheLookItem {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
}

interface CompleteTheLookProps {
  suggestions: CompleteTheLookItem[];
}

export function CompleteTheLook({ suggestions }: CompleteTheLookProps) {
  if (!suggestions || suggestions.length === 0) return null;

  return (
    <div className="border-t border-white/5 pt-16 mt-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="w-8 h-px bg-accent-teal" />
          <p className="text-xs font-display uppercase tracking-[0.3em] text-accent-teal">Style It</p>
        </div>
        <h2 className="font-display font-black text-2xl text-white mb-8">Complete the Look</h2>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {suggestions.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <Link
              href={`/product/${item.id}`}
              className="group flex gap-4 p-4 bg-bg-elevated border border-white/5 hover:border-accent-teal/30 transition-all duration-300"
            >
              <div className="relative w-20 h-20 flex-shrink-0 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="flex flex-col justify-center">
                <p className="text-[10px] font-display uppercase tracking-widest text-accent-teal/70 mb-1">
                  {item.category}
                </p>
                <p className="font-display font-bold text-sm text-white group-hover:text-accent-teal transition-colors">
                  {item.name}
                </p>
                <p className="font-display font-black text-white/80 text-sm mt-1">PKR {item.price.toLocaleString()}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
