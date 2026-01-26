import type { Metadata } from "next";
import { Oswald, Inter } from "next/font/google";
import "./globals.css";

const oswald = Oswald({ 
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "RizzPics.ai - Turn Selfies into Dates",
  description: "The #1 AI Photo Enhancer for Men. Fix your dating profile in seconds.",
  icons: {
    icon: "/logo.svg",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${oswald.variable} ${inter.variable}`}>
      <body className="antialiased min-h-screen flex flex-col font-sans bg-black text-white relative overflow-x-hidden selection:bg-[var(--color-primary)] selection:text-black">
        {/* Noise Texture Overlay */}
        <div className="fixed inset-0 z-[9999] pointer-events-none opacity-[0.03] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat"></div>
        
        {children}
      </body>
    </html>
  );
}
