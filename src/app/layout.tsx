import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "../components/sidebar";
import AccessibilityProvider from "../components/accessibility-provider";
import PwaRegister from "../components/pwa-register";
import { SessionProvider } from "next-auth/react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PitchAI — FIFA World Cup 2026 AI Companion",
  description: "GenAI-powered Progressive Web App for stadium operations, smart navigation, and fan experience at the FIFA World Cup 2026.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "PitchAI",
  },
};

export const viewport: Viewport = {
  themeColor: "#10B981",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
      style={{ colorScheme: "dark" }}
    >
      <body className="h-full bg-background text-foreground flex flex-col md:flex-row overflow-hidden">
        <PwaRegister />
        <SessionProvider>
          <AccessibilityProvider>
            <Sidebar />
            <main className="flex-1 flex flex-col min-w-0 h-full overflow-y-auto relative">
              {children}
            </main>
          </AccessibilityProvider>
        </SessionProvider>
      </body>
    </html>
  );
}

