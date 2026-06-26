import { motion } from 'framer-motion'
import { useState } from 'react'
import { Check, X, MessageCircle } from 'lucide-react'
import { toast } from 'sonner'
import api from '../services/api'

const Promo = () => {
  const [cpf, setCpf] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [coupon, setCoupon] = useState(null)

  const formatCPF = (value) => {
    const numbers = value.replace(/\D/g, '')
    return numbers.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')
  }

  const handleCPFChange = (e) => {
    const formatted = formatCPF(e.target.value)
    setCpf(formatted)
  }

  const checkEligibility = async () => {
    const numbers = cpf.replace(/\D/g, '')
    if (numbers.length !== 11) {
      toast.error('CPF inválido')
      return
    }

    setLoading(true)
    try {
      const response = await api.post('/promo/check', { cpf: numbers })
      setResult(response.data)
      if (response.data.eligible) {
        toast.success('Você é elegível para o desconto!')
      } else {
        toast.info('CPF já utilizado na promoção')
      }
    } catch (error) {
      toast.error('Erro ao verificar CPF')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const claimDiscount = async () => {
    const numbers = cpf.replace(/\D/g, '')
    setLoading(true)
    try {
      const response = await api.post('/promo/claim', { cpf: numbers })
      setCoupon(response.data.coupon)
      toast.success('Cupom gerado com sucesso!')
    } catch (error) {
      toast.error('Erro ao gerar cupom')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const openWhatsApp = () => {
    const maskedCPF = cpf.replace(/(\d{3})\d{3}(\d{3})\d{2}/, '$1.***.***-$2')
    const message = encodeURIComponent(
      `Olá! Quero garantir o desconto de R$ 35 na instalação do Office 2019.\n\nCupom: ${coupon}\nCPF: ${maskedCPF}`
    )
    window.open(`https://wa.me/5592985149207?text=${message}`, '_blank')
  }

  return (
    <section id="promo" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black font-outfit text-gray-900 mb-4">
            Oferta de Boas-vindas
          </h2>
          <p className="text-xl text-gray-600">
            Verifique se você é elegível para o desconto de 30%
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* CPF Validator */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200"
          >
            <h3 className="text-2xl font-bold font-outfit mb-6">Validar CPF</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  CPF (apenas números)
                </label>
                <input
                  type="text"
                  value={cpf}
                  onChange={handleCPFChange}
                  placeholder="000.000.000-00"
                  maxLength={14}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ofx-red focus:border-transparent text-lg"
                />
              </div>

              {!result && (
                <button
                  onClick={checkEligibility}
                  disabled={loading || cpf.replace(/\D/g, '').length !== 11}
                  className="w-full bg-ofx-red text-white py-3 rounded-lg font-semibold hover:bg-ofx-red-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Verificando...' : 'Verificar elegibilidade'}
                </button>
              )}

              {result && (
                <div className={`p-4 rounded-lg ${result.eligible ? 'bg-green-50 border border-green-200' : 'bg-yellow-50 border border-yellow-200'}`}>
                  <div className="flex items-center space-x-2 mb-2">
                    {result.eligible ? (
                      <Check className="text-green-600" size={24} />
                    ) : (
                      <X className="text-yellow-600" size={24} />
                    )}
                    <span className={`font-semibold ${result.eligible ? 'text-green-700' : 'text-yellow-700'}`}>
                      {result.eligible ? 'Você é elegível!' : 'CPF já utilizado'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{result.message}</p>
                </div>
              )}

              {result?.eligible && !coupon && (
                <button
                  onClick={claimDiscount}
                  disabled={loading}
                  className="w-full bg-whatsapp text-white py-3 rounded-lg font-semibold hover:bg-whatsapp/90 transition-colors disabled:opacity-50"
                >
                  {loading ? 'Gerando cupom...' : 'Garantir o desconto'}
                </button>
              )}

              {coupon && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-2">Seu cupom exclusivo:</p>
                    <div className="text-2xl font-black text-green-700 mb-4">{coupon}</div>
                    <button
                      onClick={openWhatsApp}
                      className="w-full bg-whatsapp text-white py-3 rounded-lg font-semibold hover:bg-whatsapp/90 transition-colors flex items-center justify-center space-x-2"
                    >
                      <MessageCircle size={20} />
                      <span>Enviar via WhatsApp</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            <p className="text-xs text-gray-500 mt-4">
              🔒 Seu CPF é processado com criptografia SHA-256. Não armazenamos o número original.
            </p>
          </motion.div>

          {/* Comparison Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-ofx-red to-ofx-red-dark rounded-2xl p-8 text-white"
          >
            <h3 className="text-2xl font-bold font-outfit mb-6">Comparativo</h3>
            
            <div className="space-y-6">
              {/* Price Comparison */}
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-3xl font-black">R$ 35</div>
                  <div className="text-sm opacity-80">1ª compra</div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold line-through opacity-60">R$ 50</div>
                  <div className="text-sm opacity-80">Preço normal</div>
                </div>
              </div>

              {/* Included Items */}
              <div className="space-y-3">
                {['Word', 'Excel', 'PowerPoint', 'Outlook'].map((item) => (
                  <div key={item} className="flex items-center space-x-3">
                    <Check size={20} />
                    <span>{item} 2019</span>
                  </div>
                ))}
              </div>

              {/* Guarantee */}
              <div className="bg-white/10 rounded-lg p-4">
                <div className="font-semibold mb-2">🛡️ Garantia OFX</div>
                <ul className="text-sm space-y-1 opacity-90">
                  <li>• 5 meses de garantia total</li>
                  <li>• Reembolso via Pix</li>
                  <li>• Suporte direto</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Promo
