import type React from "react"
import "./globals.css"
import { Inter } from "next/font/google"
import { Alexandria } from "next/font/google"
import { locales } from "@/middleware"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ThemeProvider } from "@/components/theme-provider"
import type { Metadata } from "next"
import { getDictionary } from "./dictionaries"

// Font for English text
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

// Font for Arabic text
const alexandria = Alexandria({
  weight: ["400", "500", "600", "700"],
  subsets: ["arabic"],
  variable: "--font-alexandria",
  display: "swap",
})

export async function generateMetadata({ params: { lang } }: { params: { lang: string } }): Promise<Metadata> {
  const dictionary = await getDictionary(lang)
  return {
    title: lang === "ar"
      ? "كابيتال سمارت | الاستشارات المالية والأعمال"
      : "Capital Smart | Financial & Business Consulting",
    description:
      lang === "ar"
        ? "شركة كابيتال سمارت للاستشارات المالية والأعمال - خدمات استشارية مالية وإدارية متخصصة"
        : "Capital Smart Finance & Business Consulting - Specialized financial and management consulting services",
    viewport: "width=device-width, initial-scale=1, maximum-scale=1",
    icons: {
      icon: "/favicon.ico",
    },
  }
}

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export default async function RootLayout({
  children,
  params: { lang },
}: {
  children: React.ReactNode
  params: { lang: string }
}) {
  const dictionary = await getDictionary(lang)
  const isRtl = lang === "ar"

  return (
    <html 
      lang={lang} 
      dir={isRtl ? "rtl" : "ltr"} 
      className={`${inter.variable} ${alexandria.variable} scroll-smooth`}
    >
      <body 
        className={`min-h-screen flex flex-col antialiased ${
          isRtl ? "font-alexandria" : "font-inter"
        } bg-white text-slate-900`}
      >
        <ThemeProvider 
          attribute="class" 
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar lang={lang} dictionary={dictionary} />
          <main className="flex-grow relative">
            {children}
          </main>
          <Footer lang={lang} />
        </ThemeProvider>
      </body>
    </html>
  )
}
