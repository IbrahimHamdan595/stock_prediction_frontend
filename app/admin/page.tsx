'use client'

import { useEffect, useState } from 'react'
import { Users, Key, Database, Settings as SettingsIcon } from 'lucide-react'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/Table'
import { Input } from '@/components/ui/Input'
import { Modal } from '@/components/ui/Modal'
import { adminApi } from '@/lib/api'
import { useAuth } from '@/contexts/AuthContext'
import type { User, APIKey } from '@/types'

export default function AdminPage() {
  const [users, setUsers] = useState<User[]>([])
  const [apiKeys, setApiKeys] = useState<APIKey[]>([])
  const [isLoadingUsers, setIsLoadingUsers] = useState(true)
  const [isLoadingKeys, setIsLoadingKeys] = useState(true)
  const [showDataModal, setShowDataModal] = useState(false)
  const [showKeyModal, setShowKeyModal] = useState(false)
  const [newKeyName, setNewKeyName] = useState('')
  const [refreshSymbol, setRefreshSymbol] = useState('')
  const [refreshStartDate, setRefreshStartDate] = useState('')
  const [refreshEndDate, setRefreshEndDate] = useState('')
  const { user } = useAuth()

  useEffect(() => {
    if (user?.is_admin) {
      loadUsers()
      loadAPIKeys()
    }
  }, [user])

  const loadUsers = async () => {
    try {
      const data = await adminApi.getUsers({ limit: 100 })
      setUsers(data.items || [])
    } catch (error) {
      console.error('Failed to load users:', error)
    } finally {
      setIsLoadingUsers(false)
    }
  }

  const loadAPIKeys = async () => {
    try {
      const data = await adminApi.getAPIKeys()
      setApiKeys(data)
    } catch (error) {
      console.error('Failed to load API keys:', error)
    } finally {
      setIsLoadingKeys(false)
    }
  }

  const handleCreateAPIKey = async () => {
    if (!newKeyName.trim()) return
    try {
      await adminApi.createAPIKey(newKeyName)
      setNewKeyName('')
      setShowKeyModal(false)
      loadAPIKeys()
    } catch (error) {
      console.error('Failed to create API key:', error)
    }
  }

  const handleDeleteAPIKey = async (id: string) => {
    if (!confirm('Are you sure you want to delete this API key?')) return
    try {
      await adminApi.deleteAPIKey(id)
      loadAPIKeys()
    } catch (error) {
      console.error('Failed to delete API key:', error)
    }
  }

  const handleRefreshData = async () => {
    if (!refreshSymbol || !refreshStartDate || !refreshEndDate) {
      alert('Please fill in all fields')
      return
    }
    try {
      await adminApi.refreshHistoricalData(refreshSymbol, {
        start_date: refreshStartDate,
        end_date: refreshEndDate,
      })
      alert('Data refresh initiated successfully!')
      setShowDataModal(false)
      setRefreshSymbol('')
      setRefreshStartDate('')
      setRefreshEndDate('')
    } catch (error) {
      console.error('Failed to refresh data:', error)
      alert('Failed to refresh data. Please try again.')
    }
  }

  if (!user?.is_admin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="max-w-md">
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl font-bold mb-2">Access Denied</h2>
            <p className="text-foreground/60">You don't have permission to access this page.</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <div className="container mx-auto p-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold">Admin Panel</h1>
            <p className="text-foreground/60">Manage users, API keys, and system settings</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 mb-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                <Users className="h-4 w-4 text-foreground/60" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{users.length}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Active Users</CardTitle>
                <Users className="h-4 w-4 text-success" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {users.filter((u) => u.is_active).length}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">API Keys</CardTitle>
                <Key className="h-4 w-4 text-foreground/60" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{apiKeys.length}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Admins</CardTitle>
                <SettingsIcon className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {users.filter((u) => u.is_admin).length}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-4 mb-6">
            <Button onClick={() => setShowKeyModal(true)}>
              <Key className="h-4 w-4 mr-2" />
              Create API Key
            </Button>
            <Button variant="outline" onClick={() => setShowDataModal(true)}>
              <Database className="h-4 w-4 mr-2" />
              Refresh Historical Data
            </Button>
          </div>

          {/* Users Table */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Users</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {isLoadingUsers ? (
                <div className="flex justify-center items-center h-32">
                  <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Username</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Created</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {users.map((u) => (
                      <TableRow key={u.id}>
                        <TableCell className="font-medium">{u.username}</TableCell>
                        <TableCell>{u.email}</TableCell>
                        <TableCell>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              u.is_active
                                ? 'bg-success/10 text-success'
                                : 'bg-destructive/10 text-destructive'
                            }`}
                          >
                            {u.is_active ? 'Active' : 'Inactive'}
                          </span>
                        </TableCell>
                        <TableCell>
                          <span
                            className={`px-2 py-1 rounded text-xs font-medium ${
                              u.is_admin
                                ? 'bg-primary/10 text-primary'
                                : 'bg-secondary text-foreground/60'
                            }`}
                          >
                            {u.is_admin ? 'Admin' : 'User'}
                          </span>
                        </TableCell>
                        <TableCell>{new Date(u.created_at).toLocaleDateString()}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>

          {/* API Keys Table */}
          <Card>
            <CardHeader>
              <CardTitle>API Keys</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {isLoadingKeys ? (
                <div className="flex justify-center items-center h-32">
                  <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Key</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Created</TableHead>
                      <TableHead>Last Used</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {apiKeys.map((key) => (
                      <TableRow key={key.id}>
                        <TableCell className="font-medium">{key.name}</TableCell>
                        <TableCell className="font-mono text-xs">{key.key.slice(0, 20)}...</TableCell>
                        <TableCell>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              key.is_active
                                ? 'bg-success/10 text-success'
                                : 'bg-destructive/10 text-destructive'
                            }`}
                          >
                            {key.is_active ? 'Active' : 'Inactive'}
                          </span>
                        </TableCell>
                        <TableCell>{new Date(key.created_at).toLocaleDateString()}</TableCell>
                        <TableCell>
                          {key.last_used ? new Date(key.last_used).toLocaleDateString() : 'Never'}
                        </TableCell>
                        <TableCell>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => handleDeleteAPIKey(key.id)}
                          >
                            Delete
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Create API Key Modal */}
        <Modal
          isOpen={showKeyModal}
          onClose={() => setShowKeyModal(false)}
          title="Create New API Key"
        >
          <div className="space-y-4">
            <Input
              label="Key Name"
              placeholder="Enter a descriptive name"
              value={newKeyName}
              onChange={(e) => setNewKeyName(e.target.value)}
            />
            <Button onClick={handleCreateAPIKey} className="w-full">
              Create Key
            </Button>
          </div>
        </Modal>

        {/* Refresh Data Modal */}
        <Modal
          isOpen={showDataModal}
          onClose={() => setShowDataModal(false)}
          title="Refresh Historical Data"
        >
          <div className="space-y-4">
            <Input
              label="Symbol"
              placeholder="BTCUSDT"
              value={refreshSymbol}
              onChange={(e) => setRefreshSymbol(e.target.value)}
            />
            <Input
              label="Start Date"
              type="date"
              value={refreshStartDate}
              onChange={(e) => setRefreshStartDate(e.target.value)}
            />
            <Input
              label="End Date"
              type="date"
              value={refreshEndDate}
              onChange={(e) => setRefreshEndDate(e.target.value)}
            />
            <Button onClick={handleRefreshData} className="w-full">
              Refresh Data
            </Button>
          </div>
        </Modal>
      </div>
    </ProtectedRoute>
  )
}
