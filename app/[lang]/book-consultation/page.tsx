'use client'

import { getDictionary } from "../dictionaries"
import { Calendar, Clock, Video, Sparkles, BarChart3, ArrowRight } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"
import { 
  FadeIn, 
  FadeInUp, 
  ScaleIn, 
  MotionDiv 
} from "@/app/components/client/MotionComponents"

export default function BookConsultationPage({ params }: { params: { lang: string } }) {
  const [dictionary, setDictionary] = useState<any>(null)
  const isRtl = params.lang === "ar"

  useEffect(() => {
    const loadDictionary = async () => {
      const dict = await getDictionary(params.lang)
      setDictionary(dict)
    }
    loadDictionary()
  }, [params.lang])

  if (!dictionary) return null

  // FAQ data
  const faqs = [
    {
      question: params.lang === "ar" ? "كيف أحجز استشارة؟" : "How do I book a consultation?",
      answer: params.lang === "ar" 
        ? "يمكنك حجز استشارة من خلال ملء نموذج الحجز أدناه، وسنتواصل معك في أقرب وقت ممكن لتأكيد موعدك."
        : "You can book a consultation by filling out the booking form below, and we'll get in touch with you as soon as possible to confirm your appointment."
    },
    {
      question: params.lang === "ar" ? "ما هي مدة الاستشارة؟" : "How long does a consultation last?",
      answer: params.lang === "ar"
        ? "تعتمد مدة الاستشارة على نوع الخدمة التي تختارها. تستغرق الاستشارة الافتراضية المجانية 30 دقيقة، بينما تستغرق استشارة الأعمال 60 دقيقة، والتحليل المالي الشامل 90 دقيقة."
        : "The duration of the consultation depends on the type of service you choose. The free virtual consultation takes 30 minutes, while the business consultation takes 60 minutes, and the comprehensive financial analysis takes 90 minutes."
    },
    {
      question: params.lang === "ar" ? "هل يمكنني إلغاء أو إعادة جدولة موعدي؟" : "Can I cancel or reschedule my appointment?",
      answer: params.lang === "ar"
        ? "نعم، يمكنك إلغاء أو إعادة جدولة موعدك قبل 24 ساعة على الأقل من وقت الاستشارة المحدد. يرجى الاتصال بنا عبر البريد الإلكتروني أو الهاتف لإجراء التغييرات."
        : "Yes, you can cancel or reschedule your appointment at least 24 hours before the scheduled consultation time. Please contact us via email or phone to make changes."
    },
    {
      question: params.lang === "ar" ? "ما هي طرق الدفع المقبولة؟" : "What payment methods are accepted?",
      answer: params.lang === "ar"
        ? "نقبل مجموعة متنوعة من طرق الدفع، بما في ذلك بطاقات الائتمان والخصم وباي بال. سيتم تقديم خيارات الدفع بعد تأكيد موعدك."
        : "We accept a variety of payment methods, including credit and debit cards and PayPal. Payment options will be provided after your appointment is confirmed."
    }
  ];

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
          <FadeInUp delay={0.1} className="text-center">
            <span className="px-4 py-1.5 text-sm font-medium bg-white/10 text-white rounded-full inline-block mb-4 border border-white/20">
              {params.lang === "ar" ? "استشارات مهنية" : "PROFESSIONAL CONSULTATIONS"}
            </span>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
              {dictionary.consultation.title}
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-[800px] mx-auto">
              {dictionary.consultation.subtitle}
            </p>
          </FadeInUp>
        </div>
      </section>

      {/* Consultation Options */}
      <section className="py-20">
        <div className="container px-4 md:px-6">
          <FadeInUp delay={0.1} className="text-center mb-16">
            <span className="px-4 py-1.5 text-sm font-medium bg-gradient-to-r from-indigo-50 to-blue-50 text-indigo-600 rounded-full inline-block mb-4 border border-indigo-100">
              {params.lang === "ar" ? "خدماتنا الاستشارية" : "OUR CONSULTATION SERVICES"}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-5 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-500">
              {params.lang === "ar" ? "اختر الاستشارة المناسبة لك" : "Choose the Right Consultation for You"}
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              {params.lang === "ar" 
                ? "نقدم مجموعة من الخدمات الاستشارية المصممة لتلبية احتياجاتك المختلفة"
                : "We offer a range of consultation services designed to meet your various needs"
              }
            </p>
          </FadeInUp>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {/* Free Virtual Consultation Card */}
            <ScaleIn delay={0.1} className="h-full">
              <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 h-full border border-gray-100 hover:border-indigo-100 group flex flex-col">
                <div className="mb-6">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center bg-gradient-to-r from-indigo-50 to-blue-50 text-indigo-600 mb-6 group-hover:from-indigo-100 group-hover:to-blue-100 transition-all duration-300">
                    <Video className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-gray-800 group-hover:text-indigo-600 transition-all duration-300">
                    {dictionary.consultation.free.title}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {dictionary.consultation.free.description}
                  </p>
                </div>
                
                <div className="space-y-4 flex-grow">
                  <div className="flex items-center gap-3">
                    <Clock className={`h-5 w-5 text-indigo-500 shrink-0 ${isRtl ? "order-last" : ""}`} />
                    <span className="text-gray-600">{dictionary.consultation.free.duration}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Calendar className={`h-5 w-5 text-indigo-500 shrink-0 ${isRtl ? "order-last" : ""}`} />
                    <span className="text-gray-600">{dictionary.consultation.free.price}</span>
                  </div>
                </div>
                
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <button className="w-full px-6 py-3 rounded-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-medium hover:from-indigo-700 hover:to-blue-700 transition-all duration-300 flex items-center justify-center gap-2">
                    {dictionary.consultation.bookNow}
                    <ArrowRight className={`h-4 w-4 transition-transform group-hover:translate-x-1 ${isRtl ? "rotate-180" : ""}`} />
                  </button>
                </div>
              </div>
            </ScaleIn>

            {/* Business Consultation Card */}
            <ScaleIn delay={0.2} className="h-full">
              <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 h-full border border-gray-100 hover:border-indigo-100 group flex flex-col">
                <div className="mb-6">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center bg-gradient-to-r from-indigo-50 to-blue-50 text-indigo-600 mb-6 group-hover:from-indigo-100 group-hover:to-blue-100 transition-all duration-300">
                    <Sparkles className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-gray-800 group-hover:text-indigo-600 transition-all duration-300">
                    {params.lang === "ar" ? "استشارة أعمال" : "Business Consultation"}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {params.lang === "ar"
                      ? "استشارة مخصصة لتلبية احتياجات عملك المحددة"
                      : "Tailored consultation to meet your specific business needs"}
                  </p>
                </div>
                
                <div className="space-y-4 flex-grow">
                  <div className="flex items-center gap-3">
                    <Clock className={`h-5 w-5 text-indigo-500 shrink-0 ${isRtl ? "order-last" : ""}`} />
                    <span className="text-gray-600">{params.lang === "ar" ? "المدة: 60 دقيقة" : "Duration: 60 minutes"}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Calendar className={`h-5 w-5 text-indigo-500 shrink-0 ${isRtl ? "order-last" : ""}`} />
                    <span className="text-gray-600">{params.lang === "ar" ? "السعر: يبدأ من $100" : "Price: Starting from $100"}</span>
                  </div>
                </div>
                
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <button className="w-full px-6 py-3 rounded-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-medium hover:from-indigo-700 hover:to-blue-700 transition-all duration-300 flex items-center justify-center gap-2">
                    {dictionary.consultation.bookNow}
                    <ArrowRight className={`h-4 w-4 transition-transform group-hover:translate-x-1 ${isRtl ? "rotate-180" : ""}`} />
                  </button>
                </div>
              </div>
            </ScaleIn>

            {/* Financial Analysis Card */}
            <ScaleIn delay={0.3} className="h-full">
              <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 h-full border border-gray-100 hover:border-indigo-100 group flex flex-col">
                <div className="mb-6">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center bg-gradient-to-r from-indigo-50 to-blue-50 text-indigo-600 mb-6 group-hover:from-indigo-100 group-hover:to-blue-100 transition-all duration-300">
                    <BarChart3 className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-gray-800 group-hover:text-indigo-600 transition-all duration-300">
                    {params.lang === "ar" ? "تحليل مالي شامل" : "Comprehensive Financial Analysis"}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {params.lang === "ar"
                      ? "تحليل مالي متعمق لأعمالك مع توصيات مخصصة"
                      : "In-depth financial analysis of your business with tailored recommendations"}
                  </p>
                </div>
                
                <div className="space-y-4 flex-grow">
                  <div className="flex items-center gap-3">
                    <Clock className={`h-5 w-5 text-indigo-500 shrink-0 ${isRtl ? "order-last" : ""}`} />
                    <span className="text-gray-600">{params.lang === "ar" ? "المدة: 90 دقيقة" : "Duration: 90 minutes"}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Calendar className={`h-5 w-5 text-indigo-500 shrink-0 ${isRtl ? "order-last" : ""}`} />
                    <span className="text-gray-600">{params.lang === "ar" ? "السعر: يبدأ من $200" : "Price: Starting from $200"}</span>
                  </div>
                </div>
                
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <button className="w-full px-6 py-3 rounded-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-medium hover:from-indigo-700 hover:to-blue-700 transition-all duration-300 flex items-center justify-center gap-2">
                    {dictionary.consultation.bookNow}
                    <ArrowRight className={`h-4 w-4 transition-transform group-hover:translate-x-1 ${isRtl ? "rotate-180" : ""}`} />
                  </button>
                </div>
              </div>
            </ScaleIn>
          </div>

          {/* Booking Form */}
          <FadeInUp delay={0.3}>
            <div className="bg-white rounded-xl shadow-xl p-8 md:p-12 border border-gray-200 mb-20">
              <div className="text-center mb-10">
                <h2 className="text-2xl md:text-3xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-500">
                  {params.lang === "ar" ? "احجز موعدًا" : "Schedule an Appointment"}
                </h2>
                <p className="text-gray-600">
                  {params.lang === "ar" 
                    ? "املأ النموذج أدناه وسنتواصل معك في أقرب وقت ممكن"
                    : "Fill out the form below and we'll get back to you as soon as possible"
                  }
                </p>
              </div>
              
              <form className="max-w-3xl mx-auto space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label htmlFor="firstName" className="text-sm font-medium text-gray-700">
                      {dictionary.contact.form.firstName}
                    </label>
                    <input
                      id="firstName"
                      type="text"
                      className="flex h-12 w-full rounded-lg border border-gray-300 px-4 py-2 text-base focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="lastName" className="text-sm font-medium text-gray-700">
                      {dictionary.contact.form.lastName}
                    </label>
                    <input
                      id="lastName"
                      type="text"
                      className="flex h-12 w-full rounded-lg border border-gray-300 px-4 py-2 text-base focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-gray-700">
                      {dictionary.contact.form.email}
                    </label>
                    <input
                      id="email"
                      type="email"
                      className="flex h-12 w-full rounded-lg border border-gray-300 px-4 py-2 text-base focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-medium text-gray-700">
                      {dictionary.contact.form.mobile}
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      className="flex h-12 w-full rounded-lg border border-gray-300 px-4 py-2 text-base focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-colors"
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label htmlFor="consultationType" className="text-sm font-medium text-gray-700">
                      {params.lang === "ar" ? "نوع الاستشارة" : "Consultation Type"}
                    </label>
                    <select
                      id="consultationType"
                      className="flex h-12 w-full rounded-lg border border-gray-300 px-4 py-2 text-base focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-colors"
                    >
                      <option value="free">
                        {params.lang === "ar" ? "استشارة افتراضية مجانية" : "Free Virtual Consultation"}
                      </option>
                      <option value="business">
                        {params.lang === "ar" ? "استشارة أعمال" : "Business Consultation"}
                      </option>
                      <option value="financial">
                        {params.lang === "ar" ? "تحليل مالي شامل" : "Comprehensive Financial Analysis"}
                      </option>
                    </select>
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label htmlFor="message" className="text-sm font-medium text-gray-700">
                      {dictionary.contact.form.message}
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      className="flex w-full rounded-lg border border-gray-300 px-4 py-2 text-base focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-colors resize-none"
                    ></textarea>
                  </div>
                </div>
                <div className="text-center mt-8">
                  <button 
                    type="submit"
                    className="px-8 py-3 rounded-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-medium hover:from-indigo-700 hover:to-blue-700 transition-all duration-300 min-w-[200px]"
                  >
                    {dictionary.contact.form.submit}
                  </button>
                </div>
              </form>
            </div>
          </FadeInUp>

          {/* FAQ Section */}
          <FadeInUp delay={0.4}>
            <div className="mb-20">
              <div className="text-center mb-10">
                <h2 className="text-2xl md:text-3xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-500">
                  {params.lang === "ar" ? "الأسئلة الشائعة" : "Frequently Asked Questions"}
                </h2>
                <p className="text-gray-600">
                  {params.lang === "ar" 
                    ? "إجابات على الأسئلة الشائعة حول خدماتنا الاستشارية"
                    : "Answers to common questions about our consultation services"
                  }
                </p>
              </div>
              
              <div className="max-w-3xl mx-auto space-y-4">
                {faqs.map((faq, index) => (
                  <details key={index} className="group bg-white rounded-xl overflow-hidden border border-gray-200">
                    <summary className="flex justify-between items-center p-6 cursor-pointer list-none font-medium text-gray-800 group-hover:text-indigo-600 transition-colors">
                      {faq.question}
                      <span className="transform group-open:rotate-180 transition-transform duration-300">
                        <ArrowRight className="rotate-90 h-5 w-5 text-indigo-500" />
                      </span>
                    </summary>
                    <div className="px-6 pb-6">
                      <p className="text-gray-600">{faq.answer}</p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>
    </div>
  )
}
