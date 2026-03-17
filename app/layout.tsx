import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Planlio - Plan Better, Achieve More",
  description: "The modern platform for collaborative planning and project management",
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
