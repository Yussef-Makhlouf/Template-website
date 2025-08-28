import Link from "next/link"
import { getDictionary } from "@/app/[lang]/dictionaries"
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react"

export async function Footer({ lang }: { lang: string }) {
  const dictionary = await getDictionary(lang)
  const isRtl = lang === "ar"

  return (
    <footer className={`bg-gray-900 text-white ${isRtl ? 'dir-rtl' : ''}`}>
      <div className={`container py-16 md:py-20 ${isRtl ? 'text-right' : 'text-left'}`}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div>
            <Link href={`/${lang}`} className={`flex items-center gap-3 mb-6 ${isRtl ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-indigo-600 to-blue-500 text-white font-bold text-lg ${isRtl ? 'order-2' : 'order-1'}`}>
                CS
              </div>
              <span className={`text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-500 ${isRtl ? 'order-1' : 'order-2'}`}>
                Capital Smart
              </span>
            </Link>
            <p className="text-gray-400 mb-6 leading-relaxed">
              {lang === "ar"
                ? "شركة استشارات مالية متخصصة تقدم استشارات مالية احترافية للأعمال المصرية ودول مجلس التعاون الخليجي."
                : "A specialized Financial Consulting Company offering professional financial consultancy to Egyptian and GCC business."}
            </p>
            <div className={`flex gap-4 ${isRtl ? 'justify-end' : 'justify-start'}`}>
              <Link
                href="#"
                className="text-gray-400 hover:text-white transition-colors p-2 bg-gray-800 rounded-full hover:bg-indigo-600"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </Link>
              <Link
                href="#"
                className="text-gray-400 hover:text-white transition-colors p-2 bg-gray-800 rounded-full hover:bg-indigo-600"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </Link>
              <Link
                href="#"
                className="text-gray-400 hover:text-white transition-colors p-2 bg-gray-800 rounded-full hover:bg-indigo-600"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </Link>
              <Link
                href="#"
                className="text-gray-400 hover:text-white transition-colors p-2 bg-gray-800 rounded-full hover:bg-indigo-600"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6 relative">
              {lang === "ar" ? "روابط سريعة" : "Quick Links"}
              <span className={`absolute bottom-0 ${isRtl ? 'right-0' : 'left-0'} w-12 h-0.5 bg-gradient-to-r from-indigo-600 to-blue-500 mt-2 -mb-2`}></span>
            </h3>
            <ul className="space-y-4">
              <li>
                <Link
                  href={`/${lang}/about`}
                  className={`text-gray-400 hover:text-white transition-colors inline-flex items-center ${isRtl ? 'flex-row-reverse' : ''}`}
                >
                  <span className={`w-1.5 h-1.5 bg-indigo-500 rounded-full ${isRtl ? 'ml-2' : 'mr-2'} inline-block`}></span>
                  {dictionary.navigation.about}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${lang}/services`}
                  className={`text-gray-400 hover:text-white transition-colors inline-flex items-center ${isRtl ? 'flex-row-reverse' : ''}`}
                >
                  <span className={`w-1.5 h-1.5 bg-indigo-500 rounded-full ${isRtl ? 'ml-2' : 'mr-2'} inline-block`}></span>
                  {dictionary.navigation.services}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${lang}/why-us`}
                  className={`text-gray-400 hover:text-white transition-colors inline-flex items-center ${isRtl ? 'flex-row-reverse' : ''}`}
                >
                  <span className={`w-1.5 h-1.5 bg-indigo-500 rounded-full ${isRtl ? 'ml-2' : 'mr-2'} inline-block`}></span>
                  {dictionary.navigation.whyUs}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${lang}/library`}
                  className={`text-gray-400 hover:text-white transition-colors inline-flex items-center ${isRtl ? 'flex-row-reverse' : ''}`}
                >
                  <span className={`w-1.5 h-1.5 bg-indigo-500 rounded-full ${isRtl ? 'ml-2' : 'mr-2'} inline-block`}></span>
                  {dictionary.navigation.library}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${lang}/career`}
                  className={`text-gray-400 hover:text-white transition-colors inline-flex items-center ${isRtl ? 'flex-row-reverse' : ''}`}
                >
                  <span className={`w-1.5 h-1.5 bg-indigo-500 rounded-full ${isRtl ? 'ml-2' : 'mr-2'} inline-block`}></span>
                  {dictionary.navigation.career}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6 relative">
              {lang === "ar" ? "خدماتنا" : "Our Services"}
              <span className={`absolute bottom-0 ${isRtl ? 'right-0' : 'left-0'} w-12 h-0.5 bg-gradient-to-r from-indigo-600 to-blue-500 mt-2 -mb-2`}></span>
            </h3>
            <ul className="space-y-4">
              <li>
                <Link
                  href={`/${lang}/services#bookkeeping`}
                  className={`text-gray-400 hover:text-white transition-colors inline-flex items-center ${isRtl ? 'flex-row-reverse' : ''}`}
                >
                  <span className={`w-1.5 h-1.5 bg-indigo-500 rounded-full ${isRtl ? 'ml-2' : 'mr-2'} inline-block`}></span>
                  {dictionary.services.items.bookkeeping.title}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${lang}/services#financial-supervision`}
                  className={`text-gray-400 hover:text-white transition-colors inline-flex items-center ${isRtl ? 'flex-row-reverse' : ''}`}
                >
                  <span className={`w-1.5 h-1.5 bg-indigo-500 rounded-full ${isRtl ? 'ml-2' : 'mr-2'} inline-block`}></span>
                  {dictionary.services.items.financialSupervision.title}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${lang}/services#virtual-cfo`}
                  className={`text-gray-400 hover:text-white transition-colors inline-flex items-center ${isRtl ? 'flex-row-reverse' : ''}`}
                >
                  <span className={`w-1.5 h-1.5 bg-indigo-500 rounded-full ${isRtl ? 'ml-2' : 'mr-2'} inline-block`}></span>
                  {dictionary.services.items.virtualCFO.title}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${lang}/services#due-diligence`}
                  className={`text-gray-400 hover:text-white transition-colors inline-flex items-center ${isRtl ? 'flex-row-reverse' : ''}`}
                >
                  <span className={`w-1.5 h-1.5 bg-indigo-500 rounded-full ${isRtl ? 'ml-2' : 'mr-2'} inline-block`}></span>
                  {dictionary.services.items.dueDiligence.title}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${lang}/services#financial-advisory`}
                  className={`text-gray-400 hover:text-white transition-colors inline-flex items-center ${isRtl ? 'flex-row-reverse' : ''}`}
                >
                  <span className={`w-1.5 h-1.5 bg-indigo-500 rounded-full ${isRtl ? 'ml-2' : 'mr-2'} inline-block`}></span>
                  {dictionary.services.items.financialAdvisory.title}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6 relative">
              {dictionary.contact.title}
              <span className={`absolute bottom-0 ${isRtl ? 'right-0' : 'left-0'} w-12 h-0.5 bg-gradient-to-r from-indigo-600 to-blue-500 mt-2 -mb-2`}></span>
            </h3>
            <ul className="space-y-4">
              <li className={`flex items-start gap-3 ${isRtl ? 'flex-row-reverse text-right' : ''}`}>
                <Phone className={`h-5 w-5 text-indigo-500 mt-0.5 ${isRtl ? 'order-last' : 'order-first'}`} />
                <span className="text-gray-400">{dictionary.contact.mobile}</span>
              </li>
              <li className={`flex items-start gap-3 ${isRtl ? 'flex-row-reverse text-right' : ''}`}>
                <Mail className={`h-5 w-5 text-indigo-500 mt-0.5 ${isRtl ? 'order-last' : 'order-first'}`} />
                <span className="text-gray-400">info@capitalsmart.com</span>
              </li>
              <li className={`flex items-start gap-3 ${isRtl ? 'flex-row-reverse text-right' : ''}`}>
                <MapPin className={`h-5 w-5 text-indigo-500 mt-0.5 ${isRtl ? 'order-last' : 'order-first'}`} />
                <span className="text-gray-400">{lang === "ar" ? "القاهرة، مصر" : "Cairo, Egypt"}</span>
              </li>
              <li className="text-gray-400 mt-4">
                <strong className="text-white block mb-1">{lang === "ar" ? "ساعات العمل:" : "Business Hours:"}</strong>
                {dictionary.contact.hours}
                <br />
                {dictionary.contact.days}
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>
            © {new Date().getFullYear()} Capital Smart. {lang === "ar" ? "جميع الحقوق محفوظة." : "All rights reserved."}
          </p>
        </div>
      </div>
    </footer>
  )
}
