import { motion } from 'framer-motion'
import { useState } from 'react'
import { MessageCircle, Mail, Phone, Clock, Send } from 'lucide-react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    topic: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const message = encodeURIComponent(
      `Olá! Meu nome é ${formData.name}.\n\nAssunto: ${formData.topic}\n\n${formData.message}`
    )
    window.open(`https://wa.me/5592985149207?text=${message}`, '_blank')
  }

  return (
    <section id="contato" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black font-outfit text-gray-900 mb-4">
            Contato
          </h2>
          <p className="text-xl text-gray-600">
            Entre em contato conosco
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-ofx-red to-ofx-red-dark rounded-2xl p-8 text-white"
          >
            <h3 className="text-2xl font-bold font-outfit mb-6">Informações de Contato</h3>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <MessageCircle size={24} className="flex-shrink-0" />
                <div>
                  <p className="font-semibold">WhatsApp</p>
                  <p className="opacity-90">+55 92 98514-9207</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Mail size={24} className="flex-shrink-0" />
                <div>
                  <p className="font-semibold">E-mail</p>
                  <p className="opacity-90">suporte.ofx@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Clock size={24} className="flex-shrink-0" />
                <div>
                  <p className="font-semibold">Horário de Atendimento</p>
                  <p className="opacity-90">Segunda a Sábado</p>
                  <p className="opacity-90">08h às 22h</p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <a
                href="https://wa.me/5592985149207"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-whatsapp text-white px-6 py-3 rounded-lg hover:bg-whatsapp/90 transition-colors font-semibold"
              >
                <MessageCircle size={20} />
                <span>Iniciar conversa no WhatsApp</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column - Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gray-50 rounded-2xl p-8 border border-gray-200"
          >
            <h3 className="text-2xl font-bold font-outfit mb-6">Envie uma mensagem</h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nome
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Seu nome"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ofx-red focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tópico
                </label>
                <select
                  name="topic"
                  value={formData.topic}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ofx-red focus:border-transparent"
                  required
                >
                  <option value="">Selecione um tópico</option>
                  <option value="Instalação Office">Instalação Office</option>
                  <option value="Suporte Técnico">Suporte Técnico</option>
                  <option value="Garantia">Garantia</option>
                  <option value="Pagamento">Pagamento</option>
                  <option value="Outro">Outro</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mensagem
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Sua mensagem..."
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ofx-red focus:border-transparent resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-ofx-red text-white py-3 rounded-lg font-semibold hover:bg-ofx-red-dark transition-colors flex items-center justify-center space-x-2"
              >
                <Send size={20} />
                <span>Enviar via WhatsApp</span>
              </button>
            </form>

            <p className="text-xs text-gray-500 mt-4">
              Ao clicar em enviar, você será redirecionado para o WhatsApp com sua mensagem pré-preenchida.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
