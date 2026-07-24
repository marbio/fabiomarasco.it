import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter, PT_Serif } from 'next/font/google'
import Header from "@/components/header";
import Footer from "@/components/footer";
import "./globals.css";

const serif = PT_Serif({
  variable: '--font-serif',
  style: ['normal', 'italic'],
  subsets: ['latin'],
  weight: ['400', '700'],
})
const sans = Inter({
  variable: '--font-sans',
  subsets: ['latin'],
  // @todo: understand why extrabold (800) isn't being respected when explicitly specified in this weight array
  // weight: ['500', '700', '800'],
})
const mono = IBM_Plex_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  weight: ['500', '700'],
})

export const metadata: Metadata = {
  title: "Fabio Marasco | Senior Front-End Engineer, Accessibility & Performance",
  description: "Senior Front-End Engineer con oltre 15 anni di esperienza. Specializzato in Front-End Architecture, Accessibilità (WCAG), Performance Engineering, React, Next.js e TypeScript.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${mono.variable} ${sans.variable} ${serif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
