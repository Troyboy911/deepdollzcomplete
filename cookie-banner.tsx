'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent')
    if (!consent) {
      setIsVisible(true)
    }
  }, [])

  const acceptCookies = () => {
    localStorage.setItem('cookie-consent', 'accepted')
    setIsVisible(false)
  }

  const declineCookies = () => {
    localStorage.setItem('cookie-consent', 'declined')
    setIsVisible(false)
  }

  if (!isVisible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-gray-900 border-t border-purple-800/20">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-gray-300">
            We use cookies to enhance your experience on DeepDollz. By continuing, you agree to our{' '}
            <Link href="/privacy" className="text-purple-400 hover:text-purple-300 underline">
              Privacy Policy
            </Link>{' '}
            and{' '}
            <Link href="/terms" className="text-purple-400 hover:text-purple-300 underline">
              Terms of Service
            </Link>.
          </div>
          <div className="flex gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={declineCookies}
              className="border-gray-600 text-gray-300 hover:text-white"
            >
              Decline
            </Button>
            <Button
              size="sm"
              onClick={acceptCookies}
              className="bg-purple-600 hover:bg-purple-700"
            >
              Accept Cookies
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}