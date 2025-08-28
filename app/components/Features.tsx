"use client";

import { FadeInUp, ScaleIn } from "./client/MotionComponents"
import { Shield, TrendingUp, Users } from "lucide-react"

interface FeaturesProps {
  lang: string
  dictionary: {
    whyUs: {
      title: string
      content: string
    }
  }
}

export function Features({ lang, dictionary }: FeaturesProps) {
  return (
    <section className="py-20 sm:py-28 bg-gray-50">
      <div className="container">
        <FadeInUp className="text-center mb-16">
          <span className="px-4 py-1.5 text-sm font-medium bg-gradient-to-r from-indigo-50 to-blue-50 text-indigo-600 rounded-full inline-block mb-4 border border-indigo-100">
            {lang === "ar" ? "لماذا نحن" : "WHY CHOOSE US"}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-5 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-500">
            {dictionary.whyUs.title}
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            {dictionary.whyUs.content}
          </p>
        </FadeInUp>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {[
            {
              icon: <Shield className="h-7 w-7" />,
              title: lang === "ar" ? "خبرة موثوقة" : "Trusted Expertise",
              description: lang === "ar" 
                ? "فريق من الخبراء المعتمدين ذوي الخبرة العالية"
                : "Team of certified experts with extensive experience"
            },
            {
              icon: <TrendingUp className="h-7 w-7" />,
              title: lang === "ar" ? "حلول مبتكرة" : "Innovative Solutions",
              description: lang === "ar"
                ? "نقدم حلولاً مبتكرة تناسب احتياجات عملك"
                : "We provide innovative solutions tailored to your business needs"
            },
            {
              icon: <Users className="h-7 w-7" />,
              title: lang === "ar" ? "دعم مخصص" : "Personalized Support",
              description: lang === "ar"
                ? "نقدم دعماً مخصصاً يلبي احتياجاتك الفريدة"
                : "We provide customized support that meets your unique needs"
            }
          ].map((feature, index) => (
            <ScaleIn key={index} delay={0.1 * index} className="h-full">
              <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 h-full border border-gray-100 hover:border-indigo-100 group">
                <div className="w-16 h-16 rounded-full flex items-center justify-center bg-gradient-to-r from-indigo-50 to-blue-50 text-indigo-600 mb-6 group-hover:from-indigo-100 group-hover:to-blue-100 transition-all duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-4 text-gray-800 group-hover:text-indigo-600 transition-all duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            </ScaleIn>
          ))}
        </div>
      </div>
    </section>
  )
} 