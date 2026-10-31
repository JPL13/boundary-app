import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Boundary Check",
  description: "A private, rule-based reflection tool for sorting responsibility and choosing a clear next step.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
