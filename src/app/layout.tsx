import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://riteshreet.lovable.app"),
  title: "Ananta & Shantanu | Wedding Invitation",
  description: "Join Ananta & Shantanu to celebrate their wedding on 1 & 2 February 2027 at Vetiver Grand, Jabalpur.",
  openGraph: {
    title: "Ananta & Shantanu | Wedding Invitation",
    description: "A celebration of love in Jabalpur, 1 & 2 February 2027.",
    type: "website",
    images: ["/images/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ananta & Shantanu | Wedding Invitation",
    description: "Join Ananta & Shantanu to celebrate their wedding on 1 & 2 February 2027 at Vetiver Grand, Jabalpur.",
    images: ["/images/og-image.png"],
  },
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@300;400;500;600&family=Great+Vibes&family=Lora:wght@500;600&display=swap"
        />
        <link rel="preload" as="image" href="/images/envelope/seal-cover.webp" />
        <link rel="preload" as="image" href="/images/invitation/invitation-one-hq.webp" />
        <link rel="preload" as="image" href="/images/invitation/invitation-two-hq.webp" />
        <link rel="preload" as="image" href="/images/invitation/Last%20Page.webp" />
      </head>
      <body>{children}</body>
    </html>
  );
}

