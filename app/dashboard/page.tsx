'use client'

import { useEffect, useState } from 'react'
import { TrendingUp, TrendingDown, DollarSign, Activity } from 'lucide-react'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { DashboardSidebar } from '@/components/layout/DashboardSidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { portfolioApi, tradesApi } from '@/lib/api'
import { formatCurrency, formatPercent, getChangeColor } from '@/lib/utils'
import type { Portfolio, Trade } from '@/types'

export default function DashboardPage() {
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null)
  const [recentTrades, setRecentTrades] = useState<Trade[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    try {
      const [portfolioData, tradesData] = await Promise.all([
        portfolioApi.getPortfolio(),
        tradesApi.getTrades({ limit: 5 }),
      ])
      setPortfolio(portfolioData)
      setRecentTrades(tradesData.items || [])
    } catch (error) {
      console.error('Failed to load dashboard data:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <ProtectedRoute>
      <DashboardSidebar>
        <div className="p-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-foreground/60">Welcome back! Here's your trading overview</p>
          </div>

          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
            </div>
          ) : (
            <>
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-foreground/60">
                      Total Value
                    </CardTitle>
                    <DollarSign className="h-4 w-4 text-foreground/60" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {formatCurrency(portfolio?.total_value || 0)}
                    </div>
                    <p className="text-xs text-foreground/60 mt-1">
                      Cash: {formatCurrency(portfolio?.cash_balance || 0)}
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-foreground/60">
                      Total P&L
                    </CardTitle>
                    {(portfolio?.total_pnl || 0) >= 0 ? (
                      <TrendingUp className="h-4 w-4 text-success" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-destructive" />
                    )}
                  </CardHeader>
                  <CardContent>
                    <div className={`text-2xl font-bold ${getChangeColor(portfolio?.total_pnl || 0)}`}>
                      {formatCurrency(portfolio?.total_pnl || 0)}
                    </div>
                    <p className={`text-xs mt-1 ${getChangeColor(portfolio?.total_pnl_pct || 0)}`}>
                      {formatPercent(portfolio?.total_pnl_pct || 0)}
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-foreground/60">
                      Open Positions
                    </CardTitle>
                    <Activity className="h-4 w-4 text-foreground/60" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {portfolio?.positions?.length || 0}
                    </div>
                    <p className="text-xs text-foreground/60 mt-1">
                      Active trades
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-foreground/60">
                      Recent Trades
                    </CardTitle>
                    <Activity className="h-4 w-4 text-foreground/60" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{recentTrades.length}</div>
                    <p className="text-xs text-foreground/60 mt-1">
                      Last 5 trades
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Positions Table */}
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle>Open Positions</CardTitle>
                </CardHeader>
                <CardContent>
                  {portfolio?.positions && portfolio.positions.length > 0 ? (
                    <div className="space-y-4">
                      {portfolio.positions.map((position, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-4 bg-secondary rounded-lg"
                        >
                          <div>
                            <p className="font-semibold">{position.symbol}</p>
                            <p className="text-sm text-foreground/60">
                              {position.quantity} @ {formatCurrency(position.avg_entry_price)}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className={`font-semibold ${getChangeColor(position.pnl)}`}>
                              {formatCurrency(position.pnl)}
                            </p>
                            <p className={`text-sm ${getChangeColor(position.pnl_pct)}`}>
                              {formatPercent(position.pnl_pct)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-center text-foreground/60 py-8">No open positions</p>
                  )}
                </CardContent>
              </Card>

              {/* Recent Trades */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Trades</CardTitle>
                </CardHeader>
                <CardContent>
                  {recentTrades.length > 0 ? (
                    <div className="space-y-3">
                      {recentTrades.map((trade) => (
                        <div
                          key={trade.id}
                          className="flex items-center justify-between p-3 bg-secondary rounded-lg"
                        >
                          <div>
                            <p className="font-medium">{trade.symbol}</p>
                            <p className="text-sm text-foreground/60">
                              {trade.side} {trade.quantity} @ {formatCurrency(trade.entry_price)}
                            </p>
                          </div>
                          <div className="text-right">
                            <span
                              className={`px-2 py-1 text-xs rounded-full ${
                                trade.status === 'OPEN'
                                  ? 'bg-primary/10 text-primary'
                                  : trade.status === 'CLOSED'
                                  ? 'bg-success/10 text-success'
                                  : 'bg-destructive/10 text-destructive'
                              }`}
                            >
                              {trade.status}
                            </span>
                            {trade.pnl !== undefined && (
                              <p className={`text-sm mt-1 ${getChangeColor(trade.pnl)}`}>
                                {formatCurrency(trade.pnl)}
                              </p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-center text-foreground/60 py-8">No recent trades</p>
                  )}
                </CardContent>
              </Card>
            </>
          )}
        </div>
      </DashboardSidebar>
    </ProtectedRoute>
  )
}
