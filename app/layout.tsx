import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import Header from "@/components/header"
import Footer from "@/components/footer"
import SoundEffects from "@/components/sound-effects"
import SafariThemeColor from "@/components/safari-theme-color"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "MOH PRODUCTION",
  description: "MOH PRODUCTION - Art in one click. Photography portfolio by Khalil Mokran showcasing powerful visual stories.",
  applicationName: "MOH PRODUCTION",
  openGraph: {
    title: "MOH PRODUCTION",
    description: "MOH PRODUCTION - Art in one click. Photography portfolio by Khalil Mokran.",
    siteName: "MOH PRODUCTION",
    images: ["/moh/portrait-main.jpg"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MOH PRODUCTION",
    description: "MOH PRODUCTION - Art in one click.",
    images: ["/moh/portrait-main.jpg"],
  },
  // Set initial theme-color meta tag for iOS Safari
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <SafariThemeColor />
          <SoundEffects />
          <Header />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
