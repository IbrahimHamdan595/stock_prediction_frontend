'use client'

import { useEffect, useState } from 'react'
import { TrendingUp, TrendingDown, Newspaper } from 'lucide-react'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { DashboardSidebar } from '@/components/layout/DashboardSidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { newsApi } from '@/lib/api'
import type { NewsArticle } from '@/types'

export default function NewsPage() {
  const [news, setNews] = useState<NewsArticle[]>([])
  const [bullishNews, setBullishNews] = useState<NewsArticle[]>([])
  const [bearishNews, setBearishNews] = useState<NewsArticle[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadNews()
  }, [])

  const loadNews = async () => {
    try {
      const [allNews, bullish, bearish] = await Promise.all([
        newsApi.getNews({ limit: 20 }),
        newsApi.getNews({ sentiment: 'BULLISH', limit: 5 }),
        newsApi.getNews({ sentiment: 'BEARISH', limit: 5 }),
      ])
      setNews(allNews.items || [])
      setBullishNews(bullish.items || [])
      setBearishNews(bearish.items || [])
    } catch (error) {
      console.error('Failed to load news:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'BULLISH':
        return 'bg-success/10 text-success'
      case 'BEARISH':
        return 'bg-destructive/10 text-destructive'
      default:
        return 'bg-secondary text-foreground/60'
    }
  }

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'BULLISH':
        return <TrendingUp className="h-4 w-4" />
      case 'BEARISH':
        return <TrendingDown className="h-4 w-4" />
      default:
        return <Newspaper className="h-4 w-4" />
    }
  }

  const NewsCard = ({ article }: { article: NewsArticle }) => (
    <Card className="hover:border-primary transition-colors cursor-pointer">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="text-lg font-semibold mb-2 line-clamp-2">{article.title}</h3>
            <p className="text-sm text-foreground/60 line-clamp-2 mb-3">{article.summary}</p>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getSentimentColor(article.sentiment_label)}`}>
              {getSentimentIcon(article.sentiment_label)}
              {article.sentiment_label}
            </span>
            <span className="text-xs text-foreground/60">{article.source}</span>
          </div>
          <span className="text-xs text-foreground/60">
            {new Date(article.published_at).toLocaleDateString()}
          </span>
        </div>
        {article.related_symbols && article.related_symbols.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {article.related_symbols.map((symbol, idx) => (
              <span key={idx} className="px-2 py-1 bg-secondary rounded text-xs">
                {symbol}
              </span>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )

  return (
    <ProtectedRoute>
      <DashboardSidebar>
        <div className="p-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold">Market News & Sentiment</h1>
            <p className="text-foreground/60">AI-powered sentiment analysis with FinBERT</p>
          </div>

          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
            </div>
          ) : (
            <>
              {/* Sentiment Overview */}
              <div className="grid md:grid-cols-2 gap-4 md:gap-6 mb-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-success">
                      <TrendingUp className="h-5 w-5" />
                      Most Bullish News
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {bullishNews.map((article) => (
                        <div key={article.id} className="p-3 bg-secondary rounded-lg">
                          <h4 className="font-medium text-sm mb-1 line-clamp-2">{article.title}</h4>
                          <p className="text-xs text-foreground/60">{article.source}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-destructive">
                      <TrendingDown className="h-5 w-5" />
                      Most Bearish News
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {bearishNews.map((article) => (
                        <div key={article.id} className="p-3 bg-secondary rounded-lg">
                          <h4 className="font-medium text-sm mb-1 line-clamp-2">{article.title}</h4>
                          <p className="text-xs text-foreground/60">{article.source}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* All News */}
              <div className="mb-4">
                <h2 className="text-2xl font-bold mb-4">Latest News</h2>
              </div>

              <div className="grid gap-6">
                {news.map((article) => (
                  <NewsCard key={article.id} article={article} />
                ))}
              </div>
            </>
          )}
        </div>
      </DashboardSidebar>
    </ProtectedRoute>
  )
}
