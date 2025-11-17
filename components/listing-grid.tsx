'use client'

import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Heart } from 'lucide-react'
import { formatPrice } from '@/lib/utils'
import Link from 'next/link'
import Image from 'next/image'
import { AuctionTimer } from '@/components/auction-timer'

// Mock data - will be replaced with real data from API
const mockListings = [
  {
    id: '1',
    title: 'iPhone 14 Pro Max - 256GB',
    currentPrice: 85000,
    images: ['https://images.unsplash.com/photo-1678652197831-2d180705cd2c?w=800&q=80'],
    auctionEndTime: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours from now
    location: 'Mumbai, Maharashtra',
    bidCount: 12,
  },
  {
    id: '2',
    title: 'Sony PlayStation 5 Console',
    currentPrice: 45000,
    images: ['https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800&q=80'],
    auctionEndTime: new Date(Date.now() + 5 * 60 * 60 * 1000), // 5 hours
    location: 'Delhi, NCR',
    bidCount: 8,
  },
  {
    id: '3',
    title: 'MacBook Air M2 2023',
    currentPrice: 95000,
    images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80'],
    auctionEndTime: new Date(Date.now() + 24 * 60 * 60 * 1000), // 1 day
    location: 'Bangalore, Karnataka',
    bidCount: 15,
  },
  {
    id: '4',
    title: 'Canon EOS R6 Camera Body',
    currentPrice: 180000,
    images: ['https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800&q=80'],
    auctionEndTime: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days
    location: 'Pune, Maharashtra',
    bidCount: 5,
  },
  {
    id: '5',
    title: 'Samsung 65" 4K Smart TV',
    currentPrice: 75000,
    images: ['https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&q=80'],
    auctionEndTime: new Date(Date.now() + 18 * 60 * 60 * 1000), // 18 hours
    location: 'Hyderabad, Telangana',
    bidCount: 9,
  },
  {
    id: '6',
    title: 'Sony WH-1000XM5 Headphones',
    currentPrice: 28000,
    images: ['https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&q=80'],
    auctionEndTime: new Date(Date.now() + 6 * 60 * 60 * 1000), // 6 hours
    location: 'Chennai, Tamil Nadu',
    bidCount: 14,
  },
  {
    id: '7',
    title: 'Apple Watch Series 9',
    currentPrice: 42000,
    images: ['https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=800&q=80'],
    auctionEndTime: new Date(Date.now() + 10 * 60 * 60 * 1000), // 10 hours
    location: 'Kolkata, West Bengal',
    bidCount: 18,
  },
  {
    id: '8',
    title: 'DJI Mavic Air 2 Drone',
    currentPrice: 65000,
    images: ['https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&q=80'],
    auctionEndTime: new Date(Date.now() + 36 * 60 * 60 * 1000), // 36 hours
    location: 'Ahmedabad, Gujarat',
    bidCount: 6,
  },
]

export function ListingGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {mockListings.map((listing) => (
        <Card key={listing.id} className="overflow-hidden hover:shadow-lg transition-shadow">
          <Link href={`/listings/${listing.id}`}>
            <div className="relative">
              <div className="relative w-full h-48 bg-muted">
                <Image
                  src={listing.images[0]}
                  alt={listing.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <button
                className="absolute top-2 right-2 bg-background rounded-full p-2 hover:bg-muted shadow-md"
                onClick={(e) => {
                  e.preventDefault()
                  // Add to watchlist
                }}
              >
                <Heart className="w-4 h-4 text-foreground" />
              </button>
              <AuctionTimer endTime={listing.auctionEndTime} />
            </div>
          </Link>
          
          <CardContent className="p-4">
            <Link href={`/listings/${listing.id}`}>
              <h3 className="font-semibold text-lg mb-2 line-clamp-2 text-foreground hover:text-primary">
                {listing.title}
              </h3>
            </Link>
            <div className="space-y-1">
              <p className="text-2xl font-bold text-primary">
                {formatPrice(listing.currentPrice)}
              </p>
              <p className="text-sm text-muted-foreground">
                {listing.bidCount} bids
              </p>
              <p className="text-xs text-muted-foreground">
                {listing.location}
              </p>
            </div>
          </CardContent>
          
          <CardFooter className="p-4 pt-0">
            <Link href={`/listings/${listing.id}`} className="w-full">
              <Button className="w-full">Place Bid</Button>
            </Link>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}
