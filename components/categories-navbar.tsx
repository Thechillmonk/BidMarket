'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronDown, Smartphone, Shirt, Home, Dumbbell, Gem, Car, BookOpen, Gamepad2, Grid3x3 } from 'lucide-react'
import { LottieAnimation } from '@/components/lottie-animation'
import { cn } from '@/lib/utils'

const categories = [
  { name: 'Electronics', icon: Smartphone, href: '/listings?category=electronics', color: 'text-blue-500' },
  { name: 'Fashion', icon: Shirt, href: '/listings?category=fashion', color: 'text-pink-500' },
  { name: 'Home & Garden', icon: Home, href: '/listings?category=home-garden', color: 'text-green-500' },
  { name: 'Sports', icon: Dumbbell, href: '/listings?category=sports', color: 'text-orange-500' },
  { name: 'Collectibles', icon: Gem, href: '/listings?category=collectibles', color: 'text-purple-500' },
  { name: 'Vehicles', icon: Car, href: '/listings?category=vehicles', color: 'text-red-500' },
  { name: 'Books', icon: BookOpen, href: '/listings?category=books', color: 'text-amber-500' },
  { name: 'Toys', icon: Gamepad2, href: '/listings?category=toys', color: 'text-cyan-500' },
]

export function CategoriesNavbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null)

  return (
    <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-16 z-40">
      <div className="container mx-auto px-4">
        <div className="flex items-center h-14">
          {/* Categories Button with Animation */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            onMouseEnter={() => setIsOpen(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-primary/10 transition-all group"
          >
            <div className="w-6 h-6">
              <LottieAnimation 
                src="/animations/category-icon.json"
                className="w-full h-full"
              />
            </div>
            <span className="font-semibold text-sm">All Categories</span>
            <ChevronDown className={cn(
              "w-4 h-4 transition-transform duration-300",
              isOpen && "rotate-180"
            )} />
          </button>

          {/* Quick Category Links */}
          <div className="hidden lg:flex items-center gap-1 ml-6 flex-1 overflow-x-auto">
            {categories.slice(0, 6).map((category) => {
              const Icon = category.icon
              return (
                <Link
                  key={category.name}
                  href={category.href}
                  onMouseEnter={() => setHoveredCategory(category.name)}
                  onMouseLeave={() => setHoveredCategory(null)}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-primary/10 transition-all group whitespace-nowrap"
                >
                  <Icon className={cn(
                    "w-4 h-4 transition-all duration-300",
                    category.color,
                    hoveredCategory === category.name && "scale-125"
                  )} />
                  <span className="text-sm font-medium group-hover:text-primary transition-colors">
                    {category.name}
                  </span>
                </Link>
              )
            })}
          </div>

          {/* View All Link */}
          <Link 
            href="/categories"
            className="hidden md:flex items-center gap-2 ml-auto px-4 py-2 rounded-lg hover:bg-primary/10 transition-all text-sm font-medium hover:text-primary"
          >
            <Grid3x3 className="w-4 h-4" />
            View All
          </Link>
        </div>

        {/* Dropdown Menu */}
        {isOpen && (
          <div 
            className="absolute left-0 right-0 bg-background border-t shadow-2xl animate-in slide-in-from-top-2 duration-300"
            onMouseLeave={() => setIsOpen(false)}
          >
            <div className="container mx-auto px-4 py-8">
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4">
                {categories.map((category) => {
                  const Icon = category.icon
                  return (
                    <Link
                      key={category.name}
                      href={category.href}
                      onClick={() => setIsOpen(false)}
                      className="group flex items-center gap-4 p-4 rounded-xl hover:bg-primary/5 transition-all duration-300 hover:shadow-lg border-2 border-transparent hover:border-primary/20"
                    >
                      <div className={cn(
                        "p-3 rounded-lg bg-primary/5 group-hover:bg-primary/10 transition-all duration-300 group-hover:scale-110",
                      )}>
                        <Icon className={cn("w-6 h-6", category.color)} />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-sm group-hover:text-primary transition-colors">
                          {category.name}
                        </h3>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          Browse {category.name.toLowerCase()}
                        </p>
                      </div>
                    </Link>
                  )
                })}
              </div>

              {/* Featured Banner */}
              <div className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-background border-2 border-primary/20">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold mb-1">Explore All Categories</h3>
                    <p className="text-sm text-muted-foreground">
                      Discover thousands of items across all categories
                    </p>
                  </div>
                  <Link href="/categories">
                    <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:shadow-lg transition-all hover:scale-105">
                      View All
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
