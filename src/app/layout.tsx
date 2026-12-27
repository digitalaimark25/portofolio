import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portofolio-nine-mauve-22.vercel.app"),
  title: "Mark Albert — Web Apps & Digital Systems for Local Businesses",
  description:
    "Custom web apps, booking systems, and digital operations turning manual bookings, paper tracking, and scattered orders into fast, automated web apps.",
  openGraph: {
    title: "Mark Albert — Web Apps & Digital Systems",
    description:
      "Custom web apps, booking systems, and digital operations for restaurants, gyms, car washes, rental fleets, and retail stores.",
    url: "/",
    siteName: "Mark Albert",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Mark Albert — Custom Web Apps, Booking Systems & Digital Operations for Local Businesses",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mark Albert — Web Apps & Digital Systems",
    description:
      "Custom web apps, booking systems, and digital operations for restaurants, gyms, car washes, rental fleets, and retail stores.",
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#09090B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${plusJakarta.variable} ${ibmPlexArabic.variable} dark`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[#09090B] text-zinc-100 antialiased selection:bg-emerald-500/30 selection:text-emerald-100">
        {children}
      </body>
    </html>
  );
}
