"use client";
import { useEffect } from "react";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { useRecentlyViewedStore } from "@/store/recentlyViewedStore";

export default function HydrationProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Manually trigger rehydration of persisted stores after mount
    useCartStore.persist.rehydrate();
    useWishlistStore.persist.rehydrate();
    useRecentlyViewedStore.persist.rehydrate();
  }, []);

  return <>{children}</>;
}
