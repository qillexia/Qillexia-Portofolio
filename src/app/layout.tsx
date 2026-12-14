import type { Metadata } from "next";
import localFont from "next/font/local";
import { SmoothScroll } from "@/components/providers";
import { Navbar } from "@/components/navbar";
import { LanguageProvider } from "@/context";
import "./globals.css";

const mori = localFont({
  src: [
    {
      path: "../../public/fonts/PPMori-Regular.woff2",
      weight: "400 500",
      style: "normal",
    },
    {
      path: "../../public/fonts/PPMori-SemiBold.woff2",
      weight: "600 800",
      style: "normal",
    },
  ],
  variable: "--font-mori",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://qillexia-portofolio.vercel.app"),
  title: "Muhammad Haqil Abdillah — Mobile & Frontend Developer",
  description:
    "Portfolio of Muhammad Haqil Abdillah, Mobile & Frontend Developer focused on feature implementation, API integration, Flutter, Dart, Kotlin, React, Next.js, and supporting IoT solutions.",
  openGraph: {
    title: "Muhammad Haqil Abdillah — Mobile & Frontend Developer",
    description:
      "Mobile & Frontend Developer focused on feature implementation and API integration with Flutter, Dart, Kotlin, React, and Next.js.",
    url: "https://qillexia-portofolio.vercel.app",
    type: "website",
    locale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Haqil Abdillah — Mobile & Frontend Developer",
    description:
      "Mobile & Frontend Developer focused on feature implementation and API integration with Flutter, Dart, Kotlin, React, and Next.js.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={mori.variable}>
      <body className={`${mori.className} antialiased selection:bg-neutral-900 selection:text-white`}>
        <LanguageProvider>
          <SmoothScroll>
            <Navbar />
            {children}
          </SmoothScroll>
        </LanguageProvider>
      </body>
    </html>
  );
}
