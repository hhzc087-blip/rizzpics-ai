import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RizzPics.ai - AI Dating Photo Fixer for Men",
  description: "Stop Getting Left-Swiped. Turn Your Selfies into Dates.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
