import { Suspense } from "react";
import ShopContent from "./ShopContent";

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen" style={{ background: "#0f0f0f", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ fontFamily: "monospace", color: "rgba(255,255,255,0.3)", textTransform: "uppercase", letterSpacing: "0.1em" }}>
            Loading...
          </div>
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}
