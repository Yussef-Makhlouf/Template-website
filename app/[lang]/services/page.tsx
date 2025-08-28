"use client";

import Link from "next/link"
import { getDictionary } from "../dictionaries"
import { 
  CheckCircle, ArrowRight, BarChart, FileText, Building, ClipboardCheck, 
  Calculator, ShieldCheck, BarChart2, PieChart, Layers, Briefcase, 
  FileSearch, DollarSign, Factory, MapPin, PlusCircle, 
  ChevronRight, ChevronDown, Info
} from "lucide-react"
import { 
  FadeIn, 
  FadeInUp, 
  ScaleIn,
  MotionDiv 
} from "@/app/components/client/MotionComponents"
import { useState } from "react"

// Define the service type for TypeScript
interface ServiceData {
  title: string;
  description?: string;
  items?: string[];
}

// Service card with accordion for detailed view
const ServiceAccordion = ({ 
  service, 
  serviceData, 
  isRtl, 
  lang 
}: { 
  service: any; 
  serviceData: ServiceData; 
  isRtl: boolean;
  lang: string;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border border-indigo-100 rounded-lg overflow-hidden bg-white hover:shadow-md transition-all duration-300">
      <div 
        className="flex items-center justify-between p-4 cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full flex items-center justify-center bg-indigo-50 text-indigo-600">
            {service.icon}
          </div>
          <h3 className="font-medium text-gray-800">{serviceData.title}</h3>
        </div>
        <ChevronDown className={`h-5 w-5 text-indigo-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </div>
      
      {isOpen && (
        <div className="p-4 pt-0 border-t border-indigo-50">
          {serviceData.description && (
            <p className="text-gray-600 mb-4">{serviceData.description}</p>
          )}
          
          {serviceData.items && serviceData.items.length > 0 && (
            <ul className="space-y-2">
              {serviceData.items.map((item: string, idx: number) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle className={`h-4 w-4 text-indigo-500 shrink-0 mt-1`} />
                  <span className="text-gray-600 text-sm">{item}</span>
                </li>
              ))}
            </ul>
          )}
          
          <div className="mt-4 pt-3 border-t border-indigo-50">
            <Link 
              href={`/${lang}/contact`}
              className="inline-flex items-center text-indigo-600 font-medium text-sm hover:text-indigo-800 transition-colors group"
            >
              {lang === "ar" ? "تواصل معنا" : "Contact Us"}
              <ArrowRight className={`h-4 w-4 ml-1 transition-transform group-hover:translate-x-1 ${isRtl ? "rotate-180 -translate-x-1 group-hover:translate-x-0" : ""}`} />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

// Feature service card with full details
const FeatureServiceCard = ({ 
  service, 
  serviceData, 
  isRtl, 
  lang 
}: { 
  service: any; 
  serviceData: ServiceData; 
  isRtl: boolean;
  lang: string;
}) => {
  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 h-full border border-gray-100 hover:border-indigo-100 group flex flex-col">
      <div className="mb-5">
        <div className="w-14 h-14 rounded-full flex items-center justify-center bg-gradient-to-r from-indigo-50 to-blue-50 text-indigo-600 mb-5 group-hover:from-indigo-100 group-hover:to-blue-100 transition-all duration-300">
          {service.icon}
        </div>
        <h3 className="text-xl font-bold mb-3 text-gray-800 group-hover:text-indigo-600 transition-all duration-300">
          {serviceData.title}
        </h3>
        {serviceData.description && (
          <p className="text-gray-600 mb-5">
            {serviceData.description}
          </p>
        )}
      </div>
      
      {serviceData.items && serviceData.items.length > 0 && (
        <ul className="space-y-3 mb-5 flex-grow">
          {serviceData.items.slice(0, 3).map((item: string, idx: number) => (
            <li key={idx} className="flex items-start gap-3">
              <CheckCircle className={`h-5 w-5 text-indigo-500 shrink-0`} />
              <span className="text-gray-600">{item}</span>
            </li>
          ))}
          {serviceData.items.length > 3 && (
            <li className="text-indigo-500 text-sm">
              +{serviceData.items.length - 3} {lang === "ar" ? "المزيد" : "more"}
            </li>
          )}
        </ul>
      )}
      
      <div className="mt-auto pt-4 border-t border-gray-100">
        <Link 
          href={`/${lang}/contact`}
          className="inline-flex items-center text-indigo-600 font-medium hover:text-indigo-800 transition-colors group"
        >
          {lang === "ar" ? "تواصل معنا" : "Contact Us"}
          <ArrowRight className={`h-4 w-4 ml-2 transition-transform group-hover:translate-x-1 ${isRtl ? "rotate-180 -translate-x-1 group-hover:translate-x-0" : ""}`} />
        </Link>
      </div>
    </div>
  );
};

// Simple service card for specialized services
const SimpleServiceCard = ({ 
  service, 
  serviceData, 
  isRtl, 
  lang 
}: { 
  service: any; 
  serviceData: ServiceData; 
  isRtl: boolean;
  lang: string;
}) => {
  return (
    <Link href={`/${lang}/contact?service=${service.key}`}>
      <div className="p-5 border border-gray-100 rounded-lg bg-white hover:bg-indigo-50 hover:border-indigo-100 transition-all duration-300 flex items-center gap-4 h-full">
        <div className="w-12 h-12 rounded-full flex items-center justify-center bg-indigo-100 text-indigo-600 shrink-0">
          {service.icon}
        </div>
        <div>
          <h3 className="font-medium text-gray-800 mb-1">{serviceData.title}</h3>
          {serviceData.description && (
            <p className="text-gray-500 text-sm line-clamp-2">{serviceData.description}</p>
          )}
        </div>
        <ChevronRight className={`h-5 w-5 text-indigo-400 ml-auto ${isRtl ? "rotate-180" : ""}`} />
      </div>
    </Link>
  );
};

// Category card for overview section
const CategoryCard = ({
  category,
  dictionary,
  isRtl,
  lang
}: {
  category: any;
  dictionary: any;
  isRtl: boolean;
  lang: string;
}) => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all border border-gray-100 flex flex-col h-full">
      <h3 className="text-lg font-bold mb-3 text-indigo-600">{category.title}</h3>
      <p className="text-gray-600 text-sm mb-4">{category.description}</p>
      <div className="flex flex-wrap gap-2 mt-auto">
        {category.services.slice(0, 2).map((service: any) => {
          const serviceKey = service.key as keyof typeof dictionary.services.items;
          return (
            <span key={service.key} className="inline-flex items-center text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded-full">
              {service.icon && <span className="mr-1">{service.icon}</span>}
              {dictionary.services.items[serviceKey]?.title}
            </span>
          );
        })}
        {category.services.length > 2 && (
          <span className="inline-flex items-center text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded-full">
            <PlusCircle className="h-3 w-3 mr-1" />
            {category.services.length - 2} {lang === "ar" ? "أكثر" : "more"}
          </span>
        )}
      </div>
      <a 
        href={`#${category.id}`} 
        className="mt-4 text-sm text-indigo-600 font-medium inline-flex items-center hover:text-indigo-800"
      >
        {lang === "ar" ? "عرض التفاصيل" : "View details"}
        <ChevronRight className={`h-4 w-4 ml-1 ${isRtl ? "rotate-180" : ""}`} />
      </a>
    </div>
  );
};

export default async function ServicesPage({ params }: { params: { lang: string } }) {
  const dictionary = await getDictionary(params.lang)
  const isRtl = params.lang === "ar"

  // Define service categories with icons
  const serviceCategories = [
    {
      id: "financial-services",
      title: params.lang === "ar" ? "الخدمات المالية" : "Financial Services",
      description: params.lang === "ar" 
        ? "خدمات مالية شاملة لضمان الأداء المالي الأمثل لعملك" 
        : "Comprehensive financial services to ensure optimal financial performance for your business",
      layout: "featured",
      services: [
        { key: "bookkeeping", icon: <BarChart /> },
        { key: "financialSupervision", icon: <ShieldCheck /> },
        { key: "virtualCFO", icon: <Briefcase /> },
        { key: "financialValuations", icon: <Calculator /> },
      ],
    },
    {
      id: "financial-advanced",
      title: params.lang === "ar" ? "الخدمات المالية المتقدمة" : "Advanced Financial Services",
      description: params.lang === "ar" 
        ? "خدمات مالية متقدمة للشركات والمؤسسات" 
        : "Advanced financial services for corporations and institutions",
      layout: "grid",
      services: [
        { key: "financialModelling", icon: <BarChart2 /> },
        { key: "internalControls", icon: <ClipboardCheck /> },
        { key: "budgeting", icon: <PieChart /> },
        { key: "compliance", icon: <FileSearch /> },
      ],
    },
    {
      id: "advisory-services",
      title: params.lang === "ar" ? "الخدمات الاستشارية" : "Advisory Services",
      description: params.lang === "ar" 
        ? "استشارات استراتيجية لمساعدتك في اتخاذ قرارات تجارية مستنيرة" 
        : "Strategic consulting to help you make informed business decisions",
      layout: "accordion",
      services: [
        { key: "dueDiligence", icon: <FileSearch /> },
        { key: "zakatTax", icon: <DollarSign /> },
        { key: "managementConsulting", icon: <Layers /> },
        { key: "financialAdvisory", icon: <Briefcase /> },
        { key: "familyOffice", icon: <Building /> },
      ],
    },
    {
      id: "specialized-services",
      title: params.lang === "ar" ? "الخدمات المتخصصة" : "Specialized Services",
      description: params.lang === "ar" 
        ? "خدمات متخصصة مصممة لتلبية احتياجات محددة لعملك" 
        : "Specialized services designed to meet specific needs for your business",
      layout: "simple",
      services: [
        { key: "mergersAcquisitions", icon: <Layers /> },
        { key: "erpImplementation", icon: <ClipboardCheck /> },
        { key: "feasibilityStudy", icon: <FileText /> },
        { key: "loans", icon: <DollarSign /> },
        { key: "landAllocation", icon: <MapPin /> },
        { key: "digitalTransformation", icon: <BarChart2 /> },
      ],
    },
  ]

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
              {params.lang === "ar" ? "خدماتنا" : "OUR SERVICES"}
            </span>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
              {dictionary.services.title}
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-[800px] mx-auto">
              {params.lang === "ar"
                ? "مجموعة شاملة من الخدمات المالية والاستشارية المصممة لتلبية احتياجات عملك"
                : "A comprehensive range of financial and advisory services designed to meet your business needs"}
            </p>
          </FadeInUp>
          
          {/* Quick navigation */}
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {serviceCategories.map((category) => (
              <a 
                key={category.id} 
                href={`#${category.id}`}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full border border-white/20 text-sm font-medium transition-all"
              >
                {category.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16 bg-gradient-to-b from-indigo-50/50 to-white">
        <div className="container px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-800">
              {params.lang === "ar" 
                ? "نظرة عامة على خدماتنا" 
                : "Our Services Overview"}
            </h2>
            <p className="text-gray-600 mb-12">
              {params.lang === "ar"
                ? "نقدم مجموعة متنوعة من الخدمات المالية والاستشارية المصممة خصيصًا لتلبية احتياجات عملك. من الخدمات المالية الأساسية إلى الاستشارات المتخصصة، نحن هنا لمساعدتك في تحقيق أهدافك."
                : "We offer a diverse range of financial and advisory services tailored to meet your business needs. From core financial services to specialized consultations, we're here to help you achieve your goals."}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {serviceCategories.map((category, index) => (
              <FadeIn key={category.id} delay={0.1 * index}>
                <CategoryCard 
                  category={category} 
                  dictionary={dictionary} 
                  isRtl={isRtl} 
                  lang={params.lang}
                />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Services Categories */}
      <section className="py-16">
        <div className="container px-4 md:px-6">
          {serviceCategories.map((category, categoryIndex) => (
            <div key={category.id} id={category.id} className="mb-24">
              <FadeInUp delay={0.1} className="text-center mb-12">
                <span className="px-4 py-1.5 text-sm font-medium bg-gradient-to-r from-indigo-50 to-blue-50 text-indigo-600 rounded-full inline-block mb-4 border border-indigo-100">
                  {category.title}
                </span>
                <h2 className="text-3xl md:text-4xl font-bold mb-5 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-500">
                  {category.title}
                </h2>
                <p className="text-gray-600 max-w-3xl mx-auto">
                  {category.description}
                </p>
              </FadeInUp>
              
              {/* Featured Layout - for main financial services */}
              {category.layout === "featured" && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {category.services.map((service, index) => {
                    const serviceKey = service.key as keyof typeof dictionary.services.items;
                    const serviceData: ServiceData = dictionary.services.items[serviceKey];
                    
                    return (
                      <ScaleIn key={service.key} delay={0.1 * index} className="h-full">
                        <FeatureServiceCard 
                          service={service} 
                          serviceData={serviceData} 
                          isRtl={isRtl} 
                          lang={params.lang}
                        />
                      </ScaleIn>
                    );
                  })}
                </div>
              )}
              
              {/* Grid Layout - for advanced financial services */}
              {category.layout === "grid" && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {category.services.map((service, index) => {
                    const serviceKey = service.key as keyof typeof dictionary.services.items;
                    const serviceData: ServiceData = dictionary.services.items[serviceKey];
                    
                    return (
                      <FadeIn key={service.key} delay={0.1 * index}>
                        <div className="bg-white border border-indigo-100 rounded-lg p-5 text-center hover:shadow-md transition-all duration-300 h-full flex flex-col">
                          <div className="w-12 h-12 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto mb-4">
                            {service.icon}
                          </div>
                          <h3 className="font-bold mb-2 text-gray-800">{serviceData.title}</h3>
                          {serviceData.description && (
                            <p className="text-gray-600 text-sm mb-4">{serviceData.description}</p>
                          )}
                          <Link 
                            href={`/${params.lang}/contact?service=${service.key}`}
                            className="mt-auto inline-flex items-center text-indigo-600 text-sm font-medium hover:text-indigo-800 transition-colors mx-auto"
                          >
                            {params.lang === "ar" ? "تواصل معنا" : "Contact Us"}
                            <ArrowRight className={`h-4 w-4 ml-1 ${isRtl ? "rotate-180" : ""}`} />
                          </Link>
                        </div>
                      </FadeIn>
                    );
                  })}
                </div>
              )}
              
              {/* Accordion Layout - for advisory services */}
              {category.layout === "accordion" && (
                <div className="max-w-3xl mx-auto space-y-3">
                  {category.services.map((service, index) => {
                    const serviceKey = service.key as keyof typeof dictionary.services.items;
                    const serviceData: ServiceData = dictionary.services.items[serviceKey];
                    
                    return (
                      <FadeIn key={service.key} delay={0.1 * index}>
                        <ServiceAccordion 
                          service={service}
                          serviceData={serviceData}
                          isRtl={isRtl}
                          lang={params.lang}
                        />
                      </FadeIn>
                    );
                  })}
                </div>
              )}
              
              {/* Simple Layout - for specialized services */}
              {category.layout === "simple" && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {category.services.map((service, index) => {
                    const serviceKey = service.key as keyof typeof dictionary.services.items;
                    const serviceData: ServiceData = dictionary.services.items[serviceKey];
                    
                    return (
                      <FadeIn key={service.key} delay={0.1 * index}>
                        <SimpleServiceCard 
                          service={service}
                          serviceData={serviceData}
                          isRtl={isRtl}
                          lang={params.lang}
                        />
                      </FadeIn>
                    );
                  })}
                </div>
              )}
            </div>
          ))}

          {/* CTA Section */}
          <div className="relative rounded-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-blue-600 opacity-95"></div>
            <div className="absolute top-0 left-0 w-full h-full bg-[url('/grid-pattern.svg')] opacity-20"></div>
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-indigo-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
            
            <div className="relative p-12 md:p-16 text-center">
              <FadeInUp delay={0.1}>
                <h2 className="text-2xl md:text-3xl font-bold mb-6 text-white">
                  {params.lang === "ar" ? "هل تحتاج إلى خدمة مخصصة؟" : "Need a Customized Service?"}
                </h2>
                <p className="text-white/90 max-w-[800px] mx-auto mb-8 text-lg">
                  {params.lang === "ar"
                    ? "نحن نقدم حلولًا مخصصة لتلبية احتياجات عملك الفريدة. اتصل بنا لمناقشة كيف يمكننا مساعدتك."
                    : "We offer tailored solutions to meet your unique business needs. Contact us to discuss how we can help you."}
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <Link href={`/${params.lang}/contact`}>
                    <button className="px-8 py-3 rounded-full bg-white text-indigo-600 font-medium hover:bg-white/90 transition-all duration-300 min-w-[200px]">
                      {dictionary.common.contactUs}
                    </button>
                  </Link>
                  <Link href={`/${params.lang}/book-consultation`}>
                    <button className="px-8 py-3 rounded-full border border-white/30 text-white font-medium hover:bg-white/10 transition-all duration-300 min-w-[200px]">
                      {dictionary.common.bookConsultation}
                    </button>
                  </Link>
                </div>
              </FadeInUp>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
