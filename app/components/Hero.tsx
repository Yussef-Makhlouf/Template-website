"use client";

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { 
  FadeIn, 
  FadeInUp, 
  ScaleIn, 
  MotionDiv, 
  MotionH1, 
  MotionP, 
  fadeInUp,
  fadeInLeft
} from "./client/MotionComponents"

interface HeroProps {
  lang: string
  dictionary: {
    home: {
      hero: {
        title: string
        subtitle: string
        cta: string
      }
    }
    common: {
      learnMore: string
    }
  }
}

export function Hero({ lang, dictionary }: HeroProps) {
  const isRtl = lang === "ar";

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-black via-gray-900 to-yellow-900">
      {/* Background image with overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/elevator-bg.jpg"
          alt="Elevator background"
          fill
          className="object-cover opacity-70"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 to-yellow-900/30 z-10" />
      </div>

      {/* Decorative blobs */}
      <div className="absolute top-10 left-10 w-40 h-40 bg-yellow-300/30 rounded-full blur-3xl animate-blob z-10" />
      <div className="absolute bottom-10 right-10 w-56 h-56 bg-amber-400/20 rounded-full blur-3xl animate-blob animation-delay-2000 z-10" />

      <div className="container relative z-20 py-16">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Left: Content */}
          <div className={`flex-1 flex flex-col items-${isRtl ? 'end' : 'start'} text-${isRtl ? 'right' : 'left'} max-w-xl`}>
            <FadeIn delay={0.2} className="mb-6">
              <Image
                src="/logo-light.png"
                alt="Company Logo"
                width={90}
                height={90}
                className="opacity-95 mb-2"
              />
            </FadeIn>

            <MotionH1
              initial={fadeInUp.initial}
              animate={fadeInUp.animate}
              transition={{ duration: 0.6, delay: 0.3 }}
              className={`text-5xl md:text-6xl font-extrabold leading-tight text-white drop-shadow-lg mb-4 ${isRtl ? "rtl" : "ltr"}`}
              dir={isRtl ? "rtl" : "ltr"}
            >
              {dictionary.home.hero.title}
            </MotionH1>

            <MotionP
              initial={fadeInUp.initial}
              animate={fadeInUp.animate}
              transition={{ duration: 0.6, delay: 0.5 }}
              className={`text-lg md:text-2xl text-gray-100/90 leading-relaxed max-w-lg mb-8 ${isRtl ? "rtl" : "ltr"}`}
              dir={isRtl ? "rtl" : "ltr"}
            >
              {dictionary.home.hero.subtitle}
            </MotionP>

            <MotionDiv
              initial={fadeInUp.initial}
              animate={fadeInUp.animate}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4 mb-8"
            >
              <Link href={`/${lang}/book-consultation`}>
                <button className="px-8 py-3 rounded-full text-black font-semibold bg-gradient-to-r from-yellow-400 to-amber-500 shadow-lg hover:scale-105 hover:shadow-yellow-300/50 transition-all duration-300 flex items-center gap-2 w-full sm:w-auto justify-center text-lg">
                  <span>{dictionary.home.hero.cta}</span>
                  {!isRtl && <ArrowRight className="h-5 w-5" />}
                  {isRtl && <ArrowRight className="h-5 w-5 transform rotate-180" />}
                </button>
              </Link>
              <Link href={`/${lang}/services`}>
                <button className="px-8 py-3 rounded-full border-2 border-yellow-400/80 text-yellow-200 font-semibold hover:bg-yellow-400/10 hover:text-yellow-300 transition-all duration-300 w-full sm:w-auto flex items-center gap-2 text-lg">
                  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block"><circle cx="10" cy="10" r="8" /><path d="M8 10l2 2 4-4" /></svg>
                  <span>{dictionary.common.learnMore}</span>
                </button>
              </Link>
            </MotionDiv>

            {/* Feature Cards */}
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4 mt-6 w-full">
              <div className="bg-black/40 rounded-xl p-4 flex flex-col items-center shadow-md hover:shadow-yellow-300/20 transition">
                <span className="text-yellow-300 text-2xl font-bold mb-1">5.0</span>
                <span className="text-white text-sm font-medium">{isRtl ? "جودة" : "Quality"}</span>
              </div>
              <div className="bg-black/40 rounded-xl p-4 flex flex-col items-center shadow-md hover:shadow-yellow-300/20 transition">
                <span className="text-yellow-300 text-2xl font-bold mb-1">{isRtl ? "نزاهة" : "Integrity"}</span>
                <span className="text-white text-sm font-medium">{isRtl ? "استدامة" : "Sustainability"}</span>
              </div>
              <div className="bg-black/40 rounded-xl p-4 flex flex-col items-center shadow-md hover:shadow-yellow-300/20 transition">
                <span className="text-yellow-300 text-2xl font-bold mb-1">10k+</span>
                <span className="text-white text-sm font-medium">{isRtl ? "عملاء" : "Clients"}</span>
              </div>
              <div className="bg-black/40 rounded-xl p-4 flex flex-col items-center shadow-md hover:shadow-yellow-300/20 transition">
                <span className="text-yellow-300 text-2xl font-bold mb-1">18+</span>
                <span className="text-white text-sm font-medium">{isRtl ? "سنوات خبرة" : "Years Experience"}</span>
              </div>
            </div>
          </div>

          {/* Right: Hero Image or Animation */}
          <div className="flex-1 hidden lg:flex items-center justify-center">
            <div className="relative w-[400px] h-[480px] rounded-3xl overflow-hidden shadow-2xl border-4 border-yellow-300/30">
              <Image
                src="/hero-modern.jpg"
                alt="Modern elevator illustration"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
          </div>
        </div>
      </div>

      {/* Social Media Floating Bar */}
      <div className="fixed top-1/3 right-8 z-40 flex flex-col gap-4">
        <a href="#" aria-label="Facebook" className="w-10 h-10 rounded-full flex items-center justify-center bg-yellow-400/20 text-yellow-300 hover:bg-yellow-400/40 transition-all">
          {/* Facebook Icon */}
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
        </a>
        <a href="#" aria-label="Twitter" className="w-10 h-10 rounded-full flex items-center justify-center bg-yellow-400/20 text-yellow-300 hover:bg-yellow-400/40 transition-all">
          {/* Twitter Icon */}
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
        </a>
        <a href="#" aria-label="Instagram" className="w-10 h-10 rounded-full flex items-center justify-center bg-yellow-400/20 text-yellow-300 hover:bg-yellow-400/40 transition-all">
          {/* Instagram Icon */}
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
        </a>
        <a href="https://wa.me/1234567890" aria-label="WhatsApp" className="w-10 h-10 rounded-full flex items-center justify-center bg-yellow-400/20 text-yellow-300 hover:bg-yellow-400/40 transition-all">
          {/* WhatsApp Icon */}
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
        </a>
      </div>
    </section>
  );
}