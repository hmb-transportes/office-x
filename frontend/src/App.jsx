import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Toaster } from 'sonner'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import PageLoader from './components/PageLoader'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import SupportModal from './components/SupportModal'
import Hero from './sections/Hero'
import Promo from './sections/Promo'
import Services from './sections/Services'
import HowItWorks from './sections/HowItWorks'
import AnyDesk from './sections/AnyDesk'
import Guarantee from './sections/Guarantee'
import WhyOFX from './sections/WhyOFX'
import Reviews from './sections/Reviews'
import FAQ from './sections/FAQ'
import Contact from './sections/Contact'

function App() {
  const [loading, setLoading] = useState(true)
  const [supportModalOpen, setSupportModalOpen] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 900)
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return <PageLoader />
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar onSupportClick={() => setSupportModalOpen(true)} />
      
      <main>
        <Hero onSupportClick={() => setSupportModalOpen(true)} />
        <Promo />
        <Services />
        <HowItWorks />
        <AnyDesk />
        <Guarantee />
        <WhyOFX />
        <Reviews />
        <FAQ />
        <Contact />
      </main>

      <Footer />
      <FloatingWhatsApp />
      
      <AnimatePresence>
        {supportModalOpen && (
          <SupportModal onClose={() => setSupportModalOpen(false)} />
        )}
      </AnimatePresence>
      
      <Toaster position="top-right" richColors />
    </div>
  )
}

export default App
