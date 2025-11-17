import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import { Smartphone, Shirt, Home, Dumbbell, Gem, Car, BookOpen, Gamepad2, Music, Palette, Utensils, Baby } from 'lucide-react'

const allCategories = [
  { 
    name: 'Electronics', 
    icon: Smartphone, 
    href: '/listings?category=electronics', 
    color: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    count: '2,345 items',
    trending: true
  },
  { 
    name: 'Fashion', 
    icon: Shirt, 
    href: '/listings?category=fashion', 
    color: 'bg-pink-500/10 text-pink-500 border-pink-500/20',
    count: '3,892 items',
    trending: true
  },
  { 
    name: 'Home & Garden', 
    icon: Home, 
    href: '/listings?category=home-garden', 
    color: 'bg-green-500/10 text-green-500 border-green-500/20',
    count: '1,567 items'
  },
  { 
    name: 'Sports & Outdoors', 
    icon: Dumbbell, 
    href: '/listings?category=sports', 
    color: 'bg-orange-500/10 text-orange-500 border-orange-500/20',
    count: '987 items'
  },
  { 
    name: 'Collectibles & Art', 
    icon: Gem, 
    href: '/listings?category=collectibles', 
    color: 'bg-purple-500/10 text-purple-500 border-purple-500/20',
    count: '1,234 items',
    trending: true
  },
  { 
    name: 'Vehicles', 
    icon: Car, 
    href: '/listings?category=vehicles', 
    color: 'bg-red-500/10 text-red-500 border-red-500/20',
    count: '456 items'
  },
  { 
    name: 'Books & Media', 
    icon: BookOpen, 
    href: '/listings?category=books', 
    color: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
    count: '2,109 items'
  },
  { 
    name: 'Toys & Games', 
    icon: Gamepad2, 
    href: '/listings?category=toys', 
    color: 'bg-cyan-500/10 text-cyan-500 border-cyan-500/20',
    count: '1,678 items'
  },
  { 
    name: 'Musical Instruments', 
    icon: Music, 
    href: '/listings?category=music', 
    color: 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20',
    count: '543 items'
  },
  { 
    name: 'Arts & Crafts', 
    icon: Palette, 
    href: '/listings?category=arts', 
    color: 'bg-rose-500/10 text-rose-500 border-rose-500/20',
    count: '892 items'
  },
  { 
    name: 'Food & Beverages', 
    icon: Utensils, 
    href: '/listings?category=food', 
    color: 'bg-lime-500/10 text-lime-500 border-lime-500/20',
    count: '321 items'
  },
  { 
    name: 'Baby & Kids', 
    icon: Baby, 
    href: '/listings?category=baby', 
    color: 'bg-teal-500/10 text-teal-500 border-teal-500/20',
    count: '1,456 items'
  },
]

export default function CategoriesPage() {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-primary/5 py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center space-y-4">
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-foreground">
              Browse All Categories
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Explore thousands of items across diverse categories and find exactly what you're looking for
            </p>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allCategories.map((category) => {
              const Icon = category.icon
              return (
                <Link key={category.name} href={category.href}>
                  <Card className={`group hover:shadow-2xl transition-all duration-300 hover:scale-105 border-2 ${category.color} cursor-pointer h-full`}>
                    <CardHeader className="space-y-4">
                      <div className="flex items-start justify-between">
                        <div className={`p-4 rounded-xl ${category.color} group-hover:scale-110 transition-transform duration-300`}>
                          <Icon className="w-8 h-8" />
                        </div>
                        {category.trending && (
                          <Badge variant="secondary" className="text-xs">
                            🔥 Trending
                          </Badge>
                        )}
                      </div>
                      <div>
                        <CardTitle className="text-2xl group-hover:text-primary transition-colors">
                          {category.name}
                        </CardTitle>
                        <CardDescription className="text-base mt-2">
                          {category.count}
                        </CardDescription>
                      </div>
                    </CardHeader>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="container mx-auto max-w-4xl text-center space-y-6">
          <h2 className="text-3xl font-bold">Can't find what you're looking for?</h2>
          <p className="text-lg text-muted-foreground">
            Try our advanced search or browse all listings
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/listings">
              <button className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:shadow-xl transition-all hover:scale-105">
                Browse All Listings
              </button>
            </Link>
            <Link href="/search">
              <button className="px-8 py-4 bg-background border-2 rounded-lg font-semibold hover:shadow-xl transition-all hover:scale-105">
                Advanced Search
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
