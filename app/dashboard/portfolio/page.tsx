'use client'

import { useEffect, useState } from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { DashboardSidebar } from '@/components/layout/DashboardSidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { portfolioApi } from '@/lib/api'
import { formatCurrency, formatPercent, getChangeColor } from '@/lib/utils'
import type { Portfolio } from '@/types'

export default function PortfolioPage() {
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadPortfolio()
  }, [])

  const loadPortfolio = async () => {
    try {
      const data = await portfolioApi.getPortfolio()
      setPortfolio(data)
    } catch (error) {
      console.error('Failed to load portfolio:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <ProtectedRoute>
      <DashboardSidebar>
        <div className="p-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold">Portfolio</h1>
            <p className="text-foreground/60">Your positions and performance</p>
          </div>

          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
            </div>
          ) : portfolio ? (
            <>
              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm font-medium text-foreground/60">
                      Total Portfolio Value
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">{formatCurrency(portfolio.total_value)}</div>
                    <p className="text-sm text-foreground/60 mt-1">
                      Cash: {formatCurrency(portfolio.cash_balance)}
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm font-medium text-foreground/60">
                      Total P&L
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className={`text-3xl font-bold ${getChangeColor(portfolio.total_pnl)}`}>
                      {formatCurrency(portfolio.total_pnl)}
                    </div>
                    <p className={`text-sm mt-1 ${getChangeColor(portfolio.total_pnl_pct)}`}>
                      {formatPercent(portfolio.total_pnl_pct)}
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm font-medium text-foreground/60">
                      Open Positions
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">{portfolio.positions.length}</div>
                    <p className="text-sm text-foreground/60 mt-1">Active trades</p>
                  </CardContent>
                </Card>
              </div>

              {/* Positions */}
              <Card>
                <CardHeader>
                  <CardTitle>Positions</CardTitle>
                </CardHeader>
                <CardContent>
                  {portfolio.positions.length > 0 ? (
                    <div className="space-y-4">
                      {portfolio.positions.map((position, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-6 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors"
                        >
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-xl font-bold">{position.symbol}</h3>
                              {position.pnl >= 0 ? (
                                <TrendingUp className="h-5 w-5 text-success" />
                              ) : (
                                <TrendingDown className="h-5 w-5 text-destructive" />
                              )}
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                              <div>
                                <p className="text-foreground/60">Quantity</p>
                                <p className="font-semibold">{position.quantity}</p>
                              </div>
                              <div>
                                <p className="text-foreground/60">Avg Entry</p>
                                <p className="font-semibold">{formatCurrency(position.avg_entry_price)}</p>
                              </div>
                              <div>
                                <p className="text-foreground/60">Current Price</p>
                                <p className="font-semibold">{formatCurrency(position.current_price)}</p>
                              </div>
                              <div>
                                <p className="text-foreground/60">Market Value</p>
                                <p className="font-semibold">{formatCurrency(position.market_value)}</p>
                              </div>
                            </div>
                          </div>
                          <div className="text-right ml-6">
                            <p className={`text-2xl font-bold ${getChangeColor(position.pnl)}`}>
                              {formatCurrency(position.pnl)}
                            </p>
                            <p className={`text-lg ${getChangeColor(position.pnl_pct)}`}>
                              {formatPercent(position.pnl_pct)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <p className="text-foreground/60 text-lg">No open positions</p>
                      <p className="text-foreground/40 text-sm mt-2">
                        Start trading to see your positions here
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </>
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <p className="text-foreground/60">Failed to load portfolio data</p>
              </CardContent>
            </Card>
          )}
        </div>
      </DashboardSidebar>
    </ProtectedRoute>
  )
}
