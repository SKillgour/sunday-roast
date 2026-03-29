import type { Metadata } from "next";
import "./globals.css";
import SundayHeader from "@/components/SundayHeader";
import SundayFooter from "@/components/SundayFooter";

export const metadata: Metadata = {
  title: "Sunday Roast | Palmerston North",
  description: "Proper British roast served fresh every Sunday at 112 Broadway Avenue, Palmerston North. Slow-roasted meats, fresh Yorkshire puddings, homemade gravy.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Lato:wght@300;400;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <SundayHeader />
        <main>{children}</main>
        <SundayFooter />
      </body>
    </html>
  );
}
