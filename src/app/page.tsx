import type { Metadata } from "next";
import { StaysShowcase } from "@/components/stays/stays-showcase";
import { absoluteUrl, buildMetadata } from "@/lib/seo/meta";

const base = buildMetadata("/");
const ogImage = absoluteUrl("/stays/videos/main-floor.jpg");

export const metadata: Metadata = {
  ...base,
  openGraph: {
    ...base.openGraph,
    images: [{ url: ogImage, alt: "Short term stays in Whitby" }],
  },
  twitter: {
    ...base.twitter,
    images: [ogImage],
  },
};

export default function HomePage() {
  return <StaysShowcase />;
}
