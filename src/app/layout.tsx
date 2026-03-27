import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Manglam Property — Luxury Real Estate Jaipur",
  description: "Discover your dream home with Manglam Property Jaipur. Browse exclusive luxury properties in prime locations across Rajasthan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
