import type { Metadata, Viewport } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { site } from "@/lib/site";
import "./globals.css";

const serif = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], variable: "--f-serif" });
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--f-sans" });

export const metadata: Metadata = {
  // The live address, so link previews (WhatsApp, Facebook) find the photo. Change it if a domain is added.
  metadataBase: new URL("https://vdreamzcaters.com"),
  title: "VDreamz Caters · Catering in Koyambedu, Chennai",
  description:
    "Catering for weddings, engagements, birthday parties, receptions, housewarmings and corporate events across Chennai. ISO 9001:2015, FSSAI licensed, door delivery.",
  icons: { icon: "/mascot.png" },
  // The share picture itself is app/opengraph-image.tsx.
  openGraph: {
    title: "VDreamz Caters · Taste the difference",
    description: "Catering for every celebration in Chennai.",
    type: "website",
    siteName: "VDreamz Caters",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#FAF6EE" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FoodEstablishment",
  name: site.name,
  slogan: site.tagline,
  telephone: `+${site.phoneIntl}`,
  email: site.email,
  servesCuisine: "South Indian",
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address.line1}, ${site.address.line2}`,
    addressLocality: site.address.city,
    postalCode: site.address.pin,
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
        <Analytics />
        {/* Vercel Speed Insights, the plain-script way (no package needed): Vercel serves this script. */}
        <Script id="speed-insights-queue" strategy="afterInteractive">
          {`window.si = window.si || function () { (window.siq = window.siq || []).push(arguments); };`}
        </Script>
        <Script src="/_vercel/speed-insights/script.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
