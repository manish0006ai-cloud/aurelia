import type { Metadata } from "next";
import { Inter, Space_Grotesk, Cormorant_Garamond, Manrope } from "next/font/google";
import SmoothScroll from "@/components/animations/SmoothScroll";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";
import CinematicLoader from "@/components/animations/CinematicLoader";
import "./globals.css";

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-numbers",
  subsets: ["latin"],
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-buttons",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ZenX Salon | Premium Beauty & Hair Experience",
  description: "An immersive digital luxury experience for ZenX Salon, offering premium beauty services, hair styling, and exclusive transformations.",
  metadataBase: new URL("https://zenxsalon.com"),
  openGraph: {
    title: "ZenX Salon | Premium Beauty & Hair Experience",
    description: "An immersive digital luxury experience for ZenX Salon.",
    url: "https://zenxsalon.com",
    siteName: "ZenX Salon",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "ZenX Salon - Luxury Digital Experience",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ZenX Salon | Premium Beauty & Hair Experience",
    description: "An immersive digital luxury experience for ZenX Salon.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${cormorantGaramond.variable} ${manrope.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <CinematicLoader />
          <SmoothScroll>
            {/* Accessibility: Skip to main content */}
            <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:p-4 focus:bg-surface focus:text-foreground">
              Skip to content
            </a>
            <Header />
            <main id="main-content" className="min-h-screen">
              {children}
            </main>
            <Footer />
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
