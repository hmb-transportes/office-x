import { motion } from 'framer-motion'
import { MessageCircle, Mail, Phone, Clock, Shield } from 'lucide-react'
import { useState, useEffect } from 'react'

const Footer = () => {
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

  const whatsappNumber = '5592985149207'
  const message = encodeURIComponent('Olá! Gostaria de saber mais sobre a instalação do Office 2019.')

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="text-3xl font-black font-outfit text-ofx-red mb-2">OFX</div>
              <p className="text-gray-400 mb-4">Soluções inteligentes. Resultados reais.</p>
              <div className="flex space-x-4">
                <a
                  href={`https://wa.me/${whatsappNumber}?text=${message}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-whatsapp text-white px-4 py-2 rounded-lg hover:bg-whatsapp/90 transition-colors flex items-center space-x-2"
                >
                  <MessageCircle size={20} />
                  <span>WhatsApp</span>
                </a>
                <a
                  href="mailto:suporte.ofx@gmail.com"
                  className="bg-ofx-red text-white px-4 py-2 rounded-lg hover:bg-ofx-red-dark transition-colors flex items-center space-x-2"
                >
                  <Mail size={20} />
                  <span>Email</span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold mb-4">Navegação</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#hero" className="hover:text-white transition-colors">Início</a></li>
              <li><a href="#promo" className="hover:text-white transition-colors">Promoção</a></li>
              <li><a href="#servicos" className="hover:text-white transition-colors">Serviços</a></li>
              <li><a href="#como-funciona" className="hover:text-white transition-colors">Como Funciona</a></li>
              <li><a href="#garantia" className="hover:text-white transition-colors">Garantia</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Status Card */}
          <div>
            <h3 className="font-semibold mb-4">Status ao Vivo</h3>
            <div className="bg-gray-800 rounded-lg p-4 space-y-3">
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${online ? 'bg-green-500' : 'bg-gray-500'}`} />
                <span className="text-sm">{online ? 'Atendimento Online' : 'Atendimento Offline'}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Clock size={16} className="text-gray-400" />
                <span className="text-sm text-gray-400">Tempo médio: ~30 min</span>
              </div>
              <div className="flex items-center space-x-3">
                <Shield size={16} className="text-gray-400" />
                <span className="text-sm text-gray-400">100% Seguro</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>© 2026 OFX. Todos os direitos reservados.</p>
          <p className="mt-2">CNPJ: (a ser preenchido)</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
