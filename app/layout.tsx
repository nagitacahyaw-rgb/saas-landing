import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Flux — Ship faster with your team",
  description:
    "Flux is the project management tool built for modern engineering teams. Beautiful, fast, and collaborative.",
};

// Server Component — layout wraps all pages
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
