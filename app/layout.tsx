import type { Metadata } from "next";
import { Shantell_Sans, Bagel_Fat_One, Imperial_Script } from "next/font/google";
import "./globals.css";

// Body font: playful handwriting that's still easy to read
const shantell = Shantell_Sans({
  subsets: ["latin"],
  variable: "--font-nunito",
});

// Display font: chunky hand-drawn letters for the big headline
const chewy = Bagel_Fat_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

// Brand name font: calligraphic, close to the logo lettering
const brandScript = Imperial_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-brand",
});

export const metadata: Metadata = {
  title: "Eleanor Belle | A creative house for curious minds",
  description:
    "Craft kits that teach kids real careers. Fashion Designer, coming soon.",
  openGraph: {
    title: "Eleanor Belle",
    description:
      "Craft kits that teach kids real careers. Fashion Designer, coming soon.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${shantell.variable} ${chewy.variable} ${brandScript.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}