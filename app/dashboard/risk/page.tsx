'use client'

import { useEffect, useState } from 'react'
import { Shield, Save } from 'lucide-react'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { DashboardSidebar } from '@/components/layout/DashboardSidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { userApi } from '@/lib/api'
import type { RiskSettings } from '@/types'

export default function RiskManagementPage() {
  const [settings, setSettings] = useState<RiskSettings>({
    max_position_size: 10000,
    stop_loss_pct: 2,
    take_profit_pct: 5,
    max_daily_loss: 1000,
    max_open_positions: 5,
  })
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    loadSettings()
  }, [])

  const loadSettings = async () => {
    try {
      const data = await userApi.getRiskSettings()
      setSettings(data)
    } catch (error) {
      console.error('Failed to load risk settings:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSave = async () => {
    setIsSaving(true)
    setMessage('')
    try {
      await userApi.updateRiskSettings(settings)
      setMessage('Risk settings saved successfully!')
    } catch (error) {
      setMessage('Failed to save risk settings. Please try again.')
    } finally {
      setIsSaving(false)
      setTimeout(() => setMessage(''), 3000)
    }
  }

  return (
    <ProtectedRoute>
      <DashboardSidebar>
        <div className="p-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <Shield className="h-8 w-8 text-primary" />
              Risk Management
            </h1>
            <p className="text-foreground/60">Configure your trading risk parameters</p>
          </div>

          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
            </div>
          ) : (
            <div className="max-w-2xl">
              {message && (
                <div className={`p-4 rounded-lg mb-6 ${
                  message.includes('success')
                    ? 'bg-success/10 border border-success text-success'
                    : 'bg-destructive/10 border border-destructive text-destructive'
                }`}>
                  {message}
                </div>
              )}

              <Card>
                <CardHeader>
                  <CardTitle>Position Limits</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <Input
                      label="Max Position Size ($)"
                      type="number"
                      value={settings.max_position_size}
                      onChange={(e) =>
                        setSettings({ ...settings, max_position_size: Number(e.target.value) })
                      }
                    />
                    <p className="text-xs text-foreground/60 mt-1">
                      Maximum dollar amount for a single position
                    </p>
                  </div>

                  <div>
                    <Input
                      label="Max Open Positions"
                      type="number"
                      value={settings.max_open_positions}
                      onChange={(e) =>
                        setSettings({ ...settings, max_open_positions: Number(e.target.value) })
                      }
                    />
                    <p className="text-xs text-foreground/60 mt-1">
                      Maximum number of concurrent open positions
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Stop Loss & Take Profit</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <Input
                      label="Stop Loss (%)"
                      type="number"
                      step="0.1"
                      value={settings.stop_loss_pct}
                      onChange={(e) =>
                        setSettings({ ...settings, stop_loss_pct: Number(e.target.value) })
                      }
                    />
                    <p className="text-xs text-foreground/60 mt-1">
                      Automatically close position when loss reaches this percentage
                    </p>
                  </div>

                  <div>
                    <Input
                      label="Take Profit (%)"
                      type="number"
                      step="0.1"
                      value={settings.take_profit_pct}
                      onChange={(e) =>
                        setSettings({ ...settings, take_profit_pct: Number(e.target.value) })
                      }
                    />
                    <p className="text-xs text-foreground/60 mt-1">
                      Automatically close position when profit reaches this percentage
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Daily Limits</CardTitle>
                </CardHeader>
                <CardContent>
                  <div>
                    <Input
                      label="Max Daily Loss ($)"
                      type="number"
                      value={settings.max_daily_loss}
                      onChange={(e) =>
                        setSettings({ ...settings, max_daily_loss: Number(e.target.value) })
                      }
                    />
                    <p className="text-xs text-foreground/60 mt-1">
                      Stop trading for the day when daily loss reaches this amount
                    </p>
                  </div>
                </CardContent>
              </Card>

              <div className="mt-6 flex justify-end">
                <Button onClick={handleSave} isLoading={isSaving} size="lg">
                  <Save className="h-4 w-4 mr-2" />
                  Save Settings
                </Button>
              </div>

              <div className="mt-6 p-4 bg-primary/10 border border-primary/20 rounded-lg">
                <p className="text-sm text-foreground/80">
                  <strong>Important:</strong> Risk management settings help protect your capital. These limits will be automatically enforced on all trades. Make sure to set conservative values that align with your risk tolerance.
                </p>
              </div>
            </div>
          )}
        </div>
      </DashboardSidebar>
    </ProtectedRoute>
  )
}
