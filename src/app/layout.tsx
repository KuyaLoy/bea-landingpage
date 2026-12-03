import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Marsa Al Noor | Waterfront Dining Collection — Dubai Marina",
  description:
    "Discover eight signature waterfront restaurants, beach clubs, and sky lounges at Marsa Al Noor in Dubai Marina & Palm Crescent.",
  openGraph: {
    title: "Marsa Al Noor | Waterfront Dining Collection",
    description:
      "Eight distinct culinary destinations along the Dubai Marina waterfront. Reserve your table directly.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
