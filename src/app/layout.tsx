import type { Metadata } from "next";
import { Inter } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

/* With the optical size axis, large text uses the Inter Display shapes of the reference theme. */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Infinity Arthvishva",
  description: "Financial Solutions Platform for Investment and Finance",
  keywords: ["investment", "finance", "arthvishva", "infinity", "wealth"],
  authors: [{ name: "Infinity Arthvishva" }],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
