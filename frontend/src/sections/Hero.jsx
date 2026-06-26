import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { ArrowRight, Clock, Monitor, CheckCircle } from 'lucide-react'

const Hero = ({ onSupportClick }) => {
  const [online, setOnline] = useState(true)

  useEffect(() => {
    const checkStatus = async () => {
      try {
        const response = await fetch('/api/status')
        const data = await response.json()
        setOnline(data.online)
      } catch (error) {
        console.error('Error checking status:', error)
      }
    }
    checkStatus()
    const interval = setInterval(checkStatus, 60000)
    return () => clearInterval(interval)
  }, [])

  const scrollToPromo = () => {
    document.getElementById('promo')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="min-h-screen flex items-center pt-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center bg-ofx-red/10 text-ofx-red px-4 py-2 rounded-full text-sm font-semibold mb-6 animate-pulse-slow"
            >
              1ª COMPRA POR R$ 35 · GARANTIA 5 MESES
            </motion.div>

            {/* Title */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black font-outfit leading-tight mb-6">
              Microsoft
              <br />
              <span className="text-gradient">Office 2019</span>
              <br />
              no seu computador.
            </h1>

            {/* Description */}
            <p className="text-xl text-gray-600 mb-8 max-w-lg">
              Instalação remota profissional em ~30 minutos. 
              Garantia de 5 meses com reembolso via Pix se não funcionar.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={scrollToPromo}
                className="bg-ofx-red text-white px-8 py-4 rounded-xl font-semibold hover:bg-ofx-red-dark transition-colors flex items-center justify-center space-x-2"
              >
                <span>Quero R$ 35 na 1ª compra</span>
                <ArrowRight size={20} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onSupportClick}
                className="border-2 border-ofx-red text-ofx-red px-8 py-4 rounded-xl font-semibold hover:bg-ofx-red/5 transition-colors"
              >
                Falar com o suporte
              </motion.button>
            </div>

            {/* Mini Cards */}
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center space-x-2 text-gray-600">
                <Monitor size={20} className="text-ofx-red" />
                <span className="text-sm font-medium">Office 2019</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-600">
                <Clock size={20} className="text-ofx-red" />
                <span className="text-sm font-medium">~30 min</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-600">
                <CheckCircle size={20} className="text-ofx-red" />
                <span className="text-sm font-medium">AnyDesk</span>
              </div>
            </div>
          </motion.div>

          {/* Right Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 border border-gray-200"
          >
            <div className="text-center mb-6">
              <div className="text-4xl font-black font-outfit text-gray-800 mb-2">OFX</div>
              <p className="text-gray-600 text-sm">Soluções de Office e Tecnologia</p>
            </div>

            {/* Price */}
            <div className="text-center mb-6">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <span className="text-3xl font-bold text-gray-400 line-through">R$ 50</span>
                <span className="text-5xl font-black text-ofx-red">R$ 35</span>
              </div>
              <div className="bg-ofx-red text-white text-xs font-bold px-3 py-1 rounded-full inline-block">
                1ª COMPRA
              </div>
            </div>

            {/* Programs */}
            <div className="space-y-3 mb-6">
              {['Word', 'Excel', 'PowerPoint', 'Outlook'].map((program) => (
                <div key={program} className="flex items-center space-x-3">
                  <CheckCircle size={20} className="text-ofx-red" />
                  <span className="text-gray-700 font-medium">{program}</span>
                </div>
              ))}
            </div>

            {/* Status */}
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <div className="flex items-center justify-between">
                <span className="text-gray-600 text-sm">Status do atendimento</span>
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${online ? 'bg-green-500' : 'bg-gray-400'}`} />
                  <span className={`text-sm font-semibold ${online ? 'text-green-600' : 'text-gray-500'}`}>
                    {online ? 'Online' : 'Offline'}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero
