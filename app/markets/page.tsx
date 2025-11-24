'use client'

import { useEffect, useState } from 'react'
import { TrendingUp, TrendingDown, Search } from 'lucide-react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Card, CardContent } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/Table'
import { marketApi } from '@/lib/api'
import { formatCurrency, formatPercent, formatCompactNumber, getChangeColor } from '@/lib/utils'
import type { MarketData } from '@/types'

export default function MarketsPage() {
  const [markets, setMarkets] = useState<MarketData[]>([])
  const [search, setSearch] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadMarkets()
  }, [])

  const loadMarkets = async () => {
    try {
      const data = await marketApi.getMarkets({ limit: 100 })
      setMarkets(data)
    } catch (error) {
      console.error('Failed to load markets:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const filteredMarkets = markets.filter((market) =>
    market.symbol.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-12">
        <div className="mb-6">
          <h1 className="text-4xl font-bold mb-2">Markets Overview</h1>
          <p className="text-foreground/60">Real-time market data and prices</p>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-foreground/40" />
            <Input
              placeholder="Search markets..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Markets Table */}
        <Card>
          <CardContent className="p-0">
            {isLoading ? (
              <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Symbol</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>24h Change</TableHead>
                    <TableHead>24h High</TableHead>
                    <TableHead>24h Low</TableHead>
                    <TableHead>24h Volume</TableHead>
                    <TableHead>Market Cap</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredMarkets.map((market) => (
                    <TableRow key={market.symbol} className="cursor-pointer">
                      <TableCell className="font-semibold">{market.symbol}</TableCell>
                      <TableCell>{formatCurrency(market.price)}</TableCell>
                      <TableCell className={getChangeColor(market.change_24h)}>
                        <div className="flex items-center gap-1">
                          {market.change_24h > 0 ? (
                            <TrendingUp className="h-4 w-4" />
                          ) : (
                            <TrendingDown className="h-4 w-4" />
                          )}
                          {formatPercent(market.change_24h)}
                        </div>
                      </TableCell>
                      <TableCell>{formatCurrency(market.high_24h)}</TableCell>
                      <TableCell>{formatCurrency(market.low_24h)}</TableCell>
                      <TableCell>{formatCompactNumber(market.volume_24h)}</TableCell>
                      <TableCell>
                        {market.market_cap ? formatCompactNumber(market.market_cap) : 'N/A'}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  )
}
