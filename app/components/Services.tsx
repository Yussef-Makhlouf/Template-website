"use client";

import Link from "next/link"
import { FadeInUp, ScaleIn } from "./client/MotionComponents"
import { CheckCircle, BarChart, FileText, Building, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button";

interface ServicesProps {
  lang: string
  dictionary: {
    services: {
      title: string
      subtitle: string
      items: {
        bookkeeping: {
          title: string
          description: string
          items: string[]
        }
        financialSupervision: {
          title: string
          description: string
          items: string[]
        }
        virtualCFO: {
          title: string
          description: string
          items?: string[]
        }
      }
    }
    common: {
      learnMore: string
    }
  }
}

export function Services({ lang, dictionary }: ServicesProps) {
  const isRtl = lang === "ar"

  return (
    <section className="py-28 sm:py-36 bg-gradient-to-b from-white via-indigo-50/20 to-white relative overflow-hidden">
      <div className="absolute w-96 h-96 bg-indigo-100/50 rounded-full blur-3xl top-0 -left-48 opacity-30"></div>
      <div className="absolute w-96 h-96 bg-blue-100/50 rounded-full blur-3xl bottom-0 -right-48 opacity-30"></div>
      
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto relative z-10">
        <FadeInUp className="text-center mb-20">
          <span className="px-6 py-2.5 text-sm font-semibold bg-gradient-to-r from-indigo-100 to-blue-100 text-indigo-700 rounded-full inline-block mb-6 border border-indigo-200 shadow-sm">
            {lang === "ar" ? "خدماتنا" : "OUR SERVICES"}
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-indigo-700 via-blue-600 to-indigo-700">
            {dictionary.services.title}
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg md:text-xl">
            {dictionary.services.subtitle}
          </p>
        </FadeInUp>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12 mt-20">
          {[
            {
              icon: <BarChart className="h-8 w-8" />,
              title: dictionary.services.items.bookkeeping.title,
              description: dictionary.services.items.bookkeeping.description,
              items: dictionary.services.items.bookkeeping.items.slice(0, 3),
              link: "bookkeeping",
              gradientFrom: "from-blue-500",
              gradientTo: "to-indigo-600",
              
            },
            {
              icon: <FileText className="h-8 w-8" />,
              title: dictionary.services.items.financialSupervision.title,
              description: dictionary.services.items.financialSupervision.description,
              items: dictionary.services.items.financialSupervision.items.slice(0, 3),
              link: "financial-supervision",
              gradientFrom: "from-indigo-500",
              gradientTo: "to-purple-600",
              
            },
            {
              icon: <Building className="h-8 w-8" />,
              title: dictionary.services.items.virtualCFO.title,
              description: dictionary.services.items.virtualCFO.description,
              items: [
                lang === "ar" 
                  ? "إدارة مالية متخصصة"
                  : "Specialized financial management",
                lang === "ar"
                  ? "تحليل وتخطيط مالي"
                  : "Financial analysis and planning",
                lang === "ar"
                  ? "تقارير مالية دورية"
                  : "Regular financial reporting"
              ],
              link: "virtual-cfo",
              gradientFrom: "from-purple-500",
              gradientTo: "to-pink-600",
              
            }
          ].map((service, index) => (
            <ScaleIn key={index} delay={0.1 * index} className="h-full">
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 h-full border border-gray-100 hover:border-indigo-200 flex flex-col group overflow-hidden relative">
                <div className={`h-2 w-full bg-gradient-to-r ${service.gradientFrom} ${service.gradientTo}`}></div>
                
                <div className="p-8 md:p-10 flex-1 flex flex-col">
                  <div className="mb-8">
                    <div className={`w-20 h-20 rounded-2xl flex items-center justify-center bg-gradient-to-r ${service.gradientFrom} ${service.gradientTo} text-white mb-8 transform group-hover:rotate-3 group-hover:scale-110 transition-all duration-500 shadow-lg`}>
                      {service.icon}
                    </div>
                    <h3 className="text-2xl font-bold mb-4 text-gray-800 group-hover:text-indigo-700 transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 mb-8 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                  
                  {service.items && service.items.length > 0 && (
                    <ul className="space-y-5 mb-8 flex-grow">
                      {service.items.map((item: string, idx: number) => (
                        <li key={idx} className="flex items-start gap-4 group-hover:translate-x-1 transition-transform duration-300">
                          <div className="bg-indigo-50 rounded-full p-1 mt-0.5">
                            <CheckCircle className={`h-5 w-5 text-indigo-600 shrink-0 ${isRtl ? "" : ""}`} />
                          </div>
                          <span className="text-gray-600">{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  
                  <div className="mt-auto pt-6 border-t border-gray-100">
                    <Link 
                      href={`/${lang}/services#${service.link}`}
                      className="inline-flex items-center text-indigo-600 font-medium hover:text-indigo-800 transition-colors group/link"
                    >
                      {dictionary.common.learnMore}
                      <span className={`ml-2 p-1 rounded-full bg-indigo-50 group-hover/link:bg-indigo-100 transition-all duration-300 ${isRtl ? "rotate-180" : ""}`}>
                        <ArrowRight className="h-4 w-4 transition-all group-hover/link:translate-x-0.5" />
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </ScaleIn>
          ))}
        </div>
        <div className="flex justify-center mt-20">
          <Link href={`/${lang}/services`} className="inline-block">
            <Button 
              className="relative group px-10 py-6 text-lg font-semibold text-white bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 border-0 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              <span className="relative z-10 flex items-center ">
                {lang === "ar" ? "عرض جميع الخدمات" : "View All Services"}
                <span className="ml-2 p-2 bg-white/20 rounded-full transition-all duration-300 group-hover:bg-white/30 group-hover:translate-x-1">
                  <ArrowRight className="h-5 w-5" />
                </span>
              </span>
              <span className="absolute inset-0 rounded-full bg-gradient-to-tr from-indigo-500/20 to-blue-500/20 blur-sm group-hover:blur-md transition-all duration-300"></span>
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
} 