import type { Metadata } from "next";
import { StaysShowcase } from "@/components/stays/stays-showcase";
import { buildMetadata } from "@/lib/seo/meta";

export const metadata: Metadata = buildMetadata("/short-term-stays");

export default function ShortTermStaysPage() {
  return <StaysShowcase includeHashRedirect />;
}
