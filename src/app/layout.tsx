import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Finance Calculator Hub",
  description: "SIP, EMI, GST, tax, retirement, education and personal finance calculators for Indian users."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}
