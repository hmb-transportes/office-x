import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'

const FloatingWhatsApp = () => {
  const whatsappNumber = '5592985149207'
  const message = encodeURIComponent('Olá! Gostaria de saber mais sobre a instalação do Office 2019.')

  return (
    <motion.a
      href={`https://wa.me/${whatsappNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 z-50 bg-whatsapp text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transition-shadow"
      style={{
        animation: 'pulse 2s infinite'
      }}
    >
      <MessageCircle size={32} />
      <style jsx>{`
        @keyframes pulse {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.7);
          }
          50% {
            box-shadow: 0 0 0 15px rgba(37, 211, 102, 0);
          }
        }
      `}</style>
    </motion.a>
  )
}

export default FloatingWhatsApp
