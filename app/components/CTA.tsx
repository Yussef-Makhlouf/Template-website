"use client";

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { FadeInUp } from "./client/MotionComponents"

interface CTAProps {
  lang: string
  dictionary: {
    consultation: {
      bookNow: string
    }
  }
}

export function CTA({ lang, dictionary }: CTAProps) {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-blue-600 opacity-95"></div>
      
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full bg-[url('/grid-pattern.svg')] opacity-20"></div>
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-indigo-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
      <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
      
      <div className="container relative z-10 text-center">
        <FadeInUp className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
            {lang === "ar" 
              ? "جاهزون لتطوير أعمالك؟"
              : "Ready to grow your business?"
            }
          </h2>
          <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
            {lang === "ar"
              ? "احجز استشارة مجانية اليوم واكتشف كيف يمكننا مساعدتك في تحقيق أهدافك المالية"
              : "Book a free consultation today and discover how we can help you achieve your financial goals"
            }
          </p>
          <Link href={`/${lang}/book-consultation`}>
            <button 
              className="px-8 py-4 min-w-[200px] rounded-full bg-white text-indigo-600 font-medium hover:shadow-lg hover:shadow-indigo-700/20 transition-all duration-300 flex items-center gap-2 mx-auto"
            >
              <span>{dictionary.consultation.bookNow}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </Link>
        </FadeInUp>
      </div>
    </section>
  )
} 