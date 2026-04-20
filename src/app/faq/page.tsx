"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import CartDrawer from "@/components/CartDrawer";
import AuthModal from "@/components/AuthModal";
import { Footer } from "@/components/Sections";
import { useCartStore } from "@/store/cartStore";
import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle, ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  {
    q: "What sizes do your hoodies come in?",
    a: "Our hoodies are available in XS through XXL. We offer a unisex fit that works for everyone. Check our Size Guide page for detailed measurements to find your perfect fit.",
  },
  {
    q: "How long does shipping take?",
    a: "Within Pakistan, orders arrive in 2–4 business days for major cities. International orders take 8–14 business days depending on the destination. All orders include tracking.",
  },
  {
    q: "What is your return policy?",
    a: "We offer a hassle-free 30-day return policy. Items must be unworn, unwashed, and have original tags attached. Simply email us and we'll send you a return label.",
  },
  {
    q: "Are your hoodies true to size?",
    a: "Yes! Our hoodies are true to size with a relaxed fit. If you prefer an oversized look, we recommend sizing up one size. For a slimmer fit, go with your regular size.",
  },
  {
    q: "What fabric are the hoodies made from?",
    a: "Our hoodies are crafted from 380–430gsm premium cotton fleece with a soft brushed interior. The fabric is pre-shrunk and machine washable for easy care.",
  },
  {
    q: "Do you offer international shipping?",
    a: "Yes! We ship worldwide. International shipping rates are flat: $8 for Gulf States, $12 for USA/Canada/UK/Europe, and $15 for the rest of the world.",
  },
  {
    q: "Can I exchange for a different size?",
    a: "Absolutely! If your hoodie doesn't fit, you can exchange it for a different size within 30 days. We'll cover the return shipping for exchanges within Pakistan.",
  },
];

function FAQItem({ faq, isOpen, toggle }: { faq: typeof faqs[0]; isOpen: boolean; toggle: () => void }) {
  return (
    <div className="border border-white/5 hover:border-accent-teal/30 transition-all duration-300">
      <button onClick={toggle} className="w-full flex items-center justify-between p-6 text-left group">
        <span className="font-display font-bold text-sm text-white group-hover:text-accent-teal transition-colors pr-4">{faq.q}</span>
        {isOpen ? <ChevronUp size={18} className="text-accent-teal flex-shrink-0" /> : <ChevronDown size={18} className="text-white/40 flex-shrink-0" />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 text-sm text-white/60 leading-relaxed border-t border-white/5 pt-4">
              {faq.a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQPage() {
  const [cartOpen, setCartOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { isOpen: cartStoreOpen, closeCart } = useCartStore();
  const isCartOpen = cartOpen || cartStoreOpen;

  return (
    <div className="min-h-screen bg-bg-primary">
      <Navbar onAuthOpen={() => setAuthOpen(true)} onCartOpen={() => setCartOpen(true)} />

      <div className="pt-24 pb-16 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="flex items-center gap-3 mb-2">
              <HelpCircle size={24} className="text-accent-teal" />
              <p className="text-xs font-display uppercase tracking-widest text-accent-teal">Help Center</p>
            </div>
            <h1 className="font-display font-black text-4xl lg:text-6xl text-white mb-4">FAQ</h1>
            <p className="text-white/50 text-sm leading-relaxed max-w-2xl mb-12">
              Got questions? We&apos;ve got answers. Here are the most common things our customers ask about.
            </p>
          </motion.div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.05 * i }}
              >
                <FAQItem
                  faq={faq}
                  isOpen={openIndex === i}
                  toggle={() => setOpenIndex(openIndex === i ? null : i)}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
      <CartDrawer isOpen={isCartOpen} onClose={() => { setCartOpen(false); closeCart(); }} />
      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
    </div>
  );
}
