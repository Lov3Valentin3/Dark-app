import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Elf Mail — Magical North Pole Pen Pal for Kids",
  description:
    "Connect your child with a magical elf pen pal from Santa's North Pole workshop. Letters, videos, games, and certificates — the most magical Christmas experience for kids!",
  keywords: [
    "elf pen pal",
    "letters from the North Pole",
    "Santa letters",
    "Christmas app for kids",
    "elf friend",
    "Santa pen pal",
    "Christmas magic",
    "North Pole letters",
    "elf mail",
    "Santa workshop",
    "Christmas kids app",
    "magical Christmas",
  ],
  openGraph: {
    title: "Elf Mail — Magical North Pole Pen Pal for Kids",
    description:
      "Your child's very own elf pen pal from the North Pole! Magical letters, videos, games, and more.",
    type: "website",
    locale: "en_US",
    siteName: "Elf Mail",
  },
  twitter: {
    card: "summary_large_image",
    title: "Elf Mail — Magical North Pole Pen Pal for Kids",
    description:
      "Your child's very own elf pen pal from the North Pole! Magical letters, videos, games, and more.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              name: "Elf Mail",
              description:
                "A magical Christmas pen pal app where children exchange letters with an elf from the North Pole.",
              applicationCategory: "EducationalApplication",
              audience: {
                "@type": "PeopleAudience",
                suggestedMinAge: 3,
                suggestedMaxAge: 12,
              },
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "USD",
              },
            }),
          }}
        />
      </head>
      <body className="antialiased np-bg-primary min-h-screen">{children}</body>
    </html>
  );
}
