# OFX - Soluções de Office e Tecnologia

Site institucional profissional para venda de instalação remota do Microsoft Office 2019.

## 📋 Descrição

Site completo em React + FastAPI para venda de instalação remota do Microsoft Office 2019, com:
- Promoção de primeira compra (R$ 35 vs R$ 50)
- Validação de CPF com algoritmo brasileiro oficial
- Garantia de 5 meses
- Sistema de avaliações
- Status de atendimento ao vivo
- Integração com WhatsApp e e-mail

## 🏗️ Estrutura do Projeto

```
ofx-website/
├── frontend/          # React + Vite + Tailwind CSS
│   ├── src/
│   │   ├── components/  # Componentes reutilizáveis
│   │   ├── sections/    # Seções da landing page
│   │   ├── utils/       # Utilitários
│   │   └── services/    # Serviços API
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
└── backend/           # FastAPI + MongoDB
    ├── routers/        # Endpoints da API
    ├── models/         # Modelos Pydantic
    ├── utils/          # Utilitários (CPF, email, database)
    ├── main.py
    └── requirements.txt
```

## 🚀 Tecnologias

### Frontend
- React 18
- Vite
- Tailwind CSS
- Framer Motion (animações)
- React Router
- Axios
- Sonner (toasts)
- Lucide React (ícones)

### Backend
- FastAPI
- Motor (MongoDB async driver)
- Pydantic v2
- Resend (e-mail)
- Pytz (fuso horário)

## 📦 Instalação

### Pré-requisitos
- Node.js 18+
- Python 3.10+
- MongoDB (local ou remoto)

### Backend

```bash
cd backend
pip install -r requirements.txt
```

Configure as variáveis de ambiente em `backend/.env`:

```env
MONGO_URL=mongodb://localhost:27017
DB_NAME=ofx_database
CORS_ORIGINS=http://localhost:3000,http://localhost:5173
RESEND_API_KEY=your_resend_api_key
SENDER_EMAIL=onboarding@resend.dev
REVIEW_RECIPIENT_EMAIL=suporte.ofx@gmail.com
CPF_SALT=ofx-prod-cpf-salt-2026
STATUS_TIMEZONE=America/Manaus
STATUS_OPEN_HOUR=8
STATUS_CLOSE_HOUR=22
STATUS_OPEN_DAYS=0,1,2,3,4,5
STATUS_ADMIN_TOKEN=ofx-admin-9207
```

Executar o backend:

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## 🔌 API Endpoints

### Status
- `GET /api/status` - Status do atendimento (online/offline)
- `POST /api/status/override` - Override manual do status (requer token admin)

### Promoção
- `POST /api/promo/check` - Verificar elegibilidade do CPF
- `POST /api/promo/claim` - Gerar cupom de desconto

### Avaliações
- `POST /api/reviews` - Criar nova avaliação
- `GET /api/reviews` - Listar avaliações recentes

## 🔒 LGPD

O sistema segue as melhores práticas de LGPD:
- CPFs são validados usando algoritmo oficial brasileiro
- Apenas hash SHA-256 com salt é armazenado
- O CPF original nunca é salvo em texto puro
- E-mails são enviados apenas para notificação

## 📱 WhatsApp

Todos os botões de WhatsApp usam o link público `wa.me` com mensagens pré-preenchidas:
- Número: +55 92 98514-9207
- Sem integração com API do WhatsApp/Meta

## 🎨 Design

- **Cores**: Branco (#FFFFFF), Vermelho (#DC2626), Vermelho escuro (#7F1D1D), WhatsApp (#25D366)
- **Tipografia**: Outfit (títulos), IBM Plex Sans (corpo), JetBrains Mono (códigos)
- **Estilo**: Limpo, profissional, inspirado em Stripe/Microsoft

## 📄 Seções do Site

1. **Hero** - Badge pulsante, título com gradiente, CTAs, card de preço
2. **Promo** - Validador de CPF, geração de cupom, comparativo
3. **Serviços** - Card único do serviço, checklist, preço
4. **Como Funciona** - Timeline animada com 5 passos
5. **AnyDesk** - Download, envio de código com prévia
6. **Garantia** - 5 meses, 3 cards de benefícios
7. **Por que OFX** - Grid de 6 benefícios
8. **Avaliações** - Formulário + lista, envio por e-mail
9. **FAQ** - 9 perguntas em accordion
10. **Contato** - Informações + formulário para WhatsApp

## 🧪 Testes

### Backend
```bash
cd backend
pytest
```

### Frontend
Validação manual de:
- Todos os links de WhatsApp
- Formulários de CPF
- Responsividade
- Animações

## 📄 Licença

Todos os direitos reservados © 2026 OFX
