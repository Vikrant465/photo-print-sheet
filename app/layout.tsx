import type { Metadata, Viewport } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";

export const metadata: Metadata = {
  title: "Photo Print Sheet",
  description: "Resize and tile photos onto an A4 PDF for printing — passport size, custom size, multiple copies.",
};

// Without this, mobile browsers (especially iOS Safari) may fall back to a
// default desktop-width viewport (~980px) and shrink the whole page to fit,
// which looks "zoomed in" until the user manually pinch-zooms out. This
// tells the browser to use the device's actual width at 1:1 scale.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}