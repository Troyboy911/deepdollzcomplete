'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { Menu, X, Search, User } from 'lucide-react'
import { useSession } from 'next-auth/react'
import { Button } from '@/components/ui/button'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { data: session } = useSession()

  return (
    <header className="sticky top-0 z-50 w-full border-b border-purple-800/20 bg-gray-900/95 backdrop-blur supports-[backdrop-filter]:bg-gray-900/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <Image
              src="/brand/deepdollzlogo.png"
              alt="DeepDollz"
              width={40}
              height={40}
              className="h-8 w-auto"
            />
            <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              DeepDollz
            </span>
          </Link>

          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/discover" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
              Discover
            </Link>
            <Link href="/creators" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
              Creators
            </Link>
            <Link href="/ai-models" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
              AI Models
            </Link>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search creators..."
                className="w-64 rounded-md border border-gray-700 bg-gray-800 px-10 py-2 text-sm text-white placeholder-gray-400 focus:border-purple-500 focus:outline-none"
              />
            </div>
          </nav>

          <div className="flex items-center space-x-4">
            {session ? (
              <>
                <Button variant="ghost" size="sm" className="text-gray-300 hover:text-white">
                  <User className="h-4 w-4 mr-2" />
                  Profile
                </Button>
                <Link href="/creator-studio">
                  <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                    Creator Studio
                  </Button>
                </Link>
              </>
            ) : (
              <>
                <Link href="/auth/signin">
                  <Button variant="ghost" size="sm" className="text-gray-300 hover:text-white">
                    Sign In
                  </Button>
                </Link>
                <Link href="/auth/signup">
                  <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                    Join Now
                  </Button>
                </Link>
              </>
            )}
          </div>

          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4">
            <nav className="flex flex-col space-y-4">
              <Link href="/discover" className="text-sm font-medium text-gray-300 hover:text-white">
                Discover
              </Link>
              <Link href="/creators" className="text-sm font-medium text-gray-300 hover:text-white">
                Creators
              </Link>
              <Link href="/ai-models" className="text-sm font-medium text-gray-300 hover:text-white">
                AI Models
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}