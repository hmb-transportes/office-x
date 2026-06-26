import { motion } from 'framer-motion'
import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: 'Como funciona a promoção de R$ 35?',
      answer: 'A promoção é válida para a primeira compra por CPF. Você precisa validar seu CPF na seção de promoção, e se for elegível, receberá um cupom exclusivo para pagar apenas R$ 35 em vez de R$ 50.'
    },
    {
      question: 'Qual é a garantia oferecida?',
      answer: 'Oferecemos 5 meses de garantia total. Isso inclui: conserto grátis se o Office apresentar problemas, reinstalação gratuita se você formatar o computador, e reembolso integral via Pix se não for possível resolver o problema.'
    },
    {
      question: 'Qual versão do Office será instalada?',
      answer: 'Instalamos o Microsoft Office 2019 completo, incluindo Word, Excel, PowerPoint e Outlook. É a versão mais estável e amplamente utilizada.'
    },
    {
      question: 'Como faço o pagamento?',
      answer: 'O pagamento é feito via Pix antes da instalação. Você receberá os dados do Pix após entrar em contato pelo WhatsApp ou e-mail.'
    },
    {
      question: 'O AnyDesk é seguro?',
      answer: 'Sim, o AnyDesk é uma ferramenta segura e amplamente utilizada para suporte remoto. Acessamos apenas o necessário para a instalação e você pode acompanhar todo o processo em tempo real.'
    },
    {
      question: 'Quanto tempo demora a instalação?',
      answer: 'O processo completo leva aproximadamente 30 minutos, desde o pagamento até a conclusão da instalação.'
    },
    {
      question: 'Preciso ter o Office instalado antes?',
      answer: 'Não é necessário ter nenhuma versão do Office instalada. Nós faremos a instalação completa do zero.'
    },
    {
      question: 'Quais versões do Windows são compatíveis?',
      answer: 'O Office 2019 é compatível com Windows 10 e Windows 11. Recomendamos ter pelo menos 4GB de RAM e 10GB de espaço livre em disco.'
    },
    {
      question: 'Vocês terão acesso aos meus arquivos pessoais?',
      answer: 'Não. Acessamos apenas o necessário para a instalação do Office. Você pode acompanhar todo o processo em tempo real e revogar o acesso a qualquer momento.'
    }
  ]

  return (
    <section id="faq" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black font-outfit text-gray-900 mb-4">
            Perguntas Frequentes
          </h2>
          <p className="text-xl text-gray-600">
            Tire suas dúvidas sobre nosso serviço
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-gray-900">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="text-ofx-red" size={20} />
                ) : (
                  <ChevronDown className="text-gray-400" size={20} />
                )}
              </button>
              
              {openIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-6 pb-4"
                >
                  <p className="text-gray-600">{faq.answer}</p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ
