import type { Metadata } from "next";
import "./globals.css";

export const viewport = {
  width: 1024,
  initialScale: 1,
  userScalable: true,
};

export const metadata: Metadata = {
  title: "Free Bitcoins",
  description:
    "The Bitcoin Faucet gives you free Bitcoins to try out this newfangled cryptocurrency. A faithful replica of Gavin Andresen's original 2010 Bitcoin Faucet.",
  authors: [{ name: "Gavin Andresen" }],
  openGraph: {
    title: "Free Bitcoins — The Original Bitcoin Faucet (2010)",
    description:
      "In 2010, Gavin Andresen gave away 19,700 BTC for free. Experience the original Bitcoin Faucet.",
    siteName: "Bitcoin Faucet",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Bitcoins — The Original Bitcoin Faucet (2010)",
    description:
      "In 2010, Gavin Andresen gave away 19,700 BTC for free. Experience the original Bitcoin Faucet.",
  },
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
