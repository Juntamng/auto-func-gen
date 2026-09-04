import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Support Chat",
  description: "Docs-based customer support chat agent",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
