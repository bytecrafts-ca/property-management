"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { shortTermStays } from "@/lib/stays";

/**
 * Old booking links used /short-term-stays/#studio style anchors. Send those to the unit's own page.
 */
export function StaysHashRedirect() {
  const router = useRouter();

  useEffect(() => {
    const slug = window.location.hash.slice(1);
    if (shortTermStays.some((stay) => stay.slug === slug)) {
      router.replace(`/short-term-stays/${slug}`);
    }
  }, [router]);

  return null;
}
