"use client";

import Image from "next/image"
import { getDictionary } from "../dictionaries"
import { 
  CheckCircle, Award, Shield, Users, 
  TrendingUp, Clock, Globe, Star 
} from "lucide-react"
import { 
  FadeIn, 
  FadeInUp, 
  ScaleIn, 
  MotionDiv
} from "@/app/components/client/MotionComponents"

export default async function WhyUsPage({ params }: { params: { lang: string } }) {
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

        <div className="container relative z-10 px-4 md:px-6 text-center">
          <FadeInUp delay={0.1}>
            <h1 className="text-3xl md:text-5xl font-bold mb-6 text-white">
              {dictionary.whyUs.title}
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-[800px] mx-auto">
              {dictionary.whyUs.content}
            </p>
          </FadeInUp>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24">
        <div className="container px-4 md:px-6">
          {/* Key Advantages */}
          <div className="mb-24">
            <FadeInUp className="text-center mb-16">
              <span className="px-4 py-1.5 text-sm font-medium bg-gradient-to-r from-indigo-50 to-blue-50 text-indigo-600 rounded-full inline-block mb-4 border border-indigo-100">
                {params.lang === "ar" ? "مزايانا الرئيسية" : "OUR KEY ADVANTAGES"}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-5 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-500">
                {params.lang === "ar" ? "مزايانا الرئيسية" : "Our Key Advantages"}
              </h2>
              <p className="text-gray-600 max-w-3xl mx-auto">
                {params.lang === "ar" 
                  ? "نقدم مجموعة من المزايا الفريدة التي تجعلنا الخيار الأمثل للاستشارات المالية والأعمال"
                  : "We offer a range of unique advantages that make us the optimal choice for financial and business consulting"
                }
              </p>
            </FadeInUp>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: <Award />,
                  title: params.lang === "ar" ? "خبرة متخصصة" : "Specialized Expertise",
                  description: params.lang === "ar"
                    ? "فريق من المحاسبين والمستشارين المعتمدين المتخصصين في مجالات مالية وإدارية متنوعة."
                    : "Team of certified accountants and consultants specialized in various financial and administrative fields."
                },
                {
                  icon: <Shield />,
                  title: params.lang === "ar" ? "الالتزام بالمعايير" : "Compliance Standards",
                  description: params.lang === "ar"
                    ? "نولي أولوية لتوافق الأعمال مع القوانين والمعايير لحماية استثماراتك."
                    : "We prioritize business compliance with laws and standards to safeguard your investments."
                },
                {
                  icon: <Users />,
                  title: params.lang === "ar" ? "خدمة مخصصة" : "Personalized Service",
                  description: params.lang === "ar"
                    ? "نقدم خدمات مخصصة تركز على العميل من خلال خبراء ماليين مكرسين يفهمون أعمالك بعمق."
                    : "We offer personalized, customer-centric services through dedicated finance experts who understand your business inside out."
                },
                {
                  icon: <TrendingUp />,
                  title: params.lang === "ar" ? "حلول شاملة" : "Comprehensive Solutions",
                  description: params.lang === "ar"
                    ? "نقدم حلول شاملة وحلول استشارية متعددة لتلبية جميع احتياجات عملك."
                    : "We provide one-stop solution and multiple consulting solutions to meet all your business needs."
                },
                {
                  icon: <Clock />,
                  title: params.lang === "ar" ? "الالتزام بالمواعيد" : "Timely Delivery",
                  description: params.lang === "ar"
                    ? "نلتزم بتقديم خدماتنا في الوقت المناسب لمساعدتك في اتخاذ قرارات تجارية سريعة وفعالة."
                    : "We commit to delivering our services in a timely manner to help you make quick and effective business decisions."
                },
                {
                  icon: <Globe />,
                  title: params.lang === "ar" ? "خبرة إقليمية" : "Regional Expertise",
                  description: params.lang === "ar"
                    ? "خبرة واسعة في السوق المصرية والسعودية والشرق الأوسط، مما يساعد الشركات المحلية والأجنبية على النجاح."
                    : "Extensive experience in the Egyptian, Saudi, and Middle Eastern markets, helping both local and foreign businesses succeed."
                }
              ].map((advantage, index) => (
                <ScaleIn key={index} delay={0.1 * index} className="h-full">
                  <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 h-full border border-gray-100 hover:border-indigo-100 group">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center bg-gradient-to-r from-indigo-50 to-blue-50 text-indigo-600 mb-6 group-hover:from-indigo-100 group-hover:to-blue-100 transition-all duration-300">
                      {advantage.icon}
                    </div>
                    <h3 className="text-xl font-bold mb-4 text-gray-800 group-hover:text-indigo-600 transition-all duration-300">
                      {advantage.title}
                    </h3>
                    <p className="text-gray-600">
                      {advantage.description}
                    </p>
                  </div>
                </ScaleIn>
              ))}
            </div>
          </div>

          {/* Testimonials */}
          <div className="mb-24">
            <FadeInUp className="text-center mb-16">
              <span className="px-4 py-1.5 text-sm font-medium bg-gradient-to-r from-indigo-50 to-blue-50 text-indigo-600 rounded-full inline-block mb-4 border border-indigo-100">
                {params.lang === "ar" ? "آراء العملاء" : "TESTIMONIALS"}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-5 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-500">
                {params.lang === "ar" ? "ما يقوله عملاؤنا" : "What Our Clients Say"}
              </h2>
              <p className="text-gray-600 max-w-3xl mx-auto">
                {params.lang === "ar" 
                  ? "نفخر بالعلاقات القوية التي بنيناها مع عملائنا وبالنتائج التي حققناها لهم"
                  : "We take pride in the strong relationships we've built with our clients and the results we've achieved for them"
                }
              </p>
            </FadeInUp>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  rating: 5,
                  content: params.lang === "ar"
                    ? "ساعدتنا كابيتال سمارت في تحسين عملياتنا المالية وتوفير رؤى قيمة لاتخاذ قرارات أفضل. فريقهم من المحترفين يتميز بالمعرفة والاستجابة."
                    : "Capital Smart helped us improve our financial operations and provided valuable insights for better decision-making. Their team of professionals is knowledgeable and responsive.",
                  name: params.lang === "ar" ? "أحمد محمد" : "Ahmed Mohamed",
                  position: params.lang === "ar" ? "المدير المالي، شركة الأهرام للتكنولوجيا" : "CFO, Al-Ahram Technology"
                },
                {
                  rating: 5,
                  content: params.lang === "ar"
                    ? "كشركة أجنبية تستثمر في مصر، كانت كابيتال سمارت شريكًا لا يقدر بثمن. لقد ساعدونا في التنقل في اللوائح المحلية وتحسين استراتيجيتنا المالية."
                    : "As a foreign company investing in Egypt, Capital Smart has been an invaluable partner. They helped us navigate local regulations and optimize our financial strategy.",
                  name: params.lang === "ar" ? "سارة جونسون" : "Sarah Johnson",
                  position: params.lang === "ar" ? "مدير العمليات، جلوبال إنفست" : "Operations Director, Global Invest"
                },
                {
                  rating: 5,
                  content: params.lang === "ar"
                    ? "خدمات دراسة الجدوى التي قدمتها كابيتال سمارت كانت شاملة ودقيقة، مما ساعدنا في اتخاذ قرار استثماري مستنير. نقدر تفانيهم والتزامهم بالتميز."
                    : "The feasibility study services provided by Capital Smart were comprehensive and accurate, helping us make an informed investment decision. We appreciate their dedication and commitment to excellence.",
                  name: params.lang === "ar" ? "خالد العبدالله" : "Khalid Al-Abdullah",
                  position: params.lang === "ar" ? "مدير الاستثمار، مجموعة الخليج" : "Investment Manager, Gulf Group"
                }
              ].map((testimonial, index) => (
                <ScaleIn key={index} delay={0.1 * index} className="h-full">
                  <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 h-full border border-gray-100 hover:border-indigo-100 group relative">
                    {/* Quote mark */}
                    <div className="absolute -top-6 right-8 text-5xl text-indigo-200 font-serif opacity-50">"</div>
                    
                    <div className="flex mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                      ))}
                    </div>
                    
                    <p className="text-gray-600 mb-6">
                      {testimonial.content}
                    </p>
                    
                    <div className="pt-4 mt-auto border-t border-gray-100">
                      <h4 className="font-bold text-gray-800">{testimonial.name}</h4>
                      <p className="text-sm text-gray-500">
                        {testimonial.position}
                      </p>
                    </div>
                  </div>
                </ScaleIn>
              ))}
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="rounded-2xl overflow-hidden bg-gray-50 relative">
            <FadeInUp className="text-center pt-16 px-6">
              <span className="px-4 py-1.5 text-sm font-medium bg-gradient-to-r from-indigo-50 to-blue-50 text-indigo-600 rounded-full inline-block mb-4 border border-indigo-100">
                {params.lang === "ar" ? "ميزاتنا" : "OUR FEATURES"}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-5 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-500">
                {params.lang === "ar" ? "لماذا تختارنا؟" : "Why Choose Us?"}
              </h2>
            </FadeInUp>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8 md:p-16">
              <div className="relative h-[300px] md:h-[450px] rounded-xl overflow-hidden">
                <Image
                  src="/financial-consulting.jpg"
                  alt="Why Choose Capital Smart"
                  fill
                  className="object-cover rounded-xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-8">
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                    {params.lang === "ar" ? "في طليعة الاستشارات المالية" : "At the Forefront of Financial Consulting"}
                  </h3>
                  <p className="text-white/80">
                    {params.lang === "ar" 
                      ? "شريكك الموثوق به للنجاح المالي"
                      : "Your trusted partner for financial success"
                    }
                  </p>
                </div>
              </div>
              
              <div>
                <ul className="space-y-6">
                  {[
                    {
                      title: params.lang === "ar" ? "فريق من الخبراء المعتمدين" : "Team of Certified Experts",
                      content: params.lang === "ar"
                        ? "نضم مجموعة متميزة من المحاسبين والمستشارين المعتمدين ذوي الخبرة العالية."
                        : "We have an elite group of certified accountants and consultants with high expertise."
                    },
                    {
                      title: params.lang === "ar" ? "حلول شاملة" : "Comprehensive Solutions",
                      content: params.lang === "ar"
                        ? "نقدم مجموعة واسعة من الخدمات المالية والاستشارية لتلبية جميع احتياجات عملك."
                        : "We offer a wide range of financial and advisory services to meet all your business needs."
                    },
                    {
                      title: params.lang === "ar" ? "الالتزام بالشفافية" : "Commitment to Transparency",
                      content: params.lang === "ar"
                        ? "نلتزم بالشفافية والنزاهة في جميع تعاملاتنا مع العملاء."
                        : "We are committed to transparency and integrity in all our dealings with clients."
                    },
                    {
                      title: params.lang === "ar" ? "خبرة إقليمية" : "Regional Expertise",
                      content: params.lang === "ar"
                        ? "نتمتع بفهم عميق للأسواق المصرية والسعودية والشرق الأوسط."
                        : "We have a deep understanding of the Egyptian, Saudi, and Middle Eastern markets."
                    }
                  ].map((item, index) => (
                    <FadeInUp key={index} delay={0.1 * (index + 1)} className="group">
                      <li className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-r from-indigo-500 to-blue-500 text-white shrink-0 group-hover:from-indigo-600 group-hover:to-blue-600 transition-all duration-300">
                          <CheckCircle className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-800 text-lg mb-1 group-hover:text-indigo-600 transition-colors">
                            {item.title}
                          </h3>
                          <p className="text-gray-600">
                            {item.content}
                          </p>
                        </div>
                      </li>
                    </FadeInUp>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
