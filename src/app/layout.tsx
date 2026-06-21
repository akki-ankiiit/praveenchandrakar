import type { Metadata } from "next";
import { Inter_Tight, DM_Sans, Space_Grotesk } from "next/font/google";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import "./globals.css";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Praveen Chandrakar | Mechanical Design Engineer",
  description: "Mechanical Design Engineer specializing in SolidWorks, Reverse Engineering, FEA, Product Development and Industrial Engineering.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${interTight.variable} ${dmSans.variable} ${spaceGrotesk.variable} dark`} style={{ colorScheme: "dark" }}>
      <body className="font-sans bg-[var(--color-background)] text-[var(--color-primary)] antialiased selection:bg-[var(--color-accent-1)] selection:text-[var(--color-background)]">
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
