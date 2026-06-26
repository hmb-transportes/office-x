import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'

const Services = () => {
  const openWhatsApp = () => {
    const message = encodeURIComponent('Olá! Quero contratar a instalação do Office 2019 por R$ 50.')
    window.open(`https://wa.me/5592985149207?text=${message}`, '_blank')
  }

  return (
    <section id="servicos" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black font-outfit text-gray-900 mb-4">
            Nosso Serviço
          </h2>
          <p className="text-xl text-gray-600">
            Microsoft Office 2019 instalado e funcionando
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 md:p-12 border border-gray-200">
            {/* Title */}
            <h3 className="text-3xl font-bold font-outfit text-gray-900 mb-8 text-center">
              Microsoft Office 2019 Completo
            </h3>

            {/* Checklist */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {[
                'Instalação remota via AnyDesk',
                'Programas: Word, Excel, PowerPoint, Outlook',
                'Ativação permanente',
                'Acompanhamento em tempo real',
                'Suporte pós-instalação'
              ].map((item, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-ofx-red rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>

            {/* Badges */}
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {['Word', 'Excel', 'PowerPoint', 'Outlook'].map((program) => (
                <span
                  key={program}
                  className="bg-ofx-red text-white px-4 py-2 rounded-full font-semibold"
                >
                  {program}
                </span>
              ))}
            </div>

            {/* Price */}
            <div className="text-center mb-8">
              <div className="text-5xl font-black text-ofx-red mb-2">R$ 50,00</div>
              <p className="text-gray-600">Instalação completa</p>
            </div>

            {/* CTA */}
            <button
              onClick={openWhatsApp}
              className="w-full bg-whatsapp text-white py-4 rounded-xl font-semibold hover:bg-whatsapp/90 transition-colors flex items-center justify-center space-x-2 text-lg"
            >
              <MessageCircle size={24} />
              <span>Contratar por R$ 50,00</span>
            </button>

            <p className="text-center text-sm text-gray-500 mt-4">
              Ou use o cupom de 1ª compra para pagar apenas R$ 35
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Services
