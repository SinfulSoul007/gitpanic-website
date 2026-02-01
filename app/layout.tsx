import type { Metadata } from "next";
import { Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { ThemeProvider } from "./components/ThemeProvider";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  variable: "--font-instrument-serif",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Git Panic - Big Friendly Buttons for Common Git Disasters",
    template: "%s | Git Panic",
  },
  description: "Stop panicking. Start recovering. Git Panic makes Git recovery intuitive, safe, and educational with friendly buttons for common Git disasters. Available as VS Code extension, CLI, and Homebrew.",
  keywords: ["git", "git recovery", "git undo", "git reset", "vscode extension", "cli", "git panic", "git disasters", "git reflog"],
  authors: [{ name: "SinfulSoul007" }],
  creator: "SinfulSoul007",
  metadataBase: new URL("https://gitpanic.dev"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://gitpanic.dev",
    siteName: "Git Panic",
    title: "Git Panic - Big Friendly Buttons for Common Git Disasters",
    description: "Stop panicking. Start recovering. Git Panic makes Git recovery intuitive, safe, and educational.",
    images: [
      {
        url: "/preview.png",
        width: 1200,
        height: 630,
        alt: "Git Panic - Big Friendly Buttons for Common Git Disasters",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Git Panic - Big Friendly Buttons for Common Git Disasters",
    description: "Stop panicking. Start recovering. Git Panic makes Git recovery intuitive, safe, and educational.",
    images: ["/preview.png"],
  },
  icons: {
    icon: [
      { url: "/Gitpanic_Logo.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const stored = localStorage.getItem('theme-preference');
                  const theme = stored || 'system';
                  const resolvedTheme = theme === 'system' 
                    ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
                    : theme;
                  document.documentElement.setAttribute('data-theme', resolvedTheme);
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body
        className={`${instrumentSerif.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <ThemeProvider>
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
