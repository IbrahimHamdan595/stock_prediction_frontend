'use client'

import { useEffect, useState } from 'react'
import { Zap, TrendingUp, TrendingDown, Filter } from 'lucide-react'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { DashboardSidebar } from '@/components/layout/DashboardSidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { signalsApi } from '@/lib/api'
import { formatCurrency } from '@/lib/utils'
import type { Signal } from '@/types'

export default function SignalsPage() {
  const [signals, setSignals] = useState<Signal[]>([])
  const [filter, setFilter] = useState<'ALL' | 'BUY' | 'SELL'>('ALL')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadSignals()
  }, [filter])

  const loadSignals = async () => {
    try {
      const params = filter !== 'ALL' ? { signal_type: filter, limit: 50 } : { limit: 50 }
      const data = await signalsApi.getSignals(params)
      setSignals(data.items || [])
    } catch (error) {
      console.error('Failed to load signals:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.8) return 'text-success'
    if (confidence >= 0.6) return 'text-primary'
    return 'text-foreground/60'
  }

  const getConfidenceLabel = (confidence: number) => {
    if (confidence >= 0.8) return 'High'
    if (confidence >= 0.6) return 'Medium'
    return 'Low'
  }

  return (
    <ProtectedRoute>
      <DashboardSidebar>
        <div className="p-6">
          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold">Trading Signals</h1>
              <p className="text-foreground/60">AI-powered BUY/SELL signals</p>
            </div>

            <div className="flex gap-2">
              <Button
                variant={filter === 'ALL' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('ALL')}
              >
                All
              </Button>
              <Button
                variant={filter === 'BUY' ? 'success' : 'outline'}
                size="sm"
                onClick={() => setFilter('BUY')}
              >
                <TrendingUp className="h-4 w-4 mr-1" />
                Buy
              </Button>
              <Button
                variant={filter === 'SELL' ? 'destructive' : 'outline'}
                size="sm"
                onClick={() => setFilter('SELL')}
              >
                <TrendingDown className="h-4 w-4 mr-1" />
                Sell
              </Button>
            </div>
          </div>

          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
            </div>
          ) : (
            <div className="grid gap-6">
              {signals.length > 0 ? (
                signals.map((signal) => (
                  <Card key={signal.id} className="hover:border-primary transition-colors">
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-2xl font-bold">{signal.symbol}</h3>
                            <span
                              className={`px-3 py-1 rounded-full text-sm font-medium ${
                                signal.signal_type === 'BUY'
                                  ? 'bg-success/10 text-success'
                                  : 'bg-destructive/10 text-destructive'
                              }`}
                            >
                              {signal.signal_type === 'BUY' ? (
                                <TrendingUp className="inline h-4 w-4 mr-1" />
                              ) : (
                                <TrendingDown className="inline h-4 w-4 mr-1" />
                              )}
                              {signal.signal_type}
                            </span>
                          </div>
                          <p className="text-sm text-foreground/60">
                            {new Date(signal.timestamp).toLocaleString()}
                          </p>
                        </div>

                        <div className="text-right">
                          <p className="text-sm text-foreground/60 mb-1">Confidence</p>
                          <p className={`text-3xl font-bold ${getConfidenceColor(signal.confidence)}`}>
                            {(signal.confidence * 100).toFixed(0)}%
                          </p>
                          <p className={`text-xs ${getConfidenceColor(signal.confidence)}`}>
                            {getConfidenceLabel(signal.confidence)}
                          </p>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6 mb-4">
                        <div>
                          <p className="text-sm text-foreground/60 mb-1">Entry Price</p>
                          <p className="text-xl font-semibold">{formatCurrency(signal.price)}</p>
                        </div>

                        {signal.strategy_name && (
                          <div>
                            <p className="text-sm text-foreground/60 mb-1">Strategy</p>
                            <p className="text-xl font-semibold">{signal.strategy_name}</p>
                          </div>
                        )}
                      </div>

                      <div className="mb-4">
                        <p className="text-sm text-foreground/60 mb-2">Reason</p>
                        <p className="text-sm bg-secondary p-3 rounded-lg">{signal.reason}</p>
                      </div>

                      {signal.next_prediction && (
                        <div className="mb-4">
                          <p className="text-sm text-foreground/60 mb-2">Next Prediction</p>
                          <p className="text-sm bg-secondary p-3 rounded-lg">{signal.next_prediction}</p>
                        </div>
                      )}

                      {signal.indicators && Object.keys(signal.indicators).length > 0 && (
                        <div>
                          <p className="text-sm text-foreground/60 mb-2">Indicators</p>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            {Object.entries(signal.indicators).map(([key, value]) => (
                              <div key={key} className="bg-secondary p-3 rounded-lg">
                                <p className="text-xs text-foreground/60 mb-1">{key}</p>
                                <p className="font-semibold">
                                  {typeof value === 'number' ? value.toFixed(2) : value}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="flex gap-3 mt-4">
                        <Button className="flex-1">Execute Trade</Button>
                        <Button variant="outline">View Details</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <Card>
                  <CardContent className="p-12 text-center">
                    <Zap className="h-16 w-16 text-foreground/20 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-2">No signals found</h3>
                    <p className="text-foreground/60">
                      {filter !== 'ALL'
                        ? `No ${filter} signals available at the moment`
                        : 'No signals available at the moment'}
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
        </div>
      </DashboardSidebar>
    </ProtectedRoute>
  )
}
