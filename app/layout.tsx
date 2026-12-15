import type { Metadata } from "next";
import "./globals.css";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://pigmint.in";
const DESC = "pigmint is a packaging studio. We find what's wrong with your pack, then fix it: packaging design with print-ready dielines, or design and manufacture end to end.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "pigmint | Packaging, solved by design.", template: "%s | pigmint" },
  description: DESC,
  keywords: ["packaging design", "packaging studio", "dieline design", "structural packaging", "packaging manufacturing", "custom boxes", "pigmint"],
  openGraph: { type: "website", siteName: "pigmint", title: "pigmint | Packaging, solved by design.", description: DESC, url: SITE },
  twitter: { card: "summary_large_image", title: "pigmint | Packaging, solved by design.", description: DESC },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "pigmint",
  slogan: "Packaging, solved by design.",
  description: DESC,
  url: SITE,
  email: "santhose@pigmint.in",
  parentOrganization: { "@type": "Organization", name: "Jothi Calendar" },
  makesOffer: [
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Packaging design", description: "Pack audit, packaging design and print-ready dieline files." } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Packaging design and manufacture", description: "Design, prototyping, printing, production and delivery of finished packaging." } },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Outfit:wght@500;600;700&display=swap" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
