'use client'

import { useEffect, useState } from 'react'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { DashboardSidebar } from '@/components/layout/DashboardSidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/Table'
import { Button } from '@/components/ui/Button'
import { tradesApi } from '@/lib/api'
import { formatCurrency, formatPercent, getChangeColor } from '@/lib/utils'
import type { Trade } from '@/types'

export default function TradesPage() {
  const [trades, setTrades] = useState<Trade[]>([])
  const [filter, setFilter] = useState<'ALL' | 'OPEN' | 'CLOSED'>('ALL')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadTrades()
  }, [filter])

  const loadTrades = async () => {
    try {
      let data
      if (filter === 'OPEN') {
        data = await tradesApi.getOpenTrades()
        setTrades(data)
      } else if (filter === 'CLOSED') {
        data = await tradesApi.getClosedTrades()
        setTrades(data)
      } else {
        const response = await tradesApi.getTrades({ limit: 100 })
        setTrades(response.items || [])
      }
    } catch (error) {
      console.error('Failed to load trades:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <ProtectedRoute>
      <DashboardSidebar>
        <div className="p-6">
          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold">Trade History</h1>
              <p className="text-foreground/60">View and manage your trades</p>
            </div>

            <div className="flex gap-2">
              <Button
                variant={filter === 'ALL' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('ALL')}
              >
                All Trades
              </Button>
              <Button
                variant={filter === 'OPEN' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('OPEN')}
              >
                Open
              </Button>
              <Button
                variant={filter === 'CLOSED' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('CLOSED')}
              >
                Closed
              </Button>
            </div>
          </div>

          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
            </div>
          ) : (
            <Card>
              <CardContent className="p-0">
                {trades.length > 0 ? (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Symbol</TableHead>
                        <TableHead>Side</TableHead>
                        <TableHead>Quantity</TableHead>
                        <TableHead>Entry Price</TableHead>
                        <TableHead>Exit Price</TableHead>
                        <TableHead>P&L</TableHead>
                        <TableHead>P&L %</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Entry Time</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {trades.map((trade) => (
                        <TableRow key={trade.id}>
                          <TableCell className="font-semibold">{trade.symbol}</TableCell>
                          <TableCell>
                            <span
                              className={`px-2 py-1 rounded text-xs font-medium ${
                                trade.side === 'BUY'
                                  ? 'bg-success/10 text-success'
                                  : 'bg-destructive/10 text-destructive'
                              }`}
                            >
                              {trade.side}
                            </span>
                          </TableCell>
                          <TableCell>{trade.quantity}</TableCell>
                          <TableCell>{formatCurrency(trade.entry_price)}</TableCell>
                          <TableCell>
                            {trade.exit_price ? formatCurrency(trade.exit_price) : '-'}
                          </TableCell>
                          <TableCell className={trade.pnl ? getChangeColor(trade.pnl) : ''}>
                            {trade.pnl ? formatCurrency(trade.pnl) : '-'}
                          </TableCell>
                          <TableCell className={trade.pnl_pct ? getChangeColor(trade.pnl_pct) : ''}>
                            {trade.pnl_pct ? formatPercent(trade.pnl_pct) : '-'}
                          </TableCell>
                          <TableCell>
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-medium ${
                                trade.status === 'OPEN'
                                  ? 'bg-primary/10 text-primary'
                                  : trade.status === 'CLOSED'
                                  ? 'bg-success/10 text-success'
                                  : 'bg-destructive/10 text-destructive'
                              }`}
                            >
                              {trade.status}
                            </span>
                          </TableCell>
                          <TableCell className="text-sm">
                            {new Date(trade.entry_time).toLocaleString()}
                          </TableCell>
                          <TableCell>
                            {trade.status === 'OPEN' && (
                              <Button size="sm" variant="outline">
                                Close
                              </Button>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                ) : (
                  <div className="p-12 text-center">
                    <h3 className="text-xl font-semibold mb-2">No trades found</h3>
                    <p className="text-foreground/60">
                      {filter !== 'ALL'
                        ? `No ${filter.toLowerCase()} trades available`
                        : 'Start trading to see your trade history'}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </DashboardSidebar>
    </ProtectedRoute>
  )
}
