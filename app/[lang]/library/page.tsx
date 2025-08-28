import Image from "next/image"
import Link from "next/link"
import { getDictionary } from "../dictionaries"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BookOpen, Video, Search, ArrowRight, Clock, Tag, Bookmark, TrendingUp, ChevronRight } from "lucide-react"
import { FadeIn, FadeInUp, ScaleIn } from "@/app/components/client/MotionComponents"

export default async function LibraryPage({ params }: { params: { lang: string } }) {
  const dictionary = await getDictionary(params.lang)
  const isRtl = params.lang === "ar"

  // Sample articles data
  const articles = [
    {
      id: 1,
      title: params.lang === "ar" ? "دليل الضرائب للشركات في مصر 2023" : "Tax Guide for Companies in Egypt 2023",
      description:
        params.lang === "ar"
          ? "دليل شامل للضرائب المفروضة على الشركات في مصر، بما في ذلك التغييرات الأخيرة في القوانين الضريبية."
          : "A comprehensive guide to corporate taxation in Egypt, including recent changes in tax laws.",
      image: "/placeholder.svg?height=200&width=300",
      category: "tax",
      date: "2023-05-15",
      featured: true,
    },
    {
      id: 2,
      title:
        params.lang === "ar"
          ? "كيفية إعداد خطة مالية فعالة لشركتك الناشئة"
          : "How to Create an Effective Financial Plan for Your Startup",
      description:
        params.lang === "ar"
          ? "خطوات عملية لإعداد خطة مالية قوية تساعد شركتك الناشئة على النمو والنجاح."
          : "Practical steps to create a robust financial plan that helps your startup grow and succeed.",
      image: "/placeholder.svg?height=200&width=300",
      category: "finance",
      date: "2023-06-22",
      featured: false,
    },
    {
      id: 3,
      title:
        params.lang === "ar"
          ? "فهم معايير التقارير المالية الدولية (IFRS)"
          : "Understanding International Financial Reporting Standards (IFRS)",
      description:
        params.lang === "ar"
          ? "دليل مبسط لفهم معايير التقارير المالية الدولية وكيفية تطبيقها في شركتك."
          : "A simplified guide to understanding IFRS and how to apply them in your company.",
      image: "/placeholder.svg?height=200&width=300",
      category: "accounting",
      date: "2023-04-10",
      featured: false,
    },
    {
      id: 4,
      title:
        params.lang === "ar" ? "استراتيجيات الاستثمار في السوق السعودي" : "Investment Strategies in the Saudi Market",
      description:
        params.lang === "ar"
          ? "نظرة عامة على فرص الاستثمار في السوق السعودي واستراتيجيات للمستثمرين."
          : "An overview of investment opportunities in the Saudi market and strategies for investors.",
      image: "/placeholder.svg?height=200&width=300",
      category: "investment",
      date: "2023-07-05",
      featured: true,
    },
    {
      id: 5,
      title: params.lang === "ar" ? "دليل تنفيذ نظام ERP في شركتك" : "Guide to Implementing ERP System in Your Company",
      description:
        params.lang === "ar"
          ? "خطوات عملية لتنفيذ نظام تخطيط موارد المؤسسات بنجاح في شركتك."
          : "Practical steps to successfully implement an Enterprise Resource Planning system in your company.",
      image: "/placeholder.svg?height=200&width=300",
      category: "technology",
      date: "2023-03-18",
      featured: false,
    },
    {
      id: 6,
      title:
        params.lang === "ar"
          ? "فهم الزكاة وتطبيقها على الشركات"
          : "Understanding Zakat and Its Application to Companies",
      description:
        params.lang === "ar"
          ? "دليل شامل لفهم الزكاة وكيفية حسابها وتطبيقها على الشركات."
          : "A comprehensive guide to understanding Zakat and how to calculate and apply it to companies.",
      image: "/placeholder.svg?height=200&width=300",
      category: "tax",
      date: "2023-02-25",
      featured: false,
    },
  ]

  // Format date function
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return new Intl.DateTimeFormat(params.lang === "ar" ? "ar-EG" : "en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(date)
  }

  // Get featured articles
  const featuredArticles = articles.filter(article => article.featured)

  return (
    <div className="flex flex-col min-h-screen">
      {/* Enhanced Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        {/* Background with gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-blue-600 opacity-95"></div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full bg-[url('/grid-pattern.svg')] opacity-20"></div>
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-indigo-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
        
        <div className="container relative z-10 px-4 md:px-6">
          <FadeInUp delay={0.1} className="text-center mb-8">
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
              {params.lang === "ar" ? "المكتبة والموارد التعليمية" : "Knowledge Library & Resources"}
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-[800px] mx-auto mb-8">
              {params.lang === "ar"
                ? "استكشف مجموعتنا من المقالات والموارد المالية والتجارية لمساعدتك في تنمية أعمالك وتحقيق النجاح"
                : "Explore our collection of financial and business articles and resources to help you grow your business and achieve success"}
            </p>
          </FadeInUp>
          

        </div>
      </section>

      {/* Featured Articles Section */}
      <section className="py-16 bg-gradient-to-b from-indigo-50 to-white">
        <div className="container px-4 md:px-6">
          <FadeInUp delay={0.1} className="mb-12">
            <div className="flex items-center justify-between">
              <div>
                <span className="px-4 py-1.5 text-sm font-medium bg-gradient-to-r from-indigo-50 to-blue-50 text-indigo-600 rounded-full inline-block mb-2 border border-indigo-100">
                  {params.lang === "ar" ? "مميز" : "FEATURED"}
                </span>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                  {params.lang === "ar" ? "مقالات مميزة" : "Featured Articles"}
                </h2>
              </div>
      
            </div>
          </FadeInUp>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredArticles.map((article, index) => (
              <ScaleIn key={article.id} delay={0.1 * (index + 1)} className="h-full">
                <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col md:flex-row h-full">
                  <div className="md:w-2/5 relative h-60 md:h-auto">
                    <Image
                      src={article.image || "/placeholder.svg"}
                      alt={article.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-indigo-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                      {article.category}
                    </div>
                  </div>
                  <div className="md:w-3/5 p-6 flex flex-col">
                    <div className="flex items-center gap-3 mb-3 text-sm text-gray-500">
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {formatDate(article.date)}
                      </div>
                      <div className="flex items-center">
                        <Tag className="h-4 w-4 mr-1" />
                        {article.category}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-gray-900">{article.title}</h3>
                    <p className="text-black mb-6 flex-grow">{article.description}</p>
                    <Link href={`/${params.lang}/library/${article.id}`}>
                      <Button variant="outline" className="bg-indigo-600 text-white hover:bg-indigo-700">
                        {dictionary.common.readMore}
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </ScaleIn>
            ))}
          </div>
        </div>
      </section>

      {/* Library Content with Enhanced Tabs */}
      <section className="py-16 md:py-24">
        <div className="container px-4 md:px-6">
          <FadeInUp delay={0.1} className="text-center mb-12">
            <span className="px-4 py-1.5 text-sm font-medium bg-gradient-to-r from-indigo-50 to-blue-50 text-indigo-600 rounded-full inline-block mb-4 border border-indigo-100">
              {params.lang === "ar" ? "استكشف" : "EXPLORE"}
            </span>
            <h2 className="text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-500">
              {params.lang === "ar" ? "مكتبة المعرفة" : "Knowledge Library"}
            </h2>
            <p className="text-black max-w-2xl mx-auto">
              {params.lang === "ar" 
                ? "تصفح مجموعتنا من المقالات والأدلة والفيديوهات التعليمية المصممة لمساعدتك على النمو في عالم الأعمال"
                : "Browse our collection of articles, guides, and educational videos designed to help you grow in the business world"
              }
            </p>
          </FadeInUp>

          <Tabs defaultValue="articles" className="mb-12">
            <TabsList className="bg-indigo-50/50 p-1 rounded-full max-w-md mx-auto">
              <TabsTrigger 
                value="articles" 
                className="rounded-full data-[state=active]:bg-white data-[state=active]:text-indigo-600 data-[state=active]:shadow-sm"
              >
                {params.lang === "ar" ? "المقالات" : "Articles"}
              </TabsTrigger>
              <TabsTrigger 
                value="guides" 
                className="rounded-full data-[state=active]:bg-white data-[state=active]:text-indigo-600 data-[state=active]:shadow-sm"
              >
                {params.lang === "ar" ? "الأدلة" : "Guides"}
              </TabsTrigger>
              <TabsTrigger 
                value="videos" 
                className="rounded-full data-[state=active]:bg-white data-[state=active]:text-indigo-600 data-[state=active]:shadow-sm"
              >
                {params.lang === "ar" ? "الفيديوهات" : "Videos"}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="articles" className="mt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {articles.map((article, index) => (
                  <ScaleIn key={article.id} delay={0.05 * (index + 1)} className="h-full">
                    <Card className="h-full flex flex-col group hover:shadow-xl transition-all duration-300 border-gray-100 hover:border-indigo-100 overflow-hidden bg-white/50 backdrop-blur-sm">
                      <div className="relative h-48 w-full overflow-hidden">
                        <Image
                          src={article.image || "/placeholder.svg"}
                          alt={article.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-indigo-700 px-3 py-1 rounded-full text-xs font-medium shadow-sm">
                          {article.category}
                        </div>
                        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                          <div className="flex items-center text-white text-xs">
                            <Clock className="h-3 w-3 mr-1" />
                            <span>{formatDate(article.date)}</span>
                          </div>
                          <button className="text-white/80 hover:text-white text-black">
                            <Bookmark className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                      <CardHeader className="pt-6 pb-0">
                        <CardTitle className="line-clamp-2 group-hover:text-indigo-700 text-black text-lg font-bold">
                          {article.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="flex-grow pt-4">
                        <p className="text-black line-clamp-3 text-sm leading-relaxed">
                          {article.description}
                        </p>
                      </CardContent>
                      <CardFooter className="pt-4 pb-6">
                        <Link href={`/${params.lang}/library/${article.id}`} className="w-full">
                          <Button 
                            variant="ghost" 
                            className="w-full text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 justify-start px-0 group/btn"
                          >
                            {dictionary.common.readMore}
                            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                          </Button>
                        </Link>
                      </CardFooter>
                    </Card>
                  </ScaleIn>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="guides" className="mt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((guide, index) => (
                  <ScaleIn key={guide} delay={0.05 * (index + 1)} className="h-full">
                    <Card className="h-full flex flex-col group hover:shadow-xl transition-all duration-300 border-gray-100 hover:border-indigo-100 bg-white/50 backdrop-blur-sm">
                      <div className="relative p-8 pt-12 text-center">
                        <div className="absolute -top-6 inset-x-0 flex justify-center">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-50 to-blue-50 flex items-center justify-center border border-indigo-100 group-hover:from-indigo-100 group-hover:to-blue-100 transition-all duration-300 shadow-lg">
                            <BookOpen className="h-6 w-6 text-indigo-600" />
                          </div>
                        </div>
                        
                        <CardTitle className="text-center group-hover:text-indigo-700 text-black mb-4 text-xl font-bold">
                          {params.lang === "ar" ? `دليل شامل ${guide}` : `Comprehensive Guide ${guide}`}
                        </CardTitle>
                      
                        <div className="inline-flex items-center justify-center gap-3 mb-6">
                          <span className="text-xs font-medium bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full">
                            {params.lang === "ar" ? "الضرائب" : "Taxation"}
                          </span>
                          <span className="text-xs font-medium bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
                            {params.lang === "ar" ? "شائع" : "Popular"}
                          </span>
                        </div>
                      </div>
                      
                      <CardContent className="flex-grow text-center px-8">
                        <p className="text-black text-sm leading-relaxed">
                          {params.lang === "ar"
                            ? "دليل شامل يغطي جميع جوانب الموضوع بتفاصيل عملية ونصائح قيمة لنجاح أعمالك."
                            : "A comprehensive guide covering all aspects of the topic with practical details and valuable tips for your business success."}
                        </p>
                        <div className="flex items-center justify-center gap-6 mt-6 text-xs text-gray-500">
                          <div className="flex items-center">
                            <Clock className="h-3 w-3 mr-1" />
                            <span>15 {params.lang === "ar" ? "دقيقة" : "min"}</span>
                          </div>
                          <div className="flex items-center">
                            <TrendingUp className="h-3 w-3 mr-1" />
                            <span>4.8/5</span>
                          </div>
                        </div>
                      </CardContent>
                      
                      <CardFooter className="flex justify-center pt-0 pb-8">
                        <Link href={`/${params.lang}/library/guide-${guide}`}>
                          <Button 
                            variant="outline" 
                            size="sm"
                            className="group-hover:bg-indigo-50 group-hover:text-indigo-700 group-hover:border-indigo-200 transition-all duration-300 group/btn"
                          >
                            {dictionary.common.readMore}
                            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                          </Button>
                        </Link>
                      </CardFooter>
                    </Card>
                  </ScaleIn>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="videos" className="mt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((video, index) => (
                  <ScaleIn key={video} delay={0.05 * (index + 1)} className="h-full">
                    <Card className="h-full flex flex-col group hover:shadow-xl transition-all duration-300 border-gray-100 hover:border-indigo-100 overflow-hidden bg-white/50 backdrop-blur-sm">
                      <div className="relative h-48 w-full overflow-hidden">
                        <Image
                          src={`/placeholder.svg?height=200&width=300`}
                          alt={`Video ${video}`}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 shadow-xl">
                            <div className="w-0 h-0 border-t-[7px] border-t-transparent border-l-[14px] border-l-indigo-600 border-b-[7px] border-b-transparent ml-1.5"></div>
                          </div>
                        </div>
                        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
                          <div className="bg-black/60 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full">
                            {`${5 + video}:${video * 10}`} {params.lang === "ar" ? "دقائق" : "min"}
                          </div>
                          <div className="bg-indigo-600/90 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full">
                            {params.lang === "ar" ? "فيديو" : "VIDEO"}
                          </div>
                        </div>
                      </div>
                      <CardHeader className="pt-6 pb-0">
                        <CardTitle className="group-hover:text-indigo-700 text-black text-lg font-bold">
                          {params.lang === "ar" ? `فيديو تعليمي ${video}` : `Educational Video ${video}`}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="flex-grow pt-4">
                        <p className="text-black text-sm leading-relaxed line-clamp-3">
                          {params.lang === "ar"
                            ? "فيديو تعليمي يشرح المفاهيم والممارسات المالية الأساسية بطريقة سهلة الفهم لتنمية أعمالك."
                            : "An educational video explaining key financial concepts and practices in an easy-to-understand way to grow your business."}
                        </p>
                      </CardContent>
                      <CardFooter className="pt-4 pb-6">
                        <Link href={`/${params.lang}/library/video-${video}`} className="w-full">
                          <Button 
                            variant="ghost" 
                            className="w-full text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 justify-start px-0 group/btn"
                          >
                            {params.lang === "ar" ? "مشاهدة الفيديو" : "Watch Video"}
                            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                          </Button>
                        </Link>
                      </CardFooter>
                    </Card>
                  </ScaleIn>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Enhanced Newsletter Subscription */}
      <section className="py-16 bg-gradient-to-r from-indigo-600 to-blue-600">
        <div className="container px-4 md:px-6">
          <div className="max-w-3xl mx-auto">
            {/* <FadeInUp delay={0.1} className="text-center mb-10">
              <span className="px-4 py-1.5 text-sm font-medium bg-white/10 text-white rounded-full inline-block mb-4 border border-white/20">
                {params.lang === "ar" ? "ابق على اطلاع" : "STAY UPDATED"}
              </span>
              <h2 className="text-3xl font-bold text-white mb-4">
                {params.lang === "ar" ? "اشترك في نشرتنا الإخبارية" : "Subscribe to Our Newsletter"}
              </h2>
              <p className="text-white/90 max-w-2xl mx-auto text-lg">
                {params.lang === "ar"
                  ? "احصل على أحدث المقالات والأدلة والأخبار المالية مباشرة في بريدك الإلكتروني. نرسل رسائل شهرية فقط."
                  : "Get the latest articles, guides, and financial news delivered straight to your inbox. We only send monthly emails."}
              </p>
            </FadeInUp>
            
            <FadeInUp delay={0.2}>
              <div className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
                <input
                  type="email"
                  placeholder={params.lang === "ar" ? "البريد الإلكتروني" : "Your email address"}
                  className="flex-grow rounded-full px-6 py-3 border-2 border-white/30 bg-white/10 text-white placeholder-white/70 focus:outline-none focus:border-white"
                />
                <button className="rounded-full bg-white text-indigo-600 font-medium hover:bg-white/90 transition-all duration-300 px-8 py-3 whitespace-nowrap">
                  {params.lang === "ar" ? "اشترك الآن" : "Subscribe Now"}
                </button>
              </div>
              <p className="text-center text-white/70 text-sm mt-4">
                {params.lang === "ar"
                  ? "لن نرسل لك رسائل غير مرغوب فيها أبدًا. اطلع على سياسة الخصوصية الخاصة بنا."
                  : "We'll never send you spam. View our privacy policy."}
              </p>
            </FadeInUp> */}
          </div>
        </div>
      </section>
    </div>
  )
}
