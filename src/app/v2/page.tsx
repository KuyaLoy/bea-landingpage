import type { Metadata } from "next";
import { V2Showcase } from "@/components/v2/V2Showcase";

export const metadata: Metadata = {
  title: "Marsa Al Noor — Concept II | Kinetic Waterfront Dining",
  description:
    "Explore Concept II: an editorial, kinetic luxury showcase for eight Dubai Marina waterfront dining destinations.",
};

export default function V2Page() {
  return <V2Showcase />;
}
