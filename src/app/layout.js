/* Bagian Sindi Seftiani */

import "./globals.css";
import { Plus_Jakarta_Sans } from "next/font/google";
import Navigasi from "@/components/Navigasi";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
});

export const metadata = {
  title: "ReLoka | Preloved Fashion",
  description: "Marketplace fashion preloved yang mudah dan terpercaya.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={jakarta.variable}>
      <body className="font-sans">
        <Navigasi />
        <main className="pb-20 md:pb-0">{children}</main>
      </body>
    </html>
  );
}