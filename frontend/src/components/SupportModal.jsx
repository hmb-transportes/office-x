import { motion, AnimatePresence } from 'framer-motion'
import { X, MessageCircle, Mail, Copy, Check } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'

const SupportModal = ({ onClose }) => {
  const [copied, setCopied] = useState(false)
  const [online, setOnline] = useState(true)

  const copyEmail = () => {
    navigator.clipboard.writeText('suporte.ofx@gmail.com')
    setCopied(true)
    toast.success('Email copiado!')
    setTimeout(() => setCopied(false), 2000)
  }

  const whatsappNumber = '5592985149207'
  const message = encodeURIComponent('Olá! Preciso de suporte com a instalação do Office 2019.')

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold font-outfit text-gray-900">
              Falar com o Suporte
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          <div className="space-y-4">
            {/* WhatsApp Option */}
            <a
              href={`https://wa.me/${whatsappNumber}?text=${message}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-4 rounded-xl border-2 border-whatsapp/20 hover:border-whatsapp transition-all hover:bg-whatsapp/5 group"
            >
              <div className="flex items-center space-x-4">
                <div className="bg-whatsapp text-white p-3 rounded-full">
                  <MessageCircle size={24} />
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-gray-900">WhatsApp</div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <span className={`w-2 h-2 rounded-full ${online ? 'bg-green-500' : 'bg-gray-400'}`} />
                    <span>{online ? 'Online agora' : 'Offline'}</span>
                  </div>
                </div>
                <div className="text-whatsapp group-hover:scale-110 transition-transform">
                  →
                </div>
              </div>
            </a>

            {/* Email Option */}
            <div className="p-4 rounded-xl border-2 border-ofx-red/20 hover:border-ofx-red transition-all hover:bg-ofx-red/5">
              <div className="flex items-center space-x-4">
                <div className="bg-ofx-red text-white p-3 rounded-full">
                  <Mail size={24} />
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-gray-900">E-mail</div>
                  <div className="text-sm text-gray-600">suporte.ofx@gmail.com</div>
                </div>
                <button
                  onClick={copyEmail}
                  className="text-ofx-red hover:text-ofx-red-dark transition-colors"
                >
                  {copied ? <Check size={20} /> : <Copy size={20} />}
                </button>
              </div>
            </div>

            <div className="text-center text-sm text-gray-500 pt-4 border-t">
              <p>Horário de atendimento: Seg–Sáb, 08h–22h</p>
              <p className="mt-1">Resposta em até 30 minutos</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default SupportModal
