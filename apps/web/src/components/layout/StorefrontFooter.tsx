"use client";

import { usePathname } from "next/navigation";
import { Footer } from "@/components/layout/Footer";

/** The gallery is a full-viewport experience with no storefront footer. */
export function StorefrontFooter() {
  const pathname = usePathname();
  if (pathname === "/gallery") return null;
  return <Footer />;
}
