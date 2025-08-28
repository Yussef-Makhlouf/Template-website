"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  FadeIn,
  FadeInUp,
  ScaleIn,
  MotionDiv,
  MotionH1,
  MotionP,
  fadeInUp,
  fadeInLeft,
} from "./client/MotionComponents";

interface AboutSectionProps {
  lang: string;
  dictionary: {
    about: {
      title: string;
      description: string;
      vision: {
        title: string;
        content: string;
      };
      mission: {
        title: string;
        content: string;
      };
      goal: {
        title: string;
        content: string;
      };
      values: {
        title: string;
        items: {
          integrity: string;
          quality: string;
          attention: string;
          commitment: string;
        };
      };
    };
    common: {
      learnMore: string;
    };
  };
}

export function AboutSection({ lang, dictionary }: AboutSectionProps) {
  const isRtl = lang === "ar";

  return (
    <section className="relative py-20 overflow-hidden bg-gradient-to-b from-gray-900 to-gray-800">
      {/* Golden decorative elements */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-yellow-300/10 rounded-full mix-blend-overlay filter blur-xl"></div>
      <div className="absolute bottom-40 -left-20 w-72 h-72 bg-amber-200/10 rounded-full mix-blend-overlay filter blur-xl"></div>
      
      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <div className="inline-block p-2 px-4 mb-4 border border-yellow-500/30 rounded-full">
            <span className="text-yellow-400 font-medium">
              {isRtl ? "منذ أكثر من 18 عاماً" : "For more than 18 years"}
            </span>
          </div>
          
          <MotionH1
            initial={fadeInUp.initial}
            animate={fadeInUp.animate}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 ${isRtl ? "rtl" : "ltr"}`}
            dir={isRtl ? "rtl" : "ltr"}
          >
            {dictionary.about.title}
          </MotionH1>
          
          <MotionP
            initial={fadeInUp.initial}
            animate={fadeInUp.animate}
            transition={{ duration: 0.6, delay: 0.4 }}
            className={`text-lg text-gray-300 leading-relaxed ${isRtl ? "rtl" : "ltr"}`}
            dir={isRtl ? "rtl" : "ltr"}
          >
            {dictionary.about.description}
          </MotionP>
        </div>
        
        {/* Company Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {/* Vision */}
          <FadeInUp delay={0.2} className="bg-gray-800/50 p-8 rounded-2xl border border-yellow-500/20 hover:border-yellow-500/40 transition-all duration-300">
            <div className="w-16 h-16 mb-6 rounded-full bg-yellow-500/20 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-yellow-400">
                <path d="m2 12 5 5c.63.63 1.85.184 2.122-.684L14.25 2.12c.373-1.096 1.896-1.181 2.375-.148l5.75 12c.479 1.033-.358 2.228-1.458 2.028L14.25 14.12c-.56-.112-1.12.175-1.456.684L7.5 22"></path>
              </svg>
            </div>
            
            <h3 className={`text-xl font-bold text-white mb-4 ${isRtl ? "rtl" : "ltr"}`} dir={isRtl ? "rtl" : "ltr"}>
              {dictionary.about.vision.title}
            </h3>
            
            <p className={`text-gray-300 ${isRtl ? "rtl" : "ltr"}`} dir={isRtl ? "rtl" : "ltr"}>
              {dictionary.about.vision.content}
            </p>
          </FadeInUp>
          
          {/* Mission */}
          <FadeInUp delay={0.4} className="bg-gray-800/50 p-8 rounded-2xl border border-yellow-500/20 hover:border-yellow-500/40 transition-all duration-300">
            <div className="w-16 h-16 mb-6 rounded-full bg-yellow-500/20 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-yellow-400">
                <path d="M12 2v4"></path>
                <path d="M12 18v4"></path>
                <path d="M4.93 4.93l2.83 2.83"></path>
                <path d="M16.24 16.24l2.83 2.83"></path>
                <path d="M2 12h4"></path>
                <path d="M18 12h4"></path>
                <path d="M4.93 19.07l2.83-2.83"></path>
                <path d="M16.24 7.76l2.83-2.83"></path>
              </svg>
            </div>
            
            <h3 className={`text-xl font-bold text-white mb-4 ${isRtl ? "rtl" : "ltr"}`} dir={isRtl ? "rtl" : "ltr"}>
              {dictionary.about.mission.title}
            </h3>
            
            <p className={`text-gray-300 ${isRtl ? "rtl" : "ltr"}`} dir={isRtl ? "rtl" : "ltr"}>
              {dictionary.about.mission.content}
            </p>
          </FadeInUp>
          
          {/* Goal */}
          <FadeInUp delay={0.6} className="bg-gray-800/50 p-8 rounded-2xl border border-yellow-500/20 hover:border-yellow-500/40 transition-all duration-300">
            <div className="w-16 h-16 mb-6 rounded-full bg-yellow-500/20 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-yellow-400">
                <circle cx="12" cy="12" r="10"></circle>
                <circle cx="12" cy="12" r="6"></circle>
                <circle cx="12" cy="12" r="2"></circle>
              </svg>
            </div>
            
            <h3 className={`text-xl font-bold text-white mb-4 ${isRtl ? "rtl" : "ltr"}`} dir={isRtl ? "rtl" : "ltr"}>
              {dictionary.about.goal.title}
            </h3>
            
            <p className={`text-gray-300 ${isRtl ? "rtl" : "ltr"}`} dir={isRtl ? "rtl" : "ltr"}>
              {dictionary.about.goal.content}
            </p>
          </FadeInUp>
        </div>
        
        {/* Values Section */}
        <div className="bg-gray-800/30 rounded-3xl p-10 border border-yellow-500/20">
          <div className="flex flex-col md:flex-row gap-10">
            <div className="md:w-1/2">
              <h3 className={`text-2xl font-bold text-white mb-6 ${isRtl ? "rtl" : "ltr"}`} dir={isRtl ? "rtl" : "ltr"}>
                {dictionary.about.values.title}
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <FadeInUp delay={0.2} className="flex flex-col gap-3">
                  <div className="w-12 h-12 rounded-full bg-yellow-500/20 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-yellow-400">
                      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path>
                      <circle cx="12" cy="12" r="3"></circle>
                    </svg>
                  </div>
                  <h4 className={`text-lg font-bold text-white ${isRtl ? "rtl" : "ltr"}`} dir={isRtl ? "rtl" : "ltr"}>
                    {isRtl ? "النزاهة" : "Integrity"}
                  </h4>
                  <p className={`text-gray-300 ${isRtl ? "rtl" : "ltr"}`} dir={isRtl ? "rtl" : "ltr"}>
                    {dictionary.about.values.items.integrity}
                  </p>
                </FadeInUp>
                
                <FadeInUp delay={0.3} className="flex flex-col gap-3">
                  <div className="w-12 h-12 rounded-full bg-yellow-500/20 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-yellow-400">
                      <path d="M12 2v4"></path>
                      <path d="m6.8 14 3.2-3.2"></path>
                      <path d="M9 18h6"></path>
                      <path d="M10 22h4"></path>
                      <path d="m15 6 4 2 .36 3.6a6.5 6.5 0 0 1-1.91 4.55l-.53.55a5.82 5.82 0 0 0-1.05 1.67A5.92 5.92 0 0 0 22 14l-4.2-10.5c-.2-.5-.8-.7-1.3-.5l-5.3 2.5c-.5.3-.7.9-.4 1.4L13 11c.2.5.8.7 1.3.4l2.3-1"></path>
                    </svg>
                  </div>
                  <h4 className={`text-lg font-bold text-white ${isRtl ? "rtl" : "ltr"}`} dir={isRtl ? "rtl" : "ltr"}>
                    {isRtl ? "الجودة" : "Quality"}
                  </h4>
                  <p className={`text-gray-300 ${isRtl ? "rtl" : "ltr"}`} dir={isRtl ? "rtl" : "ltr"}>
                    {dictionary.about.values.items.quality}
                  </p>
                </FadeInUp>
                
                <FadeInUp delay={0.4} className="flex flex-col gap-3">
                  <div className="w-12 h-12 rounded-full bg-yellow-500/20 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-yellow-400">
                      <path d="M4 13c3.5-2 8-2 11.5 0"></path>
                      <path d="M5.5 9c3.5-2 8-2 11.5 0"></path>
                      <path d="M8 5c3.5-2 8-2 11.5 0"></path>
                      <path d="M15.54 15 12 17l-2.92-1.53"></path>
                      <path d="M12 17v4"></path>
                    </svg>
                  </div>
                  <h4 className={`text-lg font-bold text-white ${isRtl ? "rtl" : "ltr"}`} dir={isRtl ? "rtl" : "ltr"}>
                    {isRtl ? "الاهتمام" : "Attention"}
                  </h4>
                  <p className={`text-gray-300 ${isRtl ? "rtl" : "ltr"}`} dir={isRtl ? "rtl" : "ltr"}>
                    {dictionary.about.values.items.attention}
                  </p>
                </FadeInUp>
                
                <FadeInUp delay={0.5} className="flex flex-col gap-3">
                  <div className="w-12 h-12 rounded-full bg-yellow-500/20 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-yellow-400">
                      <path d="M12 22v-7"></path>
                      <path d="M5 5V2"></path>
                      <path d="M19 5V2"></path>
                      <path d="M5 9v3"></path>
                      <path d="M19 9v3"></path>
                      <path d="M12 5V2"></path>
                      <path d="M5 5h14"></path>
                      <path d="M5 15v-3a7 7 0 0 1 14 0v3"></path>
                    </svg>
                  </div>
                  <h4 className={`text-lg font-bold text-white ${isRtl ? "rtl" : "ltr"}`} dir={isRtl ? "rtl" : "ltr"}>
                    {isRtl ? "الالتزام" : "Commitment"}
                  </h4>
                  <p className={`text-gray-300 ${isRtl ? "rtl" : "ltr"}`} dir={isRtl ? "rtl" : "ltr"}>
                    {dictionary.about.values.items.commitment}
                  </p>
                </FadeInUp>
              </div>
            </div>
            
            <div className="md:w-1/2">
              <ScaleIn delay={0.3} className="relative aspect-square w-full max-w-lg mx-auto rounded-2xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/20 to-amber-500/20 rounded-2xl transform rotate-6"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/20 to-amber-500/20 rounded-2xl transform -rotate-6"></div>
                <div className="absolute inset-0 rounded-2xl overflow-hidden p-2">
                  <div className="absolute inset-0 rounded-xl overflow-hidden">
                    <Image
                      src="/hero-image.jpg"
                      alt="Elevator Maintenance"
                      fill
                      className="object-cover rounded-xl shadow-xl"
                    />
                  </div>
                </div>
              </ScaleIn>
            </div>
          </div>
        </div>
        
        {/* Company Statistics */}
        {/* <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="bg-gray-800/50 p-6 rounded-xl border border-yellow-500/20">
            <h3 className="text-3xl font-bold text-yellow-400 mb-2">18+</h3>
            <p className="text-gray-300">{isRtl ? "سنوات خبرة" : "Years Experience"}</p>
          </div>
          
          <div className="bg-gray-800/50 p-6 rounded-xl border border-yellow-500/20">
            <h3 className="text-3xl font-bold text-yellow-400 mb-2">10k+</h3>
            <p className="text-gray-300">{isRtl ? "مصعد تم صيانته" : "Elevators Maintained"}</p>
          </div>
          
          <div className="bg-gray-800/50 p-6 rounded-xl border border-yellow-500/20">
            <h3 className="text-3xl font-bold text-yellow-400 mb-2">150+</h3>
            <p className="text-gray-300">{isRtl ? "مهندس مؤهل" : "Qualified Engineers"}</p>
          </div>
          
          <div className="bg-gray-800/50 p-6 rounded-xl border border-yellow-500/20">
            <h3 className="text-3xl font-bold text-yellow-400 mb-2">99.8%</h3>
            <p className="text-gray-300">{isRtl ? "نسبة رضا العملاء" : "Client Satisfaction"}</p>
          </div>
        </div> */}
        
        {/* CTA */}
        <div className="mt-20 text-center">
          <Link href={`/${lang}/about`}>
            <button className="px-8 py-3 rounded-full text-black font-medium bg-gradient-to-r from-yellow-400 to-amber-500 hover:shadow-lg hover:shadow-yellow-500/20 transition-all duration-300 flex items-center gap-2 mx-auto">
              {dictionary.common.learnMore}
              {!isRtl && <ArrowRight className="h-4 w-4" />}
              {isRtl && <ArrowRight className="h-4 w-4 transform rotate-180" />}
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
