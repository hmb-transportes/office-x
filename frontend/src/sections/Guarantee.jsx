import { motion } from 'framer-motion'
import { Shield, RefreshCw, DollarSign } from 'lucide-react'

const Guarantee = () => {
  return (
    <section id="garantia" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black font-outfit text-gray-900 mb-4">
            Garantia OFX
          </h2>
          <p className="text-xl text-gray-600">
            5 meses de garantia total
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto mb-12"
        >
          <div className="bg-gradient-to-r from-ofx-red to-ofx-red-dark rounded-2xl p-8 text-white text-center">
            <Shield size={48} className="mx-auto mb-4" />
            <h3 className="text-2xl font-bold font-outfit mb-2">Garantia Formal por Escrito</h3>
            <p className="opacity-90">
              Você recebe confirmação por e-mail com todos os termos da garantia
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            {
              icon: <RefreshCw size={32} />,
              title: 'Office com defeito',
              description: 'Conserto grátis se o Office apresentar problemas técnicos'
            },
            {
              icon: <RefreshCw size={32} />,
              title: 'Reinstalação grátis',
              description: 'Se precisar formatar o computador, reinstalamos sem custo'
            },
            {
              icon: <DollarSign size={32} />,
              title: 'Reembolso via Pix',
              description: 'Se não der jeito, devolvemos 100% via Pix'
            }
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-gray-50 rounded-xl p-6 border border-gray-200 hover:border-ofx-red transition-colors"
            >
              <div className="text-ofx-red mb-4">{item.icon}</div>
              <h3 className="text-lg font-bold font-outfit mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-sm text-gray-500">
            Garantia válida por 5 meses a partir da data da instalação
          </p>
        </div>
      </div>
    </section>
  )
}

export default Guarantee
