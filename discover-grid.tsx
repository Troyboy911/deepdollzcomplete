'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Heart, Eye, Star } from 'lucide-react'
import { formatPrice } from '@/lib/utils'

interface DiscoverItem {
  id: string
  type: 'creator' | 'ai-model'
  name: string
  displayName: string
  avatar?: string
  thumbnail?: string
  price?: number
  isElite: boolean
  tags: string[]
  stats: {
    likes: number
    views: number
    posts: number
  }
}

const mockData: DiscoverItem[] = [
  {
    id: '1',
    type: 'creator',
    name: 'luna_glow',
    displayName: 'Luna Glow',
    thumbnail: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=600&fit=crop',
    price: 9.99,
    isElite: true,
    tags: ['cosplay', 'gaming', 'premium'],
    stats: { likes: 12500, views: 89000, posts: 156 }
  },
  {
    id: '2',
    type: 'ai-model',
    name: 'ai_synth_vixen',
    displayName: 'Synth Vixen AI',
    thumbnail: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=600&fit=crop',
    price: 14.99,
    isElite: true,
    tags: ['ai', 'futuristic', 'cyberpunk'],
    stats: { likes: 8900, views: 67000, posts: 89 }
  },
  {
    id: '3',
    type: 'creator',
    name: 'velvet_shadow',
    displayName: 'Velvet Shadow',
    thumbnail: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=600&fit=crop',
    price: 7.99,
    isElite: false,
    tags: ['artistic', 'boudoir', 'exclusive'],
    stats: { likes: 6700, views: 45000, posts: 78 }
  },
  {
    id: '4',
    type: 'creator',
    name: 'crystal_queen',
    displayName: 'Crystal Queen',
    thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop',
    price: 19.99,
    isElite: true,
    tags: ['luxury', 'vip', 'exclusive'],
    stats: { likes: 21000, views: 156000, posts: 234 }
  }
]

export function DiscoverGrid() {
  const [filter, setFilter] = useState('all')
  const [sortBy, setSortBy] = useState('popular')

  const filteredItems = mockData.filter(item => 
    filter === 'all' || 
    (filter === 'elite' && item.isElite) ||
    (filter === 'creators' && item.type === 'creator') ||
    (filter === 'ai' && item.type === 'ai-model')
  )

  return (
    <div>
      <div className="flex flex-wrap gap-4 mb-6">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            filter === 'all' 
              ? 'bg-purple-600 text-white' 
              : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
          }`}
        >
          All
        </button>
        <button
          onClick={() => setFilter('elite')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            filter === 'elite' 
              ? 'bg-purple-600 text-white' 
              : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
          }`}
        >
          ElitePass
        </button>
        <button
          onClick={() => setFilter('creators')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            filter === 'creators' 
              ? 'bg-purple-600 text-white' 
              : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
          }`}
        >
          Creators
        </button>
        <button
          onClick={() => setFilter('ai')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            filter === 'ai' 
              ? 'bg-purple-600 text-white' 
              : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
          }`}
        >
          AI Models
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredItems.map((item) => (
          <Link key={item.id} href={`/${item.type === 'creator' ? 'creators' : 'ai-models'}/${item.name}`}>
            <div className="group relative overflow-hidden rounded-lg bg-gray-800 hover:bg-gray-700 transition-all duration-300 hover:scale-105">
              <div className="aspect-[3/4] relative">
                <Image
                  src={item.thumbnail || '/placeholder-avatar.jpg'}
                  alt={item.displayName}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                {item.isElite && (
                  <div className="absolute top-2 right-2">
                    <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs px-2 py-1 rounded-full">
                      ElitePass
                    </span>
                  </div>
                )}
              </div>
              
              <div className="p-4">
                <h3 className="font-bold text-white mb-1">{item.displayName}</h3>
                <p className="text-sm text-gray-400 mb-2">@{item.name}</p>
                
                <div className="flex flex-wrap gap-1 mb-3">
                  {item.tags.slice(0, 2).map((tag) => (
                    <span key={tag} className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3 text-xs text-gray-400">
                    <span className="flex items-center">
                      <Heart className="h-3 w-3 mr-1" />
                      {item.stats.likes.toLocaleString()}
                    </span>
                    <span className="flex items-center">
                      <Eye className="h-3 w-3 mr-1" />
                      {item.stats.views.toLocaleString()}
                    </span>
                  </div>
                  
                  {item.price && (
                    <span className="text-sm font-bold text-purple-400">
                      {formatPrice(item.price)}/mo
                    </span>
                  )}
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}