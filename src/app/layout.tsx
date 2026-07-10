import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fahri Zaki Mubarok — Full Stack Mobile Developer",
  description:
    "Portfolio Fahri Zaki Mubarok, Full Stack Mobile Developer berbasis Flutter, Kotlin, Next.js & Golang. Membangun aplikasi live tracking, dashboard performa, dan sistem monitoring.",
  metadataBase: new URL("https://fahrizakimubarok.netlify.app"),
  openGraph: {
    title: "Fahri Zaki Mubarok — Full Stack Mobile Developer",
    description:
      "Aplikasi mobile & web live tracking, dashboard monitoring, dan sistem full-stack.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
