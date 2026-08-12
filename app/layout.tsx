// app/layout.tsx
import type { Metadata } from "next";
import { Pacifico, Patrick_Hand } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/global/Navbar";
import Footer from "@/components/global/Footer";

const pacifico = Pacifico({
  variable: "--font-pacifico",
  subsets: ["latin"],
  weight: ["400"],
});

const patrickHand = Patrick_Hand({
  variable: "--font-patrick-hand",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Fruitlok Flavours | Premium Freeze-Dried Tropical Fruit Ingredients",
  description:
    "B2B supplier of premium freeze-dried tropical fruit powders and pieces for food manufacturers. Jackfruit, Mango, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${pacifico.variable} ${patrickHand.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans text-foreground bg-background">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}