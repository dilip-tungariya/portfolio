import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dilip Tungariya – Software Engineer",
  description: "Full Stack Developer specializing in Node.js, Nest.js, Angular, Next.js and TypeScript.",
  keywords: ["Full Stack Developer", "Node.js", "Angular", "NestJS", "TypeScript", "React", "Next.js"],
  authors: [{ name: "Dilip Tungariya" }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
