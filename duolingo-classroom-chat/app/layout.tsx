import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Duolingo Classroom Chat",
  description: "Type-Safe Development Mastery",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
