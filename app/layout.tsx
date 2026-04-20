import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";

import "./globals.css";
import { ThemeProvider } from "./provider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "Hackfinity 1.0 — Innovate for Quality Education | SRMIST",
  description:
    "Hackfinity is a 24-hour hackathon by Team LiveWires & SRMIST, focused on tech-driven solutions for SDG 4: Quality Education. 200+ participants, ₹25K prize pool, 3 innovative tracks.",
  keywords: [
    "hackathon",
    "Hackfinity",
    "SRMIST",
    "LiveWires",
    "quality education",
    "SDG 4",
    "coding competition",
    "AI education",
    "gamified learning",
    "inclusive education",
  ],
  openGraph: {
    title: "Hackfinity 1.0 — Innovate for Quality Education",
    description:
      "A 24-hour hackathon by Team LiveWires & SRMIST. Collaborate, compete, and create tech-driven solutions for quality education.",
    type: "website",
    locale: "en_IN",
    siteName: "Hackfinity",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hackfinity 1.0 — Innovate for Quality Education",
    description:
      "A 24-hour hackathon by Team LiveWires & SRMIST. Collaborate, compete, and create tech-driven solutions for quality education.",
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
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/lw.png" sizes="any" />
      </head>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} font-sans`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
