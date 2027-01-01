import type { Metadata, Viewport } from "next";
import { Outfit, Gidugu } from "next/font/google";
import "./globals.css";
import { Footer, Navbar } from "./components";
import { MotionProvider } from "./MotionProvider";

const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-outfit",
  preload: true,
});

const gidugu = Gidugu({
  weight: "400",
  subsets: ["telugu", "latin"],
  display: "swap",
  variable: "--font-gidugu",
  preload: false,
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0466c8",
};

export const metadata: Metadata = {
  title: "Epaphras Ministries | A Life of Example",
  description:
    "Epaphras Ministries — Spreading the love of Christ and transforming lives through faith and service since 1998. Join us for worship across Hyderabad and live on DEVUNI SPARSHA.",
  keywords: [
    "Epaphras Ministries",
    "Devuni Sparsha",
    "Church Hyderabad",
    "Pedda Amberpet",
    "Bhagyalatha",
    "Chintal",
    "Anajpur",
    "Spiritual Growth",
    "Worship",
    "Faith",
  ],
  metadataBase: new URL("https://www.epaphra.org"),
  openGraph: {
    title: "Epaphras Ministries | A Life of Example",
    description:
      "Spreading the love of Christ and transforming lives through faith and service since 1998. A New Year • A New Hope • A New Beginning.",
    url: "https://www.epaphra.org/",
    siteName: "Epaphras Ministries",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${outfit.variable} ${gidugu.variable}`}
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className={`${outfit.className} antialiased overflow-x-hidden`}>
        <MotionProvider>
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <Navbar />
          <div id="main-content" className="min-h-screen">
            {children}
          </div>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
