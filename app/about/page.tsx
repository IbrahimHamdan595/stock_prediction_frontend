import { TrendingUp, Target, Users, Shield } from 'lucide-react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Card, CardContent } from '@/components/ui/Card'

export default function AboutPage() {
  const values = [
    {
      icon: Target,
      title: 'Innovation',
      description: 'Leveraging cutting-edge AI and machine learning to provide the best trading signals.',
    },
    {
      icon: Shield,
      title: 'Security',
      description: 'Bank-level security measures to protect your data and assets.',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Building a community of informed traders sharing knowledge and strategies.',
    },
    {
      icon: TrendingUp,
      title: 'Transparency',
      description: 'Clear, honest communication about our methods, performance, and limitations.',
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-12">
        {/* Hero */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-6">About StockPredict</h1>
          <p className="text-xl text-foreground/60 max-w-3xl mx-auto">
            We're on a mission to democratize algorithmic trading by providing advanced AI-powered tools to traders of all levels.
          </p>
        </div>

        {/* Story */}
        <Card className="mb-16">
          <CardContent className="p-12">
            <h2 className="text-3xl font-bold mb-6">Our Story</h2>
            <div className="space-y-4 text-foreground/80 text-lg">
              <p>
                StockPredict was founded in 2023 by a team of quantitative traders, data scientists, and software engineers who saw an opportunity to make institutional-grade trading technology accessible to everyone.
              </p>
              <p>
                Traditional algorithmic trading has been the domain of hedge funds and large financial institutions with massive budgets. We believed that individual traders deserved access to the same sophisticated tools and data-driven insights.
              </p>
              <p>
                Today, StockPredict serves thousands of traders worldwide, processing millions of data points daily to generate actionable trading signals. Our platform combines real-time market data, sentiment analysis, and advanced machine learning to help traders make informed decisions.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Values */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index}>
                <CardContent className="p-6 text-center">
                  <div className="bg-primary/10 rounded-full p-4 w-fit mx-auto mb-4">
                    <value.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                  <p className="text-foreground/60">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Team */}
        <Card>
          <CardContent className="p-12">
            <h2 className="text-3xl font-bold mb-6">Our Team</h2>
            <p className="text-lg text-foreground/80 mb-8">
              Our diverse team brings together expertise in quantitative finance, machine learning, software engineering, and product design. We're united by a passion for technology and a commitment to helping traders succeed.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-2">Quantitative Research</h3>
                <p className="text-foreground/60">
                  PhD-level researchers developing cutting-edge trading algorithms
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Engineering</h3>
                <p className="text-foreground/60">
                  World-class engineers building scalable, reliable infrastructure
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Customer Success</h3>
                <p className="text-foreground/60">
                  Dedicated support team helping traders maximize their results
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  )
}
