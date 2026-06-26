import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'

const HowItWorks = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, amount: 0.3 })
  const [activeStep, setActiveStep] = useState(0)

  const steps = [
    {
      number: 1,
      title: 'Entre em contato',
      description: 'Envie uma mensagem pelo WhatsApp ou e-mail',
      icon: '💬'
    },
    {
      number: 2,
      title: 'Faça o pagamento',
      description: 'Pix de R$ 50 (ou R$ 35 na 1ª compra)',
      icon: '💳'
    },
    {
      number: 3,
      title: 'Instale o AnyDesk',
      description: 'Baixe e instale o AnyDesk no seu computador',
      icon: '📥'
    },
    {
      number: 4,
      title: 'Eu instalo o Office',
      description: 'Acesso remoto seguro para instalação',
      icon: '🖥️'
    },
    {
      number: 5,
      title: 'Pronto para usar',
      description: 'Office 2019 instalado e ativado',
      icon: '✅'
    }
  ]

  useEffect(() => {
    if (isInView) {
      const interval = setInterval(() => {
        setActiveStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev))
      }, 800)
      return () => clearInterval(interval)
    }
  }, [isInView])

  return (
    <section id="como-funciona" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black font-outfit text-gray-900 mb-4">
            Como Funciona
          </h2>
          <p className="text-xl text-gray-600">
            5 passos simples para ter o Office 2019 no seu computador
          </p>
        </div>

        <div ref={ref} className="max-w-4xl mx-auto">
          {/* Progress Bar */}
          <div className="mb-12">
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
                transition={{ duration: 0.5 }}
                className="h-full bg-ofx-red"
              />
            </div>
          </div>

          {/* Steps */}
          <div className="space-y-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -50 }}
                animate={{
                  opacity: isInView && index <= activeStep ? 1 : 0.3,
                  x: isInView && index <= activeStep ? 0 : -50
                }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`flex items-start space-x-6 ${
                  index <= activeStep ? 'opacity-100' : 'opacity-30'
                }`}
              >
                {/* Step Number */}
                <div className="flex-shrink-0">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl font-black ${
                    index <= activeStep
                      ? 'bg-ofx-red text-white'
                      : 'bg-gray-200 text-gray-500'
                  }`}>
                    {step.number}
                  </div>
                </div>

                {/* Step Content */}
                <div className="flex-1 bg-white rounded-xl p-6 shadow-md border border-gray-200">
                  <div className="flex items-center space-x-3 mb-2">
                    <span className="text-3xl">{step.icon}</span>
                    <h3 className="text-xl font-bold font-outfit text-gray-900">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
