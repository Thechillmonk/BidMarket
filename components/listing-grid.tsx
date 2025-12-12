'use client'

import { useState } from 'react'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Heart } from 'lucide-react'
import { formatPrice } from '@/lib/utils'
import Link from 'next/link'
import Image from 'next/image'
import { AuctionTimer } from '@/components/auction-timer'
import { mockListings } from '@/lib/mock-listings'
import { useWatchlist } from '@/hooks/use-watchlist'
import { useListingOverrides } from '@/hooks/use-listing-overrides'

interface ListingGridProps {
  searchQuery?: string
  category?: string
  sortBy?: 'endingSoon' | 'priceLow' | 'priceHigh' | 'mostBids'
  onlyWatchlisted?: boolean
}

export function ListingGrid({ searchQuery = '', category, sortBy = 'endingSoon', onlyWatchlisted = false }: ListingGridProps) {
  const { ids: watchlistIds, isWatched, toggle } = useWatchlist()
  const { getOverride } = useListingOverrides()
  const [visibleCount, setVisibleCount] = useState(8)
  const normalizedSearch = searchQuery.trim().toLowerCase()

  const sourceListings = onlyWatchlisted
    ? mockListings.filter((listing) => watchlistIds.includes(listing.id))
    : mockListings

  const filteredListings = sourceListings.filter((listing) => {
    const matchesSearch =
      !normalizedSearch ||
      listing.title.toLowerCase().includes(normalizedSearch) ||
      listing.location.toLowerCase().includes(normalizedSearch)

    const matchesCategory = !category || category === 'All' || listing.category === category

    return matchesSearch && matchesCategory
  })

  const withOverrides = filteredListings.map((listing) => {
    const override = getOverride(listing.id)
    if (!override) return listing
    return {
      ...listing,
      ...(override.title ? { title: override.title } : {}),
      ...(typeof override.currentPrice === 'number' ? { currentPrice: override.currentPrice } : {}),
    }
  })

  const sortedListings = [...withOverrides].sort((a, b) => {
    if (sortBy === 'priceLow') {
      return a.currentPrice - b.currentPrice
    }
    if (sortBy === 'priceHigh') {
      return b.currentPrice - a.currentPrice
    }
    if (sortBy === 'mostBids') {
      return b.bidCount - a.bidCount
    }

    // endingSoon (default)
    const aEnd = new Date(a.auctionEndTime).getTime()
    const bEnd = new Date(b.auctionEndTime).getTime()
    return aEnd - bEnd
  })

  const visibleListings = sortedListings.slice(0, visibleCount)
  const canLoadMore = visibleListings.length < sortedListings.length

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {visibleListings.map((listing) => (
          <Card key={listing.id} className="flex h-full flex-col overflow-hidden hover:shadow-lg transition-shadow">
            <Link href={`/listings/${listing.id}`} className="relative block w-full">
              <div className="relative w-full aspect-video bg-muted overflow-hidden">
                <Image
                  src={listing.images[0]}
                  alt={listing.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
                <button
                  className="absolute top-2 right-2 bg-background rounded-full p-2 hover:bg-muted shadow-md"
                  onClick={(e) => {
                    e.preventDefault()
                    toggle(listing.id)
                  }}
                  aria-label={isWatched(listing.id) ? 'Remove from watchlist' : 'Add to watchlist'}
                >
                  <Heart
                    className={`w-4 h-4 transition-colors ${
                      isWatched(listing.id) ? 'text-red-500 fill-red-500' : 'text-foreground'
                    }`}
                  />
                </button>
                <AuctionTimer endTime={new Date(listing.auctionEndTime)} />
              </div>
            </Link>

          <CardContent className="p-4 flex-1 flex flex-col">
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
          
          <CardFooter className="p-4 pt-0 mt-auto">
            <Link href={`/listings/${listing.id}`} className="w-full">
              <Button className="w-full">Place Bid</Button>
            </Link>
          </CardFooter>
        </Card>
        ))}
      </div>
      {canLoadMore && (
        <div className="flex justify-center pt-2">
          <Button variant="outline" onClick={() => setVisibleCount((prev) => prev + 8)}>
            Load more
          </Button>
        </div>
      )}
    </div>
  )
}
