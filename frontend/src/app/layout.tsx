import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { WalletContextProvider } from "@/contexts/wallet-provider";
import { Footer } from "@/components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pacicopy.xyz"),
  title: "PaciCopy.xyz",
  description: "PaciCopy — copy elite traders on Pacifica with seamless execution.",
  openGraph: {
    title: "PaciCopy.xyz",
    description: "Copy elite traders on Pacifica with seamless execution.",
    url: "https://pacicopy.xyz",
    siteName: "PaciCopy",
    images: [
      { url: "/og.svg", width: 1200, height: 630, alt: "PaciCopy — Calm waters. Strong signals." },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PaciCopy.xyz",
    description: "Copy elite traders on Pacifica with seamless execution.",
    images: ["/og.svg"],
  },
  icons: {
    icon: [
      { url: "/icon.svg?v=2", type: "image/svg+xml" },
      { url: "/icon.png?v=2", type: "image/png", sizes: "32x32" },
    ],
    shortcut: ["/icon.png?v=2"],
    apple: [{ url: "/icon.png?v=2" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <WalletContextProvider>
          <div className="min-h-screen flex flex-col bg-slate-950">
            <div className="flex-1">
              {children}
            </div>
            <Footer />
          </div>
        </WalletContextProvider>
      </body>
    </html>
  );
}
