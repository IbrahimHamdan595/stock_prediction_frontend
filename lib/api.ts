import { apiClient } from './api-client'
import type {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
  User,
  MarketData,
  OHLCV,
  Signal,
  Strategy,
  BacktestResult,
  Trade,
  Portfolio,
  NewsArticle,
  PerformanceMetrics,
  APIKey,
  RiskSettings,
  PaginatedResponse,
} from '@/types'

// Auth API
export const authApi = {
  login: (data: LoginRequest) => apiClient.post<AuthResponse>('/auth/login', data),
  register: (data: RegisterRequest) => apiClient.post<AuthResponse>('/auth/register', data),
  logout: () => apiClient.post<void>('/auth/logout'),
  getCurrentUser: () => apiClient.get<User>('/auth/me'),
  forgotPassword: (email: string) => apiClient.post<void>('/auth/forgot-password', { email }),
  resetPassword: (token: string, password: string) =>
    apiClient.post<void>('/auth/reset-password', { token, password }),
}

// Market Data API
export const marketApi = {
  getMarkets: (params?: { limit?: number; search?: string }) =>
    apiClient.get<MarketData[]>('/market-data/markets', params),
  getMarketData: (symbol: string) => apiClient.get<MarketData>(`/market-data/${symbol}`),
  getOHLCV: (symbol: string, params: { interval: string; start?: string; end?: string }) =>
    apiClient.get<OHLCV[]>(`/market-data/${symbol}/ohlcv`, params),
  getTopGainers: () => apiClient.get<MarketData[]>('/market-data/top-gainers'),
  getTopLosers: () => apiClient.get<MarketData[]>('/market-data/top-losers'),
}

// Signals API
export const signalsApi = {
  getSignals: (params?: { symbol?: string; signal_type?: string; limit?: number }) =>
    apiClient.get<PaginatedResponse<Signal>>('/signals', params),
  getSignal: (id: string) => apiClient.get<Signal>(`/signals/${id}`),
  generateSignal: (symbol: string, strategy_id: string) =>
    apiClient.post<Signal>('/signals/generate', { symbol, strategy_id }),
}

// Strategies API
export const strategiesApi = {
  getStrategies: () => apiClient.get<Strategy[]>('/strategies'),
  getStrategy: (id: string) => apiClient.get<Strategy>(`/strategies/${id}`),
  createStrategy: (data: Partial<Strategy>) => apiClient.post<Strategy>('/strategies', data),
  updateStrategy: (id: string, data: Partial<Strategy>) =>
    apiClient.put<Strategy>(`/strategies/${id}`, data),
  deleteStrategy: (id: string) => apiClient.delete<void>(`/strategies/${id}`),
  backtest: (id: string, params: { symbol: string; start_date: string; end_date: string }) =>
    apiClient.post<BacktestResult>(`/strategies/${id}/backtest`, params),
}

// Trades API
export const tradesApi = {
  getTrades: (params?: { status?: string; symbol?: string; limit?: number }) =>
    apiClient.get<PaginatedResponse<Trade>>('/trades', params),
  getTrade: (id: string) => apiClient.get<Trade>(`/trades/${id}`),
  createTrade: (data: Partial<Trade>) => apiClient.post<Trade>('/trades', data),
  closeTrade: (id: string, exit_price: number) =>
    apiClient.post<Trade>(`/trades/${id}/close`, { exit_price }),
  getOpenTrades: () => apiClient.get<Trade[]>('/trades/open'),
  getClosedTrades: () => apiClient.get<Trade[]>('/trades/closed'),
}

// Portfolio API
export const portfolioApi = {
  getPortfolio: () => apiClient.get<Portfolio>('/portfolio'),
  getPerformance: (params?: { start_date?: string; end_date?: string }) =>
    apiClient.get<PerformanceMetrics>('/portfolio/performance', params),
}

// News API
export const newsApi = {
  getNews: (params?: { symbol?: string; sentiment?: string; limit?: number }) =>
    apiClient.get<PaginatedResponse<NewsArticle>>('/news', params),
  getNewsById: (id: string) => apiClient.get<NewsArticle>(`/news/${id}`),
  getSentimentAnalysis: (symbol: string) =>
    apiClient.get<{ bullish: NewsArticle[]; bearish: NewsArticle[]; overall: number }>(
      `/news/sentiment/${symbol}`
    ),
}

// Analytics API
export const analyticsApi = {
  getPerformance: (params?: { start_date?: string; end_date?: string }) =>
    apiClient.get<PerformanceMetrics>('/analytics/performance', params),
  getEquityCurve: (params?: { start_date?: string; end_date?: string }) =>
    apiClient.get<{ date: string; equity: number }[]>('/analytics/equity-curve', params),
  getTradeHistory: () => apiClient.get<Trade[]>('/analytics/trade-history'),
}

// User Settings API
export const userApi = {
  updateProfile: (data: Partial<User>) => apiClient.put<User>('/users/me', data),
  getRiskSettings: () => apiClient.get<RiskSettings>('/users/me/risk-settings'),
  updateRiskSettings: (data: RiskSettings) =>
    apiClient.put<RiskSettings>('/users/me/risk-settings', data),
}

// Admin API
export const adminApi = {
  getUsers: (params?: { limit?: number; skip?: number }) =>
    apiClient.get<PaginatedResponse<User>>('/admin/users', params),
  getUserById: (id: string) => apiClient.get<User>(`/admin/users/${id}`),
  updateUser: (id: string, data: Partial<User>) =>
    apiClient.put<User>(`/admin/users/${id}`, data),
  deleteUser: (id: string) => apiClient.delete<void>(`/admin/users/${id}`),

  getAPIKeys: () => apiClient.get<APIKey[]>('/admin/api-keys'),
  createAPIKey: (name: string) => apiClient.post<APIKey>('/admin/api-keys', { name }),
  deleteAPIKey: (id: string) => apiClient.delete<void>(`/admin/api-keys/${id}`),

  refreshHistoricalData: (symbol: string, params: { start_date: string; end_date: string }) =>
    apiClient.post<void>('/admin/refresh-data', { symbol, ...params }),
}
