'use client'

import { useEffect, useRef } from 'react'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { DashboardSidebar } from '@/components/layout/DashboardSidebar'
import { Card, CardContent } from '@/components/ui/Card'

export default function ChartPage() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // TradingView widget script
    const script = document.createElement('script')
    script.src = 'https://s3.tradingview.com/tv.js'
    script.async = true
    script.onload = () => {
      if (containerRef.current && (window as any).TradingView) {
        new (window as any).TradingView.widget({
          width: '100%',
          height: 600,
          symbol: 'BINANCE:BTCUSDT',
          interval: 'D',
          timezone: 'Etc/UTC',
          theme: 'dark',
          style: '1',
          locale: 'en',
          toolbar_bg: '#0b0e11',
          enable_publishing: false,
          allow_symbol_change: true,
          container_id: 'tradingview_widget',
        })
      }
    }
    document.head.appendChild(script)

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script)
      }
    }
  }, [])

  return (
    <ProtectedRoute>
      <DashboardSidebar>
        <div className="p-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold">Advanced Charting</h1>
            <p className="text-foreground/60">Powered by TradingView</p>
          </div>

          <Card>
            <CardContent className="p-0">
              <div id="tradingview_widget" ref={containerRef}></div>
            </CardContent>
          </Card>

          <div className="mt-6">
            <p className="text-sm text-foreground/40 text-center">
              Interactive charts provided by TradingView. Use the toolbar to change symbols, intervals, and indicators.
            </p>
          </div>
        </div>
      </DashboardSidebar>
    </ProtectedRoute>
  )
}
