'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { useTheme } from '@/contexts/ThemeContext'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import Link from 'next/link'

export default function ThemeEditor() {
  const { isAdmin } = useAuth()
  const { theme, updateTheme, loading } = useTheme()
  const [formData, setFormData] = useState({
    primary_color: '#3B82F6',
    secondary_color: '#10B981',
    background_color: '#FFFFFF',
    text_color: '#1F2937',
    accent_color: '#F59E0B',
  })
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (theme) {
      setFormData({
        primary_color: theme.primary_color,
        secondary_color: theme.secondary_color,
        background_color: theme.background_color,
        text_color: theme.text_color,
        accent_color: theme.accent_color,
      })
    }
  }, [theme])

  const handleColorChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSave = async () => {
    setSaving(true)
    setMessage('')
    
    try {
      await updateTheme(formData)
      setMessage('Theme updated successfully!')
      setTimeout(() => setMessage(''), 3000)
    } catch (error) {
      setMessage('Error updating theme')
      console.error('Error updating theme:', error)
    } finally {
      setSaving(false)
    }
  }

  const handleReset = () => {
    if (theme) {
      setFormData({
        primary_color: theme.primary_color,
        secondary_color: theme.secondary_color,
        background_color: theme.background_color,
        text_color: theme.text_color,
        accent_color: theme.accent_color,
      })
    }
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Access Denied</h2>
          <p className="text-gray-600 mb-6">You don&apos;t have admin privileges.</p>
          <Link href="/admin/login">
            <Button>Go to Login</Button>
          </Link>
        </Card>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
          <p className="mt-2 text-gray-600">Loading theme settings...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Theme Editor</h1>
              <p className="text-gray-600">Customize your website&apos;s appearance</p>
            </div>
            <Link href="/admin/dashboard">
              <Button variant="outline">Back to Dashboard</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Theme Settings Form */}
            <div className="space-y-6">
              <Card className="p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Color Settings</h2>
                
                <div className="space-y-6">
                  {/* Primary Color */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Primary Color
                    </label>
                    <div className="flex items-center space-x-3">
                      <input
                        type="color"
                        value={formData.primary_color}
                        onChange={(e) => handleColorChange('primary_color', e.target.value)}
                        className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
                      />
                      <input
                        type="text"
                        value={formData.primary_color}
                        onChange={(e) => handleColorChange('primary_color', e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        placeholder="#3B82F6"
                      />
                    </div>
                  </div>

                  {/* Secondary Color */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Secondary Color
                    </label>
                    <div className="flex items-center space-x-3">
                      <input
                        type="color"
                        value={formData.secondary_color}
                        onChange={(e) => handleColorChange('secondary_color', e.target.value)}
                        className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
                      />
                      <input
                        type="text"
                        value={formData.secondary_color}
                        onChange={(e) => handleColorChange('secondary_color', e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        placeholder="#10B981"
                      />
                    </div>
                  </div>

                  {/* Background Color */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Background Color
                    </label>
                    <div className="flex items-center space-x-3">
                      <input
                        type="color"
                        value={formData.background_color}
                        onChange={(e) => handleColorChange('background_color', e.target.value)}
                        className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
                      />
                      <input
                        type="text"
                        value={formData.background_color}
                        onChange={(e) => handleColorChange('background_color', e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        placeholder="#FFFFFF"
                      />
                    </div>
                  </div>

                  {/* Text Color */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Text Color
                    </label>
                    <div className="flex items-center space-x-3">
                      <input
                        type="color"
                        value={formData.text_color}
                        onChange={(e) => handleColorChange('text_color', e.target.value)}
                        className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
                      />
                      <input
                        type="text"
                        value={formData.text_color}
                        onChange={(e) => handleColorChange('text_color', e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        placeholder="#1F2937"
                      />
                    </div>
                  </div>

                  {/* Accent Color */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Accent Color
                    </label>
                    <div className="flex items-center space-x-3">
                      <input
                        type="color"
                        value={formData.accent_color}
                        onChange={(e) => handleColorChange('accent_color', e.target.value)}
                        className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
                      />
                      <input
                        type="text"
                        value={formData.accent_color}
                        onChange={(e) => handleColorChange('accent_color', e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        placeholder="#F59E0B"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex space-x-4 mt-8">
                  <Button
                    onClick={handleSave}
                    disabled={saving}
                    className="flex-1"
                  >
                    {saving ? 'Saving...' : 'Save Changes'}
                  </Button>
                  <Button
                    onClick={handleReset}
                    variant="outline"
                    disabled={saving}
                  >
                    Reset
                  </Button>
                </div>

                {message && (
                  <div className={`mt-4 p-3 rounded-md ${
                    message.includes('successfully') 
                      ? 'bg-green-50 text-green-700 border border-green-200' 
                      : 'bg-red-50 text-red-700 border border-red-200'
                  }`}>
                    {message}
                  </div>
                )}
              </Card>
            </div>

            {/* Live Preview */}
            <div className="space-y-6">
              <Card className="p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Live Preview</h2>
                
                <div 
                  className="p-6 rounded-lg border"
                  style={{
                    backgroundColor: formData.background_color,
                    color: formData.text_color,
                  }}
                >
                  <h3 
                    className="text-2xl font-bold mb-4"
                    style={{ color: formData.primary_color }}
                  >
                    Sample Heading
                  </h3>
                  
                  <p className="mb-4">
                    This is a sample paragraph to show how the text color looks with your current theme settings.
                  </p>
                  
                  <div className="flex space-x-3 mb-4">
                    <button
                      className="px-4 py-2 rounded-md text-white font-medium"
                      style={{ backgroundColor: formData.primary_color }}
                    >
                      Primary Button
                    </button>
                    <button
                      className="px-4 py-2 rounded-md text-white font-medium"
                      style={{ backgroundColor: formData.secondary_color }}
                    >
                      Secondary Button
                    </button>
                  </div>
                  
                  <div 
                    className="p-3 rounded-md"
                    style={{ 
                      backgroundColor: formData.accent_color,
                      color: '#FFFFFF'
                    }}
                  >
                    <p className="text-sm">
                      This is an accent element showing your accent color.
                    </p>
                  </div>
                </div>
              </Card>

              {/* Color Palette */}
              <Card className="p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Color Palette</h2>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div
                      className="w-full h-16 rounded-md mb-2"
                      style={{ backgroundColor: formData.primary_color }}
                    ></div>
                    <p className="text-sm font-medium">Primary</p>
                    <p className="text-xs text-gray-500">{formData.primary_color}</p>
                  </div>
                  
                  <div className="text-center">
                    <div
                      className="w-full h-16 rounded-md mb-2"
                      style={{ backgroundColor: formData.secondary_color }}
                    ></div>
                    <p className="text-sm font-medium">Secondary</p>
                    <p className="text-xs text-gray-500">{formData.secondary_color}</p>
                  </div>
                  
                  <div className="text-center">
                    <div
                      className="w-full h-16 rounded-md mb-2 border"
                      style={{ backgroundColor: formData.background_color }}
                    ></div>
                    <p className="text-sm font-medium">Background</p>
                    <p className="text-xs text-gray-500">{formData.background_color}</p>
                  </div>
                  
                  <div className="text-center">
                    <div
                      className="w-full h-16 rounded-md mb-2"
                      style={{ backgroundColor: formData.accent_color }}
                    ></div>
                    <p className="text-sm font-medium">Accent</p>
                    <p className="text-xs text-gray-500">{formData.accent_color}</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
