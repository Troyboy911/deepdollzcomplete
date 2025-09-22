import Link from 'next/link'
import Image from 'next/image'

export function Footer() {
  return (
    <footer className="border-t border-purple-800/20 bg-gray-900/50">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Image
                src="/brand/deepdollzlogo.png"
                alt="DeepDollz"
                width={32}
                height={32}
                className="h-8 w-auto"
              />
              <span className="text-lg font-bold text-white">DeepDollz</span>
            </div>
            <p className="text-sm text-gray-400">
              Premium AI creator platform for exclusive content and custom experiences.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Platform</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/discover" className="text-sm text-gray-400 hover:text-white">
                  Discover Creators
                </Link>
              </li>
              <li>
                <Link href="/ai-models" className="text-sm text-gray-400 hover:text-white">
                  AI Models
                </Link>
              </li>
              <li>
                <Link href="/scene-creator" className="text-sm text-gray-400 hover:text-white">
                  Scene Creator
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Support</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/help" className="text-sm text-gray-400 hover:text-white">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-gray-400 hover:text-white">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/creator-studio" className="text-sm text-gray-400 hover:text-white">
                  Creator Studio
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/terms" className="text-sm text-gray-400 hover:text-white">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-sm text-gray-400 hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/2257" className="text-sm text-gray-400 hover:text-white">
                  18 U.S.C. §2257
                </Link>
              </li>
              <li>
                <Link href="/dmca" className="text-sm text-gray-400 hover:text-white">
                  DMCA
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-400">
            © 2024 DeepDollz. All rights reserved.
          </p>
          <p className="text-sm text-gray-400 mt-2 md:mt-0">
            All models are 18+ | <Link href="/2257" className="text-purple-400 hover:text-purple-300">Record Keeping</Link>
          </p>
        </div>
      </div>
    </footer>
  )
}