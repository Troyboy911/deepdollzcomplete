import { DiscoverGrid } from '@/components/discover-grid'
import { HeroSection } from '@/components/hero-section'
import { FeaturedCreators } from '@/components/featured-creators'
import { TrendingTags } from '@/components/trending-tags'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-white">Discover</h2>
            <TrendingTags />
          </div>
          
          <DiscoverGrid />
        </div>
      </section>

      <section className="py-16 bg-gray-900/50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-white mb-8">Featured Creators</h2>
          <FeaturedCreators />
        </div>
      </section>
    </div>
  )
}