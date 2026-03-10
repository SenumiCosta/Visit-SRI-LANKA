import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Image from "next/image";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Visit Sri Lanka",
  description:
    "Plan unforgettable trips in Sri Lanka: pick an area, choose places, see weather, and get an optimized route.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-zinc-950 text-zinc-50`}
      >
        <div className="relative min-h-dvh">
          {/* Background watermark logo (above glow, below content) */}
          <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
            <div className="absolute inset-0 opacity-[0.18] saturate-125 contrast-110">
              <Image
                src="/visit-sri-lanka-logo.png"
                alt=""
                fill
                priority
                className="object-contain"
                style={{ objectPosition: "70% 42%" }}
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/80 via-zinc-950/35 to-zinc-950/80" />
          </div>
          <div className="relative z-10">
          <header className="sticky top-0 z-20 border-b border-white/10 bg-black/50 backdrop-blur-md">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-400 text-sm font-extrabold text-white ring-1 ring-emerald-300/40 shadow-lg shadow-emerald-500/30">
                  VS
                </div>
                <div className="leading-tight">
                  <div className="text-xl font-bold tracking-tight">
                    <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                      Visit Sri Lanka
                    </span>
                  </div>
                  <div className="text-sm text-gray-400">
                    Area picks • Weather • Optimized routes
                  </div>
                </div>
              </div>
              <div className="text-xs text-zinc-300">
               
              </div>
            </div>
            <div className="h-px w-full bg-gradient-to-r from-emerald-400/0 via-emerald-400/35 to-fuchsia-400/0" />
          </header>
          {children}
          <footer className="border-t border-white/10">
            <div className="mx-auto max-w-6xl px-4 py-8 text-xs text-zinc-400">
              Data is curated for planning. Travel times and conditions can vary.
            </div>
          </footer>
          </div>
        </div>
      </body>
    </html>
  );
}
