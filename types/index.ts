// User Types
export interface User {
  id: string
  email: string
  username: string
  is_active: boolean
  is_admin: boolean
  created_at: string
  updated_at: string
}

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  email: string
  username: string
  password: string
}

export interface AuthResponse {
  access_token: string
  token_type: string
  user: User
}

// Market Data Types
export interface OHLCV {
  timestamp: string
  open: number
  high: number
  low: number
  close: number
  volume: number
}

export interface MarketData {
  symbol: string
  price: number
  change_24h: number
  volume_24h: number
  high_24h: number
  low_24h: number
  market_cap?: number
}

// Signal Types
export interface Signal {
  id: string
  symbol: string
  signal_type: 'BUY' | 'SELL'
  confidence: number
  price: number
  timestamp: string
  indicators: Record<string, number>
  reason: string
  next_prediction?: string
  strategy_name?: string
}

// Strategy Types
export interface Strategy {
  id: string
  name: string
  description: string
  parameters: Record<string, any>
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface BacktestResult {
  strategy_id: string
  symbol: string
  start_date: string
  end_date: string
  initial_capital: number
  final_capital: number
  total_return: number
  total_return_pct: number
  sharpe_ratio: number
  max_drawdown: number
  win_rate: number
  total_trades: number
  winning_trades: number
  losing_trades: number
  trades: Trade[]
}

// Trade Types
export interface Trade {
  id: string
  user_id: string
  symbol: string
  side: 'BUY' | 'SELL'
  quantity: number
  entry_price: number
  exit_price?: number
  status: 'OPEN' | 'CLOSED' | 'CANCELLED'
  pnl?: number
  pnl_pct?: number
  entry_time: string
  exit_time?: string
  strategy_id?: string
  signal_id?: string
}

// Portfolio Types
export interface Portfolio {
  total_value: number
  cash_balance: number
  total_pnl: number
  total_pnl_pct: number
  positions: Position[]
}

export interface Position {
  symbol: string
  quantity: number
  avg_entry_price: number
  current_price: number
  market_value: number
  pnl: number
  pnl_pct: number
}

// News & Sentiment Types
export interface NewsArticle {
  id: string
  title: string
  summary: string
  source: string
  url: string
  published_at: string
  sentiment_score: number
  sentiment_label: 'BULLISH' | 'BEARISH' | 'NEUTRAL'
  related_symbols: string[]
}

// Analytics Types
export interface PerformanceMetrics {
  total_return: number
  total_return_pct: number
  sharpe_ratio: number
  sortino_ratio: number
  max_drawdown: number
  win_rate: number
  profit_factor: number
  total_trades: number
  avg_win: number
  avg_loss: number
}

// Admin Types
export interface APIKey {
  id: string
  name: string
  key: string
  is_active: boolean
  created_at: string
  last_used?: string
}

// Risk Management Types
export interface RiskSettings {
  max_position_size: number
  stop_loss_pct: number
  take_profit_pct: number
  max_daily_loss: number
  max_open_positions: number
}

// Chart Types
export interface CandlestickData {
  time: string
  open: number
  high: number
  low: number
  close: number
  volume: number
}

// Pagination Types
export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  size: number
  pages: number
}
