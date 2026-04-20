import type { Metadata } from "next";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "@/context/AuthContext";
import HydrationProvider from "@/components/HydrationProvider";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import "./globals.css";

export const metadata: Metadata = {
  title: "URBAN DRIP — Premium Streetwear Pakistan | Wear the Street. Own the Style.",
  description:
    "Urban Drip offers premium hoodies and streetwear born in Pakistan. Shop high-quality hoodies in PKR with fast delivery and easy returns across Lahore, Karachi & Islamabad.",
  keywords: "urban drip, premium hoodies, streetwear, hoodie store, Pakistan streetwear, Pakistani hoodies, PKR hoodies, Lahore fashion, Karachi streetwear",
  openGraph: {
    title: "URBAN DRIP — Wear the Street. Own the Style.",
    description: "Premium hoodies designed for comfort, style, and everyday confidence. Born in Pakistan.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="w-full">
        <AuthProvider>
          <HydrationProvider>
            {children}
            <FloatingWhatsApp />
          </HydrationProvider>
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: "#1F1F1F",
                color: "#fff",
                border: "1px solid rgba(255,106,0,0.4)",
                borderRadius: "8px",
                fontFamily: "'Poppins', sans-serif",
                fontSize: "13px",
              },
              success: {
                iconTheme: { primary: "#FF6A00", secondary: "#fff" },
              },
            }}
          />
        </AuthProvider>
      </body>
    </html>
  );
}
