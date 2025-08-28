
import { AboutSection } from "../components/aboutsection"
import { CTA } from "../components/CTA"
import { Features } from "../components/Features"
import { Hero } from "../components/Hero"


import { Services } from "../components/Services"
import { getDictionary } from "./dictionaries"

export default async function Home({ params }: { params: { lang: string } }) {
  const dictionary = await getDictionary(params.lang)

  return (
    <div className="flex flex-col">
      <Hero lang={params.lang} dictionary={dictionary} />
      <Features lang={params.lang} dictionary={dictionary} />

      <AboutSection lang={params.lang} dictionary={dictionary} />
      <Services lang={params.lang} dictionary={dictionary} />
    
      <CTA lang={params.lang} dictionary={dictionary} />
      
    </div>
  )
}
