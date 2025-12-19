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

export const metadata = {
  title: "Preet & Sonz | Premium Beds Ecommerce",
  description:
    "Preet & Sonz offers premium quality beds crafted for comfort, style, and durability. Discover modern, elegant furniture designed to elevate your bedroom space.",
  openGraph: {
    title: "Preet & Sonz | Premium Beds for Modern Homes",
    description:
      "Preet & Sonz – Coming Soon! Premium beds and furniture crafted for luxury and comfort. Designed for modern bedroom aesthetics.",
    url: "https://www.preetandsonz.shop",
    siteName: "Preet & Sonz",
    images: [
      {
        url: "https://www.preetandsonz.shop/preetandsonz.png",
        width: 1200,
        height: 630,
        alt: "Preet & Sonz Premium Bed Furniture Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Preet & Sonz | Premium Beds for Modern Homes",
    description:
      "Preet & Sonz – Coming Soon! Premium beds and furniture crafted for comfort and style. Launching on https://www.preetandsonz.com",
    images: ["https://www.preetandsonz.shop/preetandsonz.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* SEO Title & Description */}
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="keywords"
          content="Premium Beds, Luxury Beds India, Modern Furniture, Bedroom Beds, Online Bed Shopping, Preet & Sonz"
        />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Preet & Sonz Furniture" />

        {/* Favicon + Theme */}
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#3a2418" />

        {/* OG Tags (for social share) */}
        <meta
          property="og:title"
          content="Preet & Sonz | Premium Beds for Modern Homes"
        />
        <meta
          property="og:description"
          content="Preet & Sonz – Coming Soon! Premium beds crafted for comfort, style and modern bedroom design."
        />
        <meta property="og:image" content="/preetandsonz.png" />
        <meta property="og:type" content="website" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#FAF8F5] text-[#272629]`}
      >
        {children}

        {/* JSON-LD Structured Data (Brand + Organization) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Preet & Sonz",
              url: "https://www.preetandsonz.shop",
              logo: "https://www.preetandsonz.shop/preetandsonz.png",
              sameAs: [
                "https://www.instagram.com/preetandsonz",
                "https://www.facebook.com/preetandsonz",
              ],
              description:
                "Preet & Sonz – Premium beds and furniture crafted for comfort, durability and style. Coming soon!",
              contactPoint: [
                {
                  "@type": "ContactPoint",
                  contactType: "customer support",
                  telephone: "+91 74950 96534",
                  email: "support@preetandsonz.com",
                  areaServed: "IN",
                },
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
