import { motion } from 'framer-motion'
import { Shield, Clock, MessageCircle, CreditCard, Monitor, Lock } from 'lucide-react'

const WhyOFX = () => {
  const benefits = [
    {
      icon: <Shield size={32} />,
      title: 'Atendimento seguro',
      description: 'Acesso remoto apenas ao necessário, sem invasão de privacidade'
    },
    {
      icon: <Clock size={32} />,
      title: 'Rápido',
      description: 'Instalação completa em aproximadamente 30 minutos'
    },
    {
      icon: <MessageCircle size={32} />,
      title: 'Suporte direto',
      description: 'Atendimento humano direto, sem call center ou robôs'
    },
    {
      icon: <CreditCard size={32} />,
      title: 'Pagamento Pix',
      description: 'Pagamento rápido e seguro via Pix antes da instalação'
    },
    {
      icon: <Monitor size={32} />,
      title: '100% remoto',
      description: 'Sem necessidade de deslocamento, tudo feito online'
    },
    {
      icon: <Lock size={32} />,
      title: 'Acesso controlado',
      description: 'Acesso apenas aos arquivos necessários para a instalação'
    }
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black font-outfit text-gray-900 mb-4">
            Por que escolher a OFX
          </h2>
          <p className="text-xl text-gray-600">
            Diferenciais que fazem a diferença
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow border border-gray-200"
            >
              <div className="text-ofx-red mb-4">{benefit.icon}</div>
              <h3 className="text-lg font-bold font-outfit mb-2">{benefit.title}</h3>
              <p className="text-gray-600 text-sm">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyOFX
