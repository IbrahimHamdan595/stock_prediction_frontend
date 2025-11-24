'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Card, CardContent } from '@/components/ui/Card'

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      question: 'What is StockPredict?',
      answer: 'StockPredict is an advanced algorithmic trading platform that uses AI and machine learning to generate trading signals, analyze market sentiment, and help traders make data-driven decisions. Our platform provides real-time market data, strategy backtesting, and comprehensive portfolio management tools.',
    },
    {
      question: 'How do the AI-powered signals work?',
      answer: 'Our AI algorithms analyze multiple data sources including price action, technical indicators, volume patterns, and news sentiment. The system uses deep learning models trained on historical market data to identify patterns and generate BUY/SELL signals with confidence scores. Each signal includes the reasoning behind the recommendation and relevant technical indicators.',
    },
    {
      question: 'Is StockPredict suitable for beginners?',
      answer: 'Yes! While we offer advanced features for experienced traders, StockPredict is designed to be accessible to traders of all levels. Our intuitive interface, educational resources, and clear signal explanations make it easy for beginners to get started with algorithmic trading.',
    },
    {
      question: 'What markets does StockPredict support?',
      answer: 'StockPredict currently supports cryptocurrency markets with plans to expand to stocks, forex, and commodities. We provide real-time data and signals for major cryptocurrencies including Bitcoin, Ethereum, and many altcoins.',
    },
    {
      question: 'How accurate are the trading signals?',
      answer: 'Signal accuracy varies based on market conditions. Our signals come with confidence scores to help you assess the reliability of each recommendation. We recommend using proper risk management, including stop-losses and position sizing, regardless of signal confidence. Past performance does not guarantee future results.',
    },
    {
      question: 'Can I backtest my own strategies?',
      answer: 'Absolutely! StockPredict includes a comprehensive backtesting engine that allows you to test custom strategies against historical data. You can analyze performance metrics including return, Sharpe ratio, max drawdown, and win rate before deploying real capital.',
    },
    {
      question: 'What risk management features are available?',
      answer: 'Our platform includes built-in risk management tools such as automatic stop-loss and take-profit orders, position size limits, maximum daily loss limits, and maximum open position restrictions. These settings help protect your capital and enforce disciplined trading.',
    },
    {
      question: 'How is news sentiment analyzed?',
      answer: 'We use FinBERT, a state-of-the-art natural language processing model specifically trained for financial sentiment analysis. The system processes news articles from multiple sources and assigns sentiment scores (bullish, bearish, or neutral) to help you understand market sentiment.',
    },
    {
      question: 'What are the fees?',
      answer: 'StockPredict offers a free tier with basic features and limited signals. Premium plans unlock advanced features, unlimited signals, priority support, and lower latency data feeds. Visit our pricing page for detailed information.',
    },
    {
      question: 'Is my data secure?',
      answer: 'Yes! We take security seriously and implement bank-level encryption, secure API key storage, two-factor authentication, and regular security audits. Your trading data and personal information are protected with industry-standard security measures.',
    },
    {
      question: 'Do I need to connect my exchange account?',
      answer: 'No, you can use StockPredict for signals and analysis without connecting an exchange. However, connecting your exchange via API keys (with appropriate permissions) enables features like automatic trade execution and real-time portfolio syncing.',
    },
    {
      question: 'What support options are available?',
      answer: 'We offer email support for all users, with priority support for premium subscribers. Our knowledge base includes tutorials, guides, and documentation. We also have an active community forum where traders can share strategies and insights.',
    },
  ]

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-5xl font-bold mb-6">Frequently Asked Questions</h1>
            <p className="text-xl text-foreground/60">
              Find answers to common questions about StockPredict
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <Card key={index} className="overflow-hidden">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left p-6 flex items-center justify-between hover:bg-secondary/50 transition-colors"
                >
                  <h3 className="text-lg font-semibold pr-8">{faq.question}</h3>
                  {openIndex === index ? (
                    <ChevronUp className="h-5 w-5 text-primary flex-shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-foreground/60 flex-shrink-0" />
                  )}
                </button>
                {openIndex === index && (
                  <CardContent className="px-6 pb-6 pt-0">
                    <p className="text-foreground/80 leading-relaxed">{faq.answer}</p>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>

          <Card className="mt-12 bg-primary/5 border-primary/20">
            <CardContent className="p-8 text-center">
              <h2 className="text-2xl font-bold mb-4">Still have questions?</h2>
              <p className="text-foreground/60 mb-6">
                Can't find the answer you're looking for? Our support team is here to help.
              </p>
              <a
                href="mailto:support@stockpredict.com"
                className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
              >
                Contact Support
              </a>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  )
}
