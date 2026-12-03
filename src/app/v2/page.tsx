import type { Metadata } from "next";
import { V2Showcase } from "@/components/v2/V2Showcase";

export const metadata: Metadata = {
  title: "Marsa Al Noor | Dubai Marina Waterfront Dining Collection",
  description:
    "Eight distinctive waterfront restaurants, lounges, and beach clubs at Marsa Al Noor, Dubai Marina. Explore menus and reserve your table.",
  icons: {
    icon: "/assets/logos/favicon.svg",
  },
  openGraph: {
    title: "Marsa Al Noor | Dubai Marina Waterfront Dining Collection",
    description:
      "Eight distinctive dining destinations, where exceptional cuisine meets the extraordinary beauty of Dubai.",
    type: "website",
  },
};

export default function V2Page() {
  return <V2Showcase />;
}
