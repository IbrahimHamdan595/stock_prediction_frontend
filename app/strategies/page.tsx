import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'
import { TrendingUp, BarChart3, Zap, Brain } from 'lucide-react'

export default function StrategiesPage() {
  const strategies = [
    {
      icon: TrendingUp,
      name: 'Momentum Strategy',
      description: 'Identifies and captures trending moves using momentum indicators like RSI, MACD, and moving averages.',
      metrics: {
        winRate: '68%',
        sharpeRatio: '1.8',
        maxDrawdown: '-12%',
      },
    },
    {
      icon: BarChart3,
      name: 'Mean Reversion',
      description: 'Exploits price deviations from statistical norms using Bollinger Bands and Z-score analysis.',
      metrics: {
        winRate: '62%',
        sharpeRatio: '1.5',
        maxDrawdown: '-15%',
      },
    },
    {
      icon: Zap,
      name: 'Breakout Strategy',
      description: 'Captures explosive moves by detecting breakouts from consolidation patterns with volume confirmation.',
      metrics: {
        winRate: '55%',
        sharpeRatio: '2.1',
        maxDrawdown: '-18%',
      },
    },
    {
      icon: Brain,
      name: 'AI Multi-Factor',
      description: 'Advanced machine learning model combining technical, fundamental, and sentiment factors.',
      metrics: {
        winRate: '71%',
        sharpeRatio: '2.4',
        maxDrawdown: '-10%',
      },
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-6">Trading Strategies</h1>
          <p className="text-xl text-foreground/60 max-w-3xl mx-auto">
            Choose from our collection of battle-tested algorithmic trading strategies, or create your own.
          </p>
        </div>

        {/* Strategy Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {strategies.map((strategy, index) => (
            <Card key={index} className="hover:border-primary transition-colors">
              <CardHeader>
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-primary/10 rounded-lg p-3">
                    <strategy.icon className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-2xl">{strategy.name}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-foreground/80 mb-6">{strategy.description}</p>

                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center p-4 bg-secondary rounded-lg">
                    <p className="text-sm text-foreground/60 mb-1">Win Rate</p>
                    <p className="text-xl font-bold text-success">{strategy.metrics.winRate}</p>
                  </div>
                  <div className="text-center p-4 bg-secondary rounded-lg">
                    <p className="text-sm text-foreground/60 mb-1">Sharpe Ratio</p>
                    <p className="text-xl font-bold text-primary">{strategy.metrics.sharpeRatio}</p>
                  </div>
                  <div className="text-center p-4 bg-secondary rounded-lg">
                    <p className="text-sm text-foreground/60 mb-1">Max DD</p>
                    <p className="text-xl font-bold text-destructive">{strategy.metrics.maxDrawdown}</p>
                  </div>
                </div>

                <Link href="/auth/register">
                  <Button className="w-full">
                    Start Using This Strategy
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Strategy Builder CTA */}
        <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
          <CardContent className="p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Build Your Own Strategy</h2>
            <p className="text-xl text-foreground/60 mb-8 max-w-2xl mx-auto">
              Use our advanced strategy builder to create custom algorithms tailored to your trading style. Backtest against years of historical data before going live.
            </p>
            <Link href="/auth/register">
              <Button size="xl">
                Get Started
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Performance Disclaimer */}
        <div className="mt-12 p-6 bg-secondary/50 rounded-lg border border-border">
          <p className="text-sm text-foreground/60 text-center">
            <strong>Performance Disclaimer:</strong> Past performance metrics are based on backtested results and do not guarantee future performance. All trading involves risk, and you should never trade with money you cannot afford to lose. Results may vary based on market conditions, execution quality, and individual trading decisions.
          </p>
        </div>
      </div>

      <Footer />
    </div>
  )
}
