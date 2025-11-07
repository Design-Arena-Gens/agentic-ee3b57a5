import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Whatshep - AI Bot Regard Service",
  description: "Track and monitor AI bot activity and reputation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
