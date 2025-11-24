import Link from 'next/link'
import { ArrowRight, TrendingUp, Zap, Shield, BarChart3, Brain, Lock } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card, CardContent } from '@/components/ui/Card'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'

export default function Home() {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Signals',
      description: 'Advanced machine learning algorithms analyze market data to generate high-confidence trading signals.',
    },
    {
      icon: BarChart3,
      title: 'Real-Time Analytics',
      description: 'Monitor your portfolio performance with real-time metrics, charts, and comprehensive analytics.',
    },
    {
      icon: Shield,
      title: 'Risk Management',
      description: 'Built-in risk management tools with customizable stop-loss, take-profit, and position sizing.',
    },
    {
      icon: Zap,
      title: 'Fast Execution',
      description: 'Lightning-fast trade execution with low latency connectivity to major exchanges.',
    },
    {
      icon: Lock,
      title: 'Secure & Reliable',
      description: 'Bank-level security with encrypted data, secure API keys, and 2FA authentication.',
    },
    {
      icon: TrendingUp,
      title: 'Strategy Backtesting',
      description: 'Test your trading strategies against historical data before deploying real capital.',
    },
  ]

  const stats = [
    { value: '99.9%', label: 'Uptime' },
    { value: '50K+', label: 'Active Users' },
    { value: '$2B+', label: 'Volume Traded' },
    { value: '<10ms', label: 'Avg Latency' },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="container mx-auto relative">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/60 bg-clip-text text-transparent">
              Trade Smarter with
              <span className="block text-primary">AI-Powered Signals</span>
            </h1>
            <p className="text-xl text-foreground/60 mb-8 max-w-2xl mx-auto">
              Advanced algorithmic trading platform with real-time market data, sentiment analysis, and comprehensive strategy backtesting.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/register">
                <Button size="xl" className="group">
                  Get Started Free
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/markets">
                <Button size="xl" variant="outline">
                  Explore Markets
                </Button>
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-sm text-foreground/60">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-card/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Everything You Need to Trade
            </h2>
            <p className="text-xl text-foreground/60 max-w-2xl mx-auto">
              Professional-grade tools and features to help you make informed trading decisions
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="hover:border-primary transition-colors">
                <CardContent className="p-6">
                  <div className="bg-primary/10 rounded-lg p-3 w-fit mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-foreground/60">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                Ready to Start Trading?
              </h2>
              <p className="text-xl text-foreground/60 mb-8 max-w-2xl mx-auto">
                Join thousands of traders using AI-powered signals to make better trading decisions
              </p>
              <Link href="/auth/register">
                <Button size="xl">
                  Create Free Account
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}
