/*
Copyright 2026 The TitleGraph Project

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.

*/
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: {
    template: "%s | TitleGraph Standard",
    default: "TitleGraph | The Federated Streaming Catalog Standard",
  },
  description: "An open, decentralized AT Protocol schema for streaming television. Syndicate VOD catalogs, live broadcast events, and commercial availability windows.",
  keywords: ["AT Protocol", "Streaming Metadata", "VOD", "Live TV", "FAST Channels", "Decentralized", "Open Source", "Broadcast Standard", "TitleGraph"],
  authors: [{ name: "The TitleGraph Project", url: "https://titlegraph.org" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://titlegraph.org",
    siteName: "TitleGraph Standard",
    title: "TitleGraph | The Federated Streaming Catalog Standard",
    description: "An open, decentralized data schema built on the AT Protocol for syndicating streaming television metadata and VOD availability.",
    images: [
      {
        url: "/ogimage.png",
        width: 1200,
        height: 630,
        alt: "TitleGraph Open Standard Architecture",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TitleGraph | The Federated Streaming Catalog Standard",
    description: "An open, decentralized data schema built on the AT Protocol for syndicating streaming television metadata.",
    images: ["/ogimage.png"],
  },
  metadataBase: new URL("https://titlegraph.org"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0a0a0a] text-white flex flex-col min-h-screen`}>
        <div className="flex-grow">
          {children}
        </div>

        <footer className="w-full border-t border-white/10 bg-[#0a0a0a]">
          <div className="max-w-5xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-sm text-white/40">
            © {new Date().getFullYear()} The TitleGraph Project. Open source under Apache-2.0.
            </p>
            <a 
              href="https://moonstone.network" 
              target="_blank" 
              rel="noreferrer"
              className="group flex items-center gap-2 text-sm text-white/40 hover:text-white transition-colors"
            >
              Maintained by the architects at 
              <span className="font-semibold text-white/80 group-hover:text-white flex items-center gap-1.5 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="16" height="16" className="group-hover:scale-105 transition-transform fill-current">
                  <polygon points="378.68 338.56 352.24 365 328.23 409.9 305.15 365.92 277.79 338.56 304.23 312.12 328.23 264.17 353.76 313.64 378.68 338.56"/>
                  <polygon points="377.69 164.45 364.85 177.29 353.19 199.09 341.98 177.73 328.7 164.45 341.54 151.61 353.19 128.33 365.59 152.35 377.69 164.45"/>
                  <polygon points="413.04 249.53 396.69 265.88 381.84 293.66 367.55 266.45 350.63 249.53 366.99 233.17 381.84 203.51 397.63 234.11 413.04 249.53"/>
                  <polygon points="433.58 187.59 423.5 197.68 414.34 214.8 405.54 198.03 395.1 187.59 405.19 177.51 414.34 159.22 424.08 178.09 433.58 187.59"/>
                  <circle cx="250" cy="250" r="234" strokeWidth="28" fill="none" stroke="currentColor"/>
                </svg> Moonstone
              </span>
              <span className="opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-[-4px] group-hover:translate-x-0">
                →
              </span>
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}
