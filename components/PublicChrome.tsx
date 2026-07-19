"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/headers/Header";
import Footer from "@/components/Footer";
import { CartProvider } from "@/components/cart/CartContext";
import { CartFlow } from "@/components/cart/CartFlow";

export function PublicChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "/";
  if (pathname.startsWith("/admin")) return <>{children}</>;
  return (
    <CartProvider brandSlug="diet-proof-atelier">
      <Header />
      <main>{children}</main>
      <Footer />
      <CartFlow />
    </CartProvider>
  );
}
