"use client";
import { useEffect, useState } from "react";

export default function PageLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setVisible(false), 1600);
    return () => clearTimeout(t);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="splash-screen fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0F0F0F]"
      style={{ pointerEvents: "none" }}
    >
      {/* Glow orb */}
      <div
        className="absolute w-72 h-72 rounded-full blur-3xl opacity-20"
        style={{ background: "radial-gradient(circle, #FF6A00 0%, transparent 70%)" }}
      />
      {/* Brand */}
      <div className="relative z-10 text-center">
        <p className="font-display font-black text-4xl tracking-widest text-white mb-1">
          URBAN DRIP
        </p>
        <p className="text-xs font-display tracking-widest uppercase" style={{ color: "#FF6A00" }}>
          Wear the Street. Own the Style.
        </p>
        {/* Loader bar */}
        <div className="mt-8 w-48 h-0.5 bg-white/10 mx-auto overflow-hidden rounded-full">
          <div
            className="h-full rounded-full"
            style={{
              background: "linear-gradient(90deg, #FF6A00, #FF8C38)",
              animation: "loader-bar 1.4s ease forwards",
            }}
          />
        </div>
      </div>
    </div>
  );
}
