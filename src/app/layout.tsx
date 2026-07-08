import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { dmSans, playfair } from "@/lib/fonts";
import { institute } from "@/lib/site-data";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: institute.name,
    template: `%s · ${institute.name}`,
  },
  description: `${institute.tagline} · ${institute.address}`,
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
