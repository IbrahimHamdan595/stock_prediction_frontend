# StockPredict Frontend

A modern, production-ready Next.js 15 + TypeScript + Tailwind CSS frontend for an AI-powered algorithmic trading platform, styled like Binance.

## 🚀 Features

### Public Pages
- **Landing Page**: Modern hero section with features, stats, and CTAs
- **Markets Overview**: Real-time market data with search and filtering
- **News & Sentiment**: AI-powered sentiment analysis using FinBERT
- **Strategy Performance**: View and compare trading strategies
- **About & FAQ**: Company information and frequently asked questions

### Authentication
- **Login/Signup**: Full authentication flow
- **Password Reset**: Forgot password functionality
- **2FA**: Mock two-factor authentication UI

### User Dashboard
- **Portfolio**: Real-time portfolio value, P&L, and positions
- **Trades**: Complete trade history with filtering (open/closed)
- **Signals**: AI-generated BUY/SELL signals with confidence scores
- **Charting**: Integrated TradingView widgets
- **News**: Market news with sentiment analysis
- **Risk Management**: Configure stop-loss, take-profit, position sizing

### Admin Panel
- **User Management**: View and manage all users
- **API Keys**: Create and manage API keys
- **Data Refresh**: Trigger historical data updates

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **API Client**: Axios with interceptors
- **Charts**: Recharts + TradingView
- **Animations**: Framer Motion
- **Icons**: Lucide React

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env.local
```

Edit `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
NEXT_PUBLIC_WS_URL=ws://localhost:8000/ws
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## 🎨 Theme

Binance-inspired dark theme with yellow accents:
- Background: `#0b0e11`
- Primary: `#fcd535` (Yellow)
- Success: `#0ecb81` (Green)
- Destructive: `#f6465d` (Red)

## 🔌 API Integration

All API calls are centralized in `lib/api.ts`:

```typescript
import { marketApi, tradesApi, signalsApi } from '@/lib/api'

const markets = await marketApi.getMarkets()
const trades = await tradesApi.getTrades({ status: 'OPEN' })
const signals = await signalsApi.getSignals({ limit: 20 })
```

## 🔐 Authentication

```typescript
import { useAuth } from '@/contexts/AuthContext'

const { user, isAuthenticated, login, logout } = useAuth()
```

## 🧪 Building for Production

```bash
npm run build
npm start
```

## 📝 Scripts

- `npm run dev` - Development server
- `npm run build` - Production build
- `npm start` - Production server
- `npm run lint` - Run ESLint

---

Built with ❤️ using Next.js 15, TypeScript, and Tailwind CSS
