import { motion } from 'framer-motion'
import { useState } from 'react'
import { Download, Clipboard, MessageCircle, Check } from 'lucide-react'
import { toast } from 'sonner'

const AnyDesk = () => {
  const [anydeskCode, setAnydeskCode] = useState('')
  const [step1Complete, setStep1Complete] = useState(false)
  const [step2Complete, setStep2Complete] = useState(false)

  const formatAnyDeskCode = (value) => {
    const numbers = value.replace(/\D/g, '')
    return numbers.replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3')
  }

  const handleCodeChange = (e) => {
    const formatted = formatAnyDeskCode(e.target.value)
    setAnydeskCode(formatted)
    setStep2Complete(formatted.replace(/\s/g, '').length === 9)
  }

  const pasteFromClipboard = async () => {
    try {
      const text = await navigator.clipboard.readText()
      const formatted = formatAnyDeskCode(text)
      setAnydeskCode(formatted)
      setStep2Complete(formatted.replace(/\s/g, '').length === 9)
      toast.success('Código colado!')
    } catch (error) {
      toast.error('Erro ao colar código')
    }
  }

  const openWhatsApp = () => {
    const message = encodeURIComponent(
      `Olá! Já instalei o AnyDesk.\n\nMeu código: ${anydeskCode}\n\nPode iniciar a instalação do Office 2019?`
    )
    window.open(`https://wa.me/5592985149207?text=${message}`, '_blank')
  }

  return (
    <section id="anydesk" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black font-outfit text-gray-900 mb-4">
            AnyDesk
          </h2>
          <p className="text-xl text-gray-600">
            Ferramenta segura para acesso remoto
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Step 1: Download */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`bg-gray-50 rounded-2xl p-8 border-2 transition-all ${
              step1Complete ? 'border-ofx-red' : 'border-gray-200'
            }`}
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                step1Complete ? 'bg-ofx-red text-white' : 'bg-gray-200 text-gray-600'
              }`}>
                1
              </div>
              <h3 className="text-xl font-bold font-outfit">Baixar AnyDesk</h3>
            </div>

            <a
              href="https://anydesk.com/pt/downloads/windows"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setStep1Complete(true)}
              className="block w-full bg-ofx-red text-white py-4 rounded-xl font-semibold hover:bg-ofx-red-dark transition-colors flex items-center justify-center space-x-2 mb-6"
            >
              <Download size={24} />
              <span>Baixar AnyDesk</span>
            </a>

            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <p className="text-sm text-gray-600 mb-2">
                Após baixar, instale o AnyDesk e encontre o "Seu Endereço" (9 dígitos).
              </p>
              <div className="bg-gray-100 rounded p-3 text-center">
                <span className="text-sm text-gray-500">Exemplo: 123 456 789</span>
              </div>
            </div>
          </motion.div>

          {/* Step 2: Send Code */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className={`bg-gray-50 rounded-2xl p-8 border-2 transition-all ${
              step2Complete ? 'border-ofx-red' : 'border-gray-200'
            }`}
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                step2Complete ? 'bg-ofx-red text-white' : 'bg-gray-200 text-gray-600'
              }`}>
                2
              </div>
              <h3 className="text-xl font-bold font-outfit">Enviar Código</h3>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Código AnyDesk (9 dígitos)
                </label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={anydeskCode}
                    onChange={handleCodeChange}
                    placeholder="123 456 789"
                    maxLength={11}
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ofx-red focus:border-transparent text-lg"
                  />
                  <button
                    onClick={pasteFromClipboard}
                    className="px-4 py-3 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
                    title="Colar da área de transferência"
                  >
                    <Clipboard size={20} />
                  </button>
                </div>
              </div>

              {/* Message Preview */}
              {anydeskCode && (
                <div className="bg-white rounded-lg p-4 border border-gray-200">
                  <p className="text-sm text-gray-500 mb-2">Prévia da mensagem:</p>
                  <p className="text-sm text-gray-700">
                    Olá! Já instalei o AnyDesk.<br />
                    Meu código: <span className="font-semibold">{anydeskCode}</span><br />
                    Pode iniciar a instalação do Office 2019?
                  </p>
                </div>
              )}

              <button
                onClick={openWhatsApp}
                disabled={!step2Complete}
                className="w-full bg-whatsapp text-white py-4 rounded-xl font-semibold hover:bg-whatsapp/90 transition-colors flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <MessageCircle size={24} />
                <span>Enviar para WhatsApp</span>
              </button>
            </div>
          </motion.div>
        </div>

        <div className="text-center mt-8">
          <p className="text-sm text-gray-500">
            🔒 O AnyDesk é uma ferramenta segura e amplamente utilizada para suporte remoto.
          </p>
        </div>
      </div>
    </section>
  )
}

export default AnyDesk
