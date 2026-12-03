import Hero from '../components/Hero'
import Services from '../components/ServicesColumns'
import Testimonials from '../components/Testimonials'
import CtaFinal from '../components/CtaFinal'
import Faq from '../components/Faq'

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <CtaFinal />
      <Testimonials />
      <Faq type="geral" />
    </>
  )
}
