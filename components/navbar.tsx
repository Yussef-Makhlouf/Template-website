"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, Globe, X, ChevronDown, ChevronRight, Home, Info, Trophy, Briefcase, BookOpen, UserPlus, Mail, CalendarClock } from "lucide-react"
import { MotionDiv, AnimatePresence } from "@/app/components/client/MotionComponents"

export function Navbar({ lang, dictionary }: { lang: string; dictionary: any }) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [isMounted, setIsMounted] = useState(false)
  const [currentPath, setCurrentPath] = useState("")

  useEffect(() => {
    setIsMounted(true)
    setCurrentPath(window.location.pathname)
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    window.addEventListener("resize", handleResize)
    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  const oppositeLanguage = lang === "ar" ? "en" : "ar"
  const isRtl = lang === "ar"

  // Get icon based on link key
  const getNavIcon = (key: string) => {
    switch (key) {
      case 'home': return <Home className="h-5 w-5" />;
      case 'about': return <Info className="h-5 w-5" />;
      case 'whyUs': return <Trophy className="h-5 w-5" />;
      case 'services': return <Briefcase className="h-5 w-5" />;
      case 'library': return <BookOpen className="h-5 w-5" />;
      case 'career': return <UserPlus className="h-5 w-5" />;
      case 'contact': return <Mail className="h-5 w-5" />;
      case 'bookConsultation': return <CalendarClock className="h-5 w-5" />;
      default: return <ChevronRight className="h-5 w-5" />;
    }
  };

  // Main navigation items with icons
  const navLinks = [
    { href: `/${lang}`, label: dictionary.navigation.home, key: 'home', dropdown: null },
    { href: `/${lang}/about`, label: dictionary.navigation.about, key: 'about', dropdown: null },
    { href: `/${lang}/why-us`, label: dictionary.navigation.whyUs, key: 'whyUs', dropdown: null },
    { href: `/${lang}/services`, label: dictionary.navigation.services, key: 'services', dropdown: null },
    { href: `/${lang}/library`, label: dictionary.navigation.library, key: 'library', dropdown: null },
    { href: `/${lang}/career`, label: dictionary.navigation.career, key: 'career', dropdown: null },
    { href: `/${lang}/contact`, label: dictionary.navigation.contact, key: 'contact', dropdown: null },
  ]

  // Define type for dropdown items
  type DropdownItem = {
    href: string;
    label: string;
  };

  // Only render motion animations on client
  if (!isMounted) {
    return null
  }

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg"
          : "bg-white/90 backdrop-blur-sm"
      }`}
      dir={isRtl ? "rtl" : "ltr"}
    >
      <div className="container mx-auto h-16 lg:h-20 px-4 sm:px-6 lg:px-8">
        <div className="flex h-full items-center justify-between">
          {/* Logo */}
          <Link 
            href={`/${lang}`} 
            className="flex items-center gap-2 lg:gap-3 group"
          >
            <div className="flex h-8 w-8 lg:h-10 lg:w-10 items-center justify-center rounded-full bg-gradient-to-r from-indigo-600 to-blue-500 text-white font-bold text-base lg:text-lg transition-transform duration-300 group-hover:scale-105">
              CS
            </div>
            <span className="text-base lg:text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-500 transition-all duration-300 group-hover:tracking-wider">
              Capital Smart
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <div 
                key={link.href} 
                className="relative"
                onMouseEnter={() => link.dropdown && setActiveDropdown(link.href)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={link.href}
                  className={`text-sm font-medium transition-all duration-300 relative group py-2 px-1 flex items-center gap-1 ${
                    currentPath === link.href ? "text-indigo-600" : "text-gray-800 hover:text-indigo-600"
                  }`}
                  onClick={() => setActiveDropdown(null)}
                >
                  {link.label}
                  {link.dropdown && (
                    <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${activeDropdown === link.href ? 'rotate-180' : ''}`} />
                  )}
                  <span className={`absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-indigo-600 to-blue-500 transition-all duration-300 ${
                    currentPath === link.href ? "w-full" : "w-0 group-hover:w-full"
                  }`}></span>
                </Link>
                
                {link.dropdown && activeDropdown === link.href && (
                  <AnimatePresence>
                    <MotionDiv
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-1 w-48 bg-white rounded-md shadow-lg py-2 z-50"
                    >
                      {(link.dropdown as DropdownItem[])?.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600"
                          onClick={() => setActiveDropdown(null)}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </MotionDiv>
                  </AnimatePresence>
                )}
              </div>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <Link href={`/${lang}/book-consultation`}>
              <button 
                className="px-5 py-2 rounded-full text-white font-medium bg-gradient-to-r from-indigo-600 to-blue-500 hover:shadow-lg hover:shadow-indigo-200 transition-all duration-300 text-sm"
              >
                {dictionary.navigation.bookConsultation}
              </button>
            </Link>

            <Link 
              href={`/${oppositeLanguage}${window.location.pathname.substring(3)}`}
              className="rounded-full p-2 text-indigo-600 hover:bg-indigo-50 transition-all duration-300"
              aria-label="Switch language"
            >
              <Globe className="h-5 w-5" />
            </Link>
          </div>

          {/* Mobile Navigation Trigger */}
          <div className="flex lg:hidden items-center gap-2 ">
            <Link 
              href={`/${oppositeLanguage}${window.location.pathname.substring(3)}`} 
              className="rounded-full p-1.5 text-indigo-600 hover:bg-indigo-50 transition-all duration-300"
              aria-label="Switch language"
            >
              <Globe className="h-5 w-5" />
            </Link>

            <button
              className="flex items-center justify-center rounded-full w-8 h-8 bg-gradient-to-r from-indigo-50 to-blue-50 text-indigo-600 hover:from-indigo-100 hover:to-blue-100 transition-all duration-300"
              onClick={() => setIsOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu (Slide Out) */}
      <AnimatePresence > 
        {isOpen && (
          <>
            <MotionDiv
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
              onClick={() => setIsOpen(false)}
            />
            
            <MotionDiv
              initial={{ x: isRtl ? "100%" : "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: isRtl ? "100%" : "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className={`fixed top-0 ${isRtl ? "right-0" : "left-0"} h-full w-[80%] max-w-[320px]  bg-white shadow-2xl z-50 `}
              dir={isRtl ? "rtl" : "ltr"}
            >
              {/* Mobile Menu Header */}
              <div className="sticky top-0 flex items-center justify-between p-4 border-b bg-white/95 backdrop-blur-sm z-10">
                <Link href={`/${lang}`} className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-r from-indigo-600 to-blue-500 text-white font-bold text-base transition-transform duration-300">
                    CS
                  </div>
                  <span className="text-base font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-500">
                    Capital Smart
                  </span>
                </Link>
                <button 
                  className="flex items-center justify-center rounded-full w-8 h-8 bg-gray-100 text-gray-700 hover:bg-gray-200 transition-all duration-200" 
                  onClick={() => setIsOpen(false)}
                  aria-label="Close menu"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Mobile Menu Items */}
              <div className="py-3 px-3 h-full ">
                <nav className="flex flex-col space-y-1 bg-gray-100">
                  {navLinks.map((link, index) => (
                    <MotionDiv
                      key={link.href}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + index * 0.05 }}
                    >
                      <Link
                        href={link.href}
                        className={`flex items-center rounded-lg p-2.5 text-sm transition-all duration-200 ${
                          currentPath === link.href 
                            ? "bg-indigo-50 text-indigo-600 font-medium" 
                            : "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
                        }`}
                        onClick={() => setIsOpen(false)}
                      >
                        <span className="flex items-center justify-center w-7 h-7 rounded-full bg-indigo-100 text-indigo-600 mr-2.5">
                          {getNavIcon(link.key)}
                        </span>
                        <span>{link.label}</span>
                      </Link>
                    </MotionDiv>
                  ))}
                </nav>

                {/* Mobile CTA Button */}
                <div className="mt-5 px-2">
                  <Link 
                    href={`/${lang}/book-consultation`}
                    onClick={() => setIsOpen(false)}
                  >
                    <button className="w-full px-3 py-2.5 rounded-lg text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-blue-500 hover:shadow-md hover:shadow-indigo-200 transition-all duration-300 flex items-center justify-center gap-2">
                      <CalendarClock className="h-4 w-4" />
                      {dictionary.navigation.bookConsultation}
                    </button>
                  </Link>
                </div>
              </div>
            </MotionDiv>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
