"use client";

import Image from "next/image"
import { getDictionary } from "../dictionaries"
import { CheckCircle, Award, Target, Lightbulb, Heart } from "lucide-react"
import { 
  FadeIn, 
  FadeInUp, 
  ScaleIn, 
  MotionDiv 
} from "@/app/components/client/MotionComponents"

export default async function AboutPage({ params }: { params: { lang: string } }) {
  const dictionary = await getDictionary(params.lang)
  const isRtl = params.lang === "ar"

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        {/* Background with gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-blue-600 opacity-95"></div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full bg-[url('/grid-pattern.svg')] opacity-20"></div>
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-indigo-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>

        <div className="container relative z-10 px-4 md:px-6">
          <div className="max-w-[900px] mx-auto text-center">
            <FadeInUp delay={0.1}>
              <span className="px-4 py-1.5 text-sm font-medium bg-white/10 text-white rounded-full inline-block mb-4 border border-white/20">
                {params.lang === "ar" ? "مرحباً بكم في كابيتال سمارت" : "WELCOME TO CAPITAL SMART"}
              </span>
              <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
                {dictionary.about.title}
              </h1>
              <p className="text-lg md:text-xl text-white/90 max-w-[700px] mx-auto">
                {params.lang === "ar"
                  ? "تعرف على شركة كابيتال سمارت للاستشارات المالية والأعمال وقيمنا ورؤيتنا ورسالتنا"
                  : "Learn about Capital Smart Finance & Business Consulting Company, our values, vision, and mission"}
              </p>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* About Content */}
      <section className="py-20 md:py-28">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
            <FadeInUp delay={0.2} className={isRtl ? "md:order-last" : ""}>
              <span className="px-4 py-1.5 text-sm font-medium bg-gradient-to-r from-indigo-50 to-blue-50 text-indigo-600 rounded-full inline-block mb-4 border border-indigo-100">
                {params.lang === "ar" ? "من نحن" : "WHO WE ARE"}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-500">
                {params.lang === "ar" ? "نحن نقود التغيير" : "We Lead The Change"}
              </h2>
              <div className="text-gray-600 space-y-4">
                <p>{dictionary.about.description}</p>
              </div>
            </FadeInUp>
            
            <ScaleIn delay={0.4} className="relative">
              <div className="relative h-[500px] rounded-xl overflow-hidden shadow-xl">
                <Image
                  src="/about-image.jpg"
                  alt="About Capital Smart"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-indigo-100 rounded-2xl -z-10"></div>
            </ScaleIn>
          </div>

          {/* Vision, Mission, Goal */}
          <div className="mb-24">
            <FadeInUp className="text-center mb-16">
              <span className="px-4 py-1.5 text-sm font-medium bg-gradient-to-r from-indigo-50 to-blue-50 text-indigo-600 rounded-full inline-block mb-4 border border-indigo-100">
                {params.lang === "ar" ? "استراتيجيتنا" : "OUR STRATEGY"}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-5 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-500">
                {params.lang === "ar" ? "رؤيتنا ورسالتنا وهدفنا" : "Our Vision, Mission & Goal"}
              </h2>
              <p className="text-gray-600 max-w-3xl mx-auto">
                {params.lang === "ar" 
                  ? "نسعى جاهدين لتحقيق التميز في كل ما نقوم به، مدفوعين برؤية واضحة ومهمة محددة وهدف ثابت"
                  : "We strive for excellence in everything we do, driven by a clear vision, defined mission, and steadfast goal"
                }
              </p>
            </FadeInUp>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { 
                  icon: <Target />,
                  title: dictionary.about.vision.title, 
                  content: dictionary.about.vision.content 
                },
                { 
                  icon: <Lightbulb />,
                  title: dictionary.about.mission.title, 
                  content: dictionary.about.mission.content 
                },
                { 
                  icon: <Award />,
                  title: dictionary.about.goal.title, 
                  content: dictionary.about.goal.content 
                }
              ].map((item, index) => (
                <ScaleIn key={index} delay={0.2 * index} className="h-full">
                  <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 h-full border border-gray-100 hover:border-indigo-100 group">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center bg-gradient-to-r from-indigo-50 to-blue-50 text-indigo-600 mb-6 group-hover:from-indigo-100 group-hover:to-blue-100 transition-all duration-300">
                      {item.icon}
                    </div>
                    <h3 className="text-xl font-bold mb-4 text-gray-800 group-hover:text-indigo-600 transition-all duration-300">
                      {item.title}
                    </h3>
                    <p className="text-gray-600">
                      {item.content}
                    </p>
                  </div>
                </ScaleIn>
              ))}
            </div>
          </div>

          {/* Values */}
          <div className="mb-24 py-16 bg-gray-50 rounded-2xl">
            <FadeInUp className="text-center mb-16">
              <span className="px-4 py-1.5 text-sm font-medium bg-gradient-to-r from-indigo-50 to-blue-50 text-indigo-600 rounded-full inline-block mb-4 border border-indigo-100">
                {params.lang === "ar" ? "قيمنا" : "OUR VALUES"}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-5 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-500">
                {dictionary.about.values.title}
              </h2>
              <p className="text-gray-600 max-w-3xl mx-auto">
                {params.lang === "ar" 
                  ? "قيمنا هي جوهر عملنا وتوجه كل قرار نتخذه وكل خدمة نقدمها"
                  : "Our values are at the core of our work and guide every decision we make and service we provide"
                }
              </p>
            </FadeInUp>

            <div className="container px-4 md:px-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                  {
                    icon: <CheckCircle />,
                    title: dictionary.about.values.items.integrity,
                    description: params.lang === "ar" ? "نلتزم بأعلى معايير النزاهة والصدق في جميع تعاملاتنا" : "We uphold the highest standards of integrity and honesty in all our dealings"
                  },
                  {
                    icon: <Award />,
                    title: dictionary.about.values.items.quality,
                    description: params.lang === "ar" ? "نسعى دائمًا لتقديم خدمات عالية الجودة تتجاوز توقعات عملائنا" : "We consistently strive to deliver high-quality services that exceed our clients' expectations"
                  },
                  {
                    icon: <Heart />,
                    title: dictionary.about.values.items.attention,
                    description: params.lang === "ar" ? "نولي اهتمامًا كبيرًا بالتفاصيل ونلتزم بالشفافية المطلقة" : "We pay great attention to detail and are committed to absolute transparency"
                  },
                  {
                    icon: <CheckCircle />,
                    title: dictionary.about.values.items.commitment,
                    description: params.lang === "ar" ? "نحن ملتزمون بالوفاء بوعودنا مع الحفاظ على أعلى مستويات السرية" : "We are committed to fulfilling our promises while maintaining the highest levels of confidentiality"
                  }
                ].map((value, index) => (
                  <ScaleIn key={index} delay={0.1 * index} className="h-full">
                    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-6 h-full border border-gray-100 hover:border-indigo-100 group">
                      <div className="w-12 h-12 rounded-full flex items-center justify-center bg-gradient-to-r from-indigo-50 to-blue-50 text-indigo-600 mb-4 group-hover:from-indigo-100 group-hover:to-blue-100 transition-all duration-300">
                        {value.icon}
                      </div>
                      <h3 className="text-lg font-bold mb-2 text-gray-800 group-hover:text-indigo-600 transition-all duration-300">
                        {value.title}
                      </h3>
                      <p className="text-gray-600 text-sm">
                        {value.description}
                      </p>
                    </div>
                  </ScaleIn>
                ))}
              </div>
            </div>
          </div>

          {/* CEO Section */}
          <div className="relative rounded-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-blue-600 opacity-95"></div>
            <div className="absolute top-0 left-0 w-full h-full bg-[url('/grid-pattern.svg')] opacity-20"></div>
            
            <div className="relative px-8 py-16 md:p-16">
              <div className="max-w-6xl mx-auto">
                <FadeInUp className="flex flex-col md:flex-row items-center gap-12">
                  <div className="relative w-48 h-48 md:w-64 md:h-64 shrink-0">
                    <Image
                      src="/ceo-image.jpg"
                      alt={dictionary.about.ceo.name}
                      fill
                      className="object-cover rounded-full border-4 border-white/20"
                    />
                  </div>
                  <div className="text-center md:text-left">
                    <span className="px-4 py-1.5 text-sm font-medium bg-white/10 text-white rounded-full inline-block mb-4 border border-white/20">
                      {params.lang === "ar" ? "قيادتنا" : "OUR LEADERSHIP"}
                    </span>
                    <h2 className="text-3xl font-bold text-white mb-6">{dictionary.about.ceo.title}</h2>
                    <p className="text-xl text-white/90 mb-8 leading-relaxed">{dictionary.about.ceo.content}</p>
                    <div>
                      <h3 className="text-2xl font-bold text-white">{dictionary.about.ceo.name}</h3>
                      <p className="text-lg text-white/80">{dictionary.about.ceo.position}</p>
                    </div>
                  </div>
                </FadeInUp>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
