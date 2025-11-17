import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Search, Gavel, Shield, Zap, TrendingUp, Users } from 'lucide-react'
import Link from 'next/link'
import { ListingGrid } from '@/components/listing-grid'
import { LottieAnimation } from '@/components/lottie-animation'

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-primary/5 py-24 px-4">
        <div className="absolute inset-0 bg-grid-white/[0.02] pointer-events-none" />
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="text-center md:text-left space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
              <Badge className="mb-2 text-sm px-4 py-2 shadow-lg" variant="secondary">
                <span className="animate-pulse mr-2">✨</span>
                New: Real-time Auction Bidding
              </Badge>
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-foreground leading-tight">
                Buy & Sell with{' '}
                <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                  Live Auctions
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
                Join thousands of buyers and sellers. List your items, place bids, and win amazing deals in real-time auctions.
              </p>
              <div className="flex gap-4 justify-center md:justify-start flex-wrap pt-4">
                <Link href="/listings">
                  <Button size="lg" className="gap-2 shadow-lg hover:shadow-xl transition-all hover:scale-105">
                    <Search className="w-5 h-5" />
                    Browse Auctions
                  </Button>
                </Link>
                <Link href="/sell">
                  <Button size="lg" variant="outline" className="gap-2 shadow-md hover:shadow-lg transition-all hover:scale-105 border-2">
                    <Gavel className="w-5 h-5" />
                    Start Selling
                  </Button>
                </Link>
              </div>
            </div>
            <div className="flex justify-center animate-in fade-in slide-in-from-right-4 duration-1000 delay-300">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
                <LottieAnimation 
                  src="/animations/shopping.json"
                  className="w-full max-w-md relative z-10"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 bg-gradient-to-b from-background to-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">Why Choose BidMarket?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experience the future of online auctions with our cutting-edge platform
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="group hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:border-primary/50 border-2">
              <CardHeader className="text-center space-y-4">
                <div className="flex justify-center mb-4 p-4 bg-primary/5 rounded-full w-fit mx-auto group-hover:bg-primary/10 transition-colors">
                  <LottieAnimation 
                    src="/animations/speed.json"
                    className="w-24 h-24"
                  />
                </div>
                <CardTitle className="text-2xl">Real-time Bidding</CardTitle>
                <CardDescription className="text-base">
                  Experience live auctions with instant bid updates and notifications
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="group hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:border-primary/50 border-2">
              <CardHeader className="text-center space-y-4">
                <div className="flex justify-center mb-4 p-4 bg-primary/5 rounded-full w-fit mx-auto group-hover:bg-primary/10 transition-colors">
                  <LottieAnimation 
                    src="/animations/security.json"
                    className="w-24 h-24"
                  />
                </div>
                <CardTitle className="text-2xl">Secure Transactions</CardTitle>
                <CardDescription className="text-base">
                  Safe and secure platform with verified users and protected payments
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="group hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:border-primary/50 border-2">
              <CardHeader className="text-center space-y-4">
                <div className="flex justify-center mb-4 p-4 bg-primary/5 rounded-full w-fit mx-auto group-hover:bg-primary/10 transition-colors">
                  <LottieAnimation 
                    src="/animations/community.json"
                    className="w-24 h-24"
                  />
                </div>
                <CardTitle className="text-2xl">Active Community</CardTitle>
                <CardDescription className="text-base">
                  Join thousands of buyers and sellers in our growing marketplace
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Trending Auctions */}
      <section className="py-24 px-4 bg-gradient-to-b from-muted/30 to-background">
        <div className="container mx-auto max-w-6xl">
          <div className="flex items-center justify-between mb-12">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <TrendingUp className="w-8 h-8 text-primary" />
                <h2 className="text-4xl font-bold text-foreground">Trending Auctions</h2>
              </div>
              <p className="text-lg text-muted-foreground">🔥 Hot items ending soon</p>
            </div>
            <Link href="/listings">
              <Button variant="outline" className="shadow-md hover:shadow-lg transition-all">View All</Button>
            </Link>
          </div>
          <ListingGrid />
        </div>
      </section>

      {/* Categories */}
      <section className="py-24 px-4 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">Popular Categories</h2>
            <p className="text-lg text-muted-foreground">Explore items across diverse categories</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {['Electronics', 'Fashion', 'Home & Garden', 'Sports', 'Collectibles', 'Vehicles', 'Books', 'Toys'].map((category) => (
              <Link key={category} href={`/listings?category=${category.toLowerCase()}`}>
                <Card className="group hover:shadow-xl transition-all duration-300 cursor-pointer hover:scale-105 hover:border-primary/50 border-2 bg-gradient-to-br from-background to-muted/30">
                  <CardContent className="p-8 text-center">
                    <p className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">{category}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 px-4 bg-gradient-to-br from-primary via-primary to-primary/80 text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.05] pointer-events-none" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-foreground/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-foreground/10 rounded-full blur-3xl" />
        <div className="container mx-auto max-w-5xl relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-left space-y-8">
              <h2 className="text-5xl md:text-6xl font-extrabold leading-tight">Ready to Start?</h2>
              <p className="text-xl md:text-2xl opacity-95 leading-relaxed">
                Create your account today and join the auction revolution
              </p>
              <div className="flex gap-4 justify-center md:justify-start flex-wrap pt-4">
                <Link href="/auth/signup">
                  <Button size="lg" variant="secondary" className="shadow-xl hover:shadow-2xl transition-all hover:scale-105 text-lg px-8">
                    Sign Up Free
                  </Button>
                </Link>
                <Link href="/listings">
                  <Button size="lg" variant="outline" className="bg-transparent border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary shadow-xl hover:shadow-2xl transition-all hover:scale-105 text-lg px-8">
                    Explore Listings
                  </Button>
                </Link>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-primary-foreground/20 blur-3xl rounded-full" />
                <LottieAnimation 
                  src="/animations/success.json"
                  className="w-full max-w-sm relative z-10"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
