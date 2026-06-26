import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Star, Send } from 'lucide-react'
import { toast } from 'sonner'
import api from '../services/api'

const Reviews = () => {
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    rating: 5,
    message: '',
    cpf: ''
  })

  useEffect(() => {
    fetchReviews()
  }, [])

  const fetchReviews = async () => {
    try {
      const response = await api.get('/reviews')
      setReviews(response.data)
    } catch (error) {
      console.error('Error fetching reviews:', error)
    }
  }

  const formatCPF = (value) => {
    const numbers = value.replace(/\D/g, '')
    return numbers.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')
  }

  const handleCPFChange = (e) => {
    setFormData({ ...formData, cpf: formatCPF(e.target.value) })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    const numbers = formData.cpf.replace(/\D/g, '')
    if (numbers.length !== 11) {
      toast.error('CPF inválido')
      return
    }

    if (!formData.name || !formData.message) {
      toast.error('Preencha todos os campos')
      return
    }

    setLoading(true)
    try {
      await api.post('/reviews', {
        name: formData.name,
        rating: formData.rating,
        message: formData.message,
        cpf: numbers
      })
      toast.success('Avaliação enviada com sucesso!')
      setFormData({ name: '', rating: 5, message: '', cpf: '' })
      fetchReviews()
    } catch (error) {
      toast.error('Erro ao enviar avaliação')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const renderStars = (rating, interactive = false) => {
    return [1, 2, 3, 4, 5].map((star) => (
      <Star
        key={star}
        size={20}
        className={`cursor-pointer transition-colors ${
          star <= rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
        }`}
        onClick={() => interactive && setFormData({ ...formData, rating: star })}
      />
    ))
  }

  return (
    <section id="avaliacoes" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black font-outfit text-gray-900 mb-4">
            Avaliações
          </h2>
          <p className="text-xl text-gray-600">
            O que nossos clientes dizem
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Review Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gray-50 rounded-2xl p-8 border border-gray-200"
          >
            <h3 className="text-2xl font-bold font-outfit mb-6">Deixe sua avaliação</h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nome
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Seu nome"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ofx-red focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  CPF (para validação)
                </label>
                <input
                  type="text"
                  value={formData.cpf}
                  onChange={handleCPFChange}
                  placeholder="000.000.000-00"
                  maxLength={14}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ofx-red focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Avaliação
                </label>
                <div className="flex space-x-1">
                  {renderStars(formData.rating, true)}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mensagem
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Conte sua experiência..."
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ofx-red focus:border-transparent resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-ofx-red text-white py-3 rounded-lg font-semibold hover:bg-ofx-red-dark transition-colors disabled:opacity-50 flex items-center justify-center space-x-2"
              >
                <Send size={20} />
                <span>{loading ? 'Enviando...' : 'Enviar avaliação'}</span>
              </button>
            </form>

            <p className="text-xs text-gray-500 mt-4">
              🔒 Seu CPF é usado apenas para validação e é criptografado.
            </p>
          </motion.div>

          {/* Reviews List */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4 max-h-[600px] overflow-y-auto"
          >
            {reviews.length === 0 ? (
              <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200 text-center">
                <p className="text-gray-500">Seja o primeiro a deixar uma avaliação!</p>
              </div>
            ) : (
              reviews.map((review) => (
                <div
                  key={review._id}
                  className="bg-gray-50 rounded-xl p-6 border border-gray-200"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h4 className="font-semibold text-gray-900">{review.name}</h4>
                      <p className="text-xs text-gray-500">
                        {new Date(review.createdAt).toLocaleDateString('pt-BR')}
                      </p>
                    </div>
                    <div className="flex space-x-1">
                      {renderStars(review.rating)}
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm">{review.message}</p>
                </div>
              ))
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Reviews
