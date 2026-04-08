import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Unofficial Guide of Getting to Ryt Bank | Level 37, Menara Southpoint",
  description:
    "An independent, step-by-step wayfinding guide to Ryt Bank (YTL Digital Bank Berhad) at Level 37, Menara Southpoint, Mid Valley City, Kuala Lumpur. Not affiliated with or endorsed by Ryt Bank.",
  openGraph: {
    title: "The Unofficial Guide of Getting to Ryt Bank",
    description:
      "An independent step-by-step wayfinding guide to Ryt Bank at Level 37, Menara Southpoint, Mid Valley City, Kuala Lumpur.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
