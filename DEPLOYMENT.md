# OFX Website - Deployment Guide

## 📦 Project Structure

```
ofx-website/
├── frontend/          # React + Vite application
│   ├── src/
│   │   ├── components/  # Navbar, Footer, PageLoader, FloatingWhatsApp, SupportModal, Logo
│   │   ├── sections/    # Hero, Promo, Services, HowItWorks, AnyDesk, Guarantee, WhyOFX, Reviews, FAQ, Contact
│   │   ├── services/    # API client (axios)
│   │   ├── App.jsx      # Main app component
│   │   ├── main.jsx     # Entry point
│   │   └── index.css    # Tailwind + custom styles
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
└── backend/           # FastAPI application
    ├── routers/        # API endpoints (status, reviews, promo)
    ├── models/         # Pydantic models
    ├── utils/          # CPF validator, email sender, database connection
    ├── main.py         # FastAPI app
    ├── requirements.txt
    └── .env            # Environment variables
```

## 🚀 Quick Start

### Backend Setup

1. **Install Python dependencies:**
```bash
cd backend
pip install -r requirements.txt
```

2. **Configure environment variables** in `backend/.env`:
```env
MONGO_URL=mongodb://localhost:27017
DB_NAME=ofx_database
CORS_ORIGINS=http://localhost:3000,http://localhost:5173
RESEND_API_KEY=re_RrpwzxWY_EjK9HHQMvv5Vqm26SNBw6zpx
SENDER_EMAIL=onboarding@resend.dev
REVIEW_RECIPIENT_EMAIL=suporte.ofx@gmail.com
CPF_SALT=ofx-prod-cpf-salt-2026
STATUS_TIMEZONE=America/Manaus
STATUS_OPEN_HOUR=8
STATUS_CLOSE_HOUR=22
STATUS_OPEN_DAYS=0,1,2,3,4,5
STATUS_ADMIN_TOKEN=ofx-admin-9207
```

3. **Start MongoDB:**
```bash
# Using Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest

# Or local installation
mongod
```

4. **Run the backend:**
```bash
cd backend
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Backend will be available at: `http://localhost:8000`

### Frontend Setup

1. **Install Node dependencies:**
```bash
cd frontend
npm install
```

2. **Start the development server:**
```bash
npm run dev
```

Frontend will be available at: `http://localhost:5173`

## 🔌 API Documentation

### Status Endpoints

**GET /api/status**
- Returns current online status based on timezone and business hours
- Response:
```json
{
  "online": true,
  "timezone": "America/Manaus",
  "current_time": "2026-06-26 09:15:00 AMT"
}
```

**POST /api/status/override**
- Manually override online status (requires admin token)
- Body:
```json
{
  "forced": "online|offline|auto",
  "token": "ofx-admin-9207"
}
```

### Promo Endpoints

**POST /api/promo/check**
- Check CPF eligibility for first-time purchase discount
- Body:
```json
{
  "cpf": "12345678901"
}
```
- Response:
```json
{
  "eligible": true,
  "price": 35.0,
  "message": "Você é elegível para o desconto..."
}
```

**POST /api/promo/claim**
- Generate unique coupon code for eligible CPF
- Body:
```json
{
  "cpf": "12345678901"
}
```
- Response:
```json
{
  "success": true,
  "coupon": "OFX35-A1B2C3",
  "message": "Cupom gerado com sucesso!"
}
```

### Reviews Endpoints

**POST /api/reviews**
- Create a new review (sends email notification)
- Body:
```json
{
  "name": "João Silva",
  "rating": 5,
  "message": "Excelente serviço!",
  "cpf": "12345678901"
}
```

**GET /api/reviews**
- Get recent reviews (default limit: 50)
- Query param: `?limit=50`

## 🔒 Security Features

### LGPD Compliance
- CPFs are validated using the official Brazilian algorithm
- Only SHA-256 hash with salt is stored in MongoDB
- Original CPF is never saved in plain text
- Email notifications include only the hash

### Admin Token
- Status override requires: `STATUS_ADMIN_TOKEN`
- Default: `ofx-admin-9207` (change in production)

### CORS
- Configured in `.env` via `CORS_ORIGINS`
- Separate frontend and backend origins

## 📱 WhatsApp Integration

All WhatsApp buttons use the public `wa.me` link:
- Number: `+55 92 98514-9207`
- Messages are pre-filled with relevant context
- No API integration with WhatsApp/Meta

## 🎨 Design System

### Colors
- Primary Red: `#DC2626`
- Dark Red: `#7F1D1D`
- Light Red: `#EF4444`
- WhatsApp Green: `#25D366`
- Background: `#FFFFFF`
- Text: `#111827`

### Typography
- **Outfit** (700-900): Titles and headings
- **IBM Plex Sans** (400-600): Body text
- **JetBrains Mono** (400-500): Code and technical text

### Components
- All cards have hover effects
- Smooth animations with Framer Motion
- Responsive design (mobile, tablet, desktop)
- Toast notifications with Sonner

## 🧪 Testing

### Backend Tests
```bash
cd backend
pytest
```

### Frontend Validation
- All WhatsApp links tested manually
- CPF validation tested with valid/invalid CPFs
- Responsive design tested on multiple screen sizes
- Form submissions tested end-to-end

## 🌐 Production Deployment

### Backend (Kubernetes)
The backend is designed for Kubernetes deployment on Emergent:
- Domain: `remote-setup-hub.preview.emergentagent.com`
- Health check: `/api/health`
- Port: 8000

### Frontend (Static Build)
```bash
cd frontend
npm run build
```
Deploy the `dist/` folder to any static hosting service.

## 📧 Email Configuration

Emails are sent via Resend:
- API Key configured in `RESEND_API_KEY`
- Sender: `onboarding@resend.dev`
- Recipient: `suporte.ofx@gmail.com`
- Styled HTML emails with dark/red theme

## 🛠️ Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running on port 27017
- Check `MONGO_URL` in `.env`
- Verify network connectivity

### CORS Errors
- Check `CORS_ORIGINS` in backend `.env`
- Ensure frontend URL is included
- Restart backend after changing `.env`

### Email Not Sending
- Verify `RESEND_API_KEY` is valid
- Check Resend dashboard for API usage
- Ensure recipient email is correct

### CPF Validation Failing
- Ensure CPF has 11 digits
- Check CPF format (numbers only)
- Verify algorithm implementation in `utils/cpf_validator.py`

## 📞 Support

For issues or questions:
- WhatsApp: +55 92 98514-9207
- Email: suporte.ofx@gmail.com
