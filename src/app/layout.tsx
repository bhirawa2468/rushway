import type { Metadata } from "next";
import { Sora, Inter, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/site/theme-provider";

const sora = Sora({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  weight: ["600", "700", "800"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
  weight: ["400"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rushway.space"),
  title: "RUSHWAY® — Lightweight Product Interfaces",
  description:
    "Product & UI Design Studio for SaaS, apps, and interactive stories. Space to rush forward — strong visual, light code, clear flow.",
  keywords: [
    "RUSHWAY",
    "Product Design",
    "UI Design",
    "SaaS Design",
    "Front-end",
    "Design Studio",
    "Lightweight Interfaces",
    "Cosmic Design Studio",
  ],
  authors: [{ name: "RUSHWAY" }],
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: "RUSHWAY® — Lightweight Product Interfaces",
    description:
      "Product & UI Design Studio for SaaS, apps, and interactive stories. Space to rush forward.",
    siteName: "RUSHWAY®",
    type: "website",
    images: ["/og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "RUSHWAY® — Lightweight Product Interfaces",
    description:
      "Product & UI Design Studio for SaaS, apps, and interactive stories.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <head>
        {/* Preconnect to Google Fonts — faster font loading for distant users */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body
        className={`${sora.variable} ${inter.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable} font-sans antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
