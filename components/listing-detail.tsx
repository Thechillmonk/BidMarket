'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { AuctionTimer } from '@/components/auction-timer'
import { Button } from '@/components/ui/button'
import { formatPrice } from '@/lib/utils'
import { useListingOverrides } from '@/hooks/use-listing-overrides'
import { useNotifications } from '@/hooks/use-notifications'

interface ListingDetailProps {
  listing: {
    id: string
    title: string
    location: string
    images: string[]
    auctionEndTime: string
    currentPrice: number
    bidCount: number
  }
}

interface BidEntry {
  label: string
  amount: number
}

export function ListingDetail({ listing }: ListingDetailProps) {
  const { getOverride } = useListingOverrides()
  const override = getOverride(listing.id)
  const { addNotification } = useNotifications()

  const effectiveTitle = override?.title ?? listing.title
  const initialPrice =
    typeof override?.currentPrice === 'number' ? override.currentPrice : listing.currentPrice

  const [currentPrice, setCurrentPrice] = useState(initialPrice)
  const [bidAmount, setBidAmount] = useState('')
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState<'success' | 'error' | ''>('')

  const initialVisible = Math.min(listing.bidCount, 5)
  const [bids, setBids] = useState<BidEntry[]>(
    Array.from({ length: initialVisible }).map((_, index) => {
      const factor = 1 - index * 0.01
      const amount = listing.currentPrice * factor
      return {
        label: `Bidder #${initialVisible - index}`,
        amount,
      }
    })
  )

  const handlePlaceBid = () => {
    const value = Number(bidAmount)

    if (!value || Number.isNaN(value)) {
      setMessageType('error')
      setMessage('Enter a valid bid amount')
      return
    }

    if (value <= currentPrice) {
      setMessageType('error')
      setMessage('Your bid must be higher than the current price')
      return
    }

    setCurrentPrice(value)
    setBids((prev) => [
      { label: 'You', amount: value },
      ...prev,
    ].slice(0, 5))
    setBidAmount('')
    setMessageType('success')
    setMessage('Your bid was placed (mock only, no backend yet)')

    addNotification({
      type: 'bid',
      message: `You placed a bid of ${formatPrice(value)} on "${effectiveTitle}" (mock only).`,
    })
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
        <div className="space-y-3">
          <div className="relative w-full aspect-video bg-muted rounded-lg overflow-hidden">
            <Image
              src={listing.images[0]}
              alt={listing.title}
              fill
              className="object-cover"
            />
            <AuctionTimer endTime={new Date(listing.auctionEndTime)} />
          </div>

          <div className="flex gap-2 overflow-x-auto pt-1">
            {listing.images.map((src, index) => (
              <div
                key={index}
                className="relative h-16 w-24 rounded-md overflow-hidden bg-muted flex-shrink-0 border border-muted-foreground/10"
              >
                <Image
                  src={src}
                  alt={listing.title}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">{effectiveTitle}</h1>
          <p className="text-muted-foreground text-sm">{listing.location}</p>

          <div className="space-y-2">
            <p className="text-3xl md:text-4xl font-extrabold text-primary">
              {formatPrice(currentPrice)}
            </p>
            <p className="text-sm text-muted-foreground">{listing.bidCount} bids (mock)</p>
          </div>

          <div className="space-y-2 border rounded-lg p-4 bg-muted/40">
            <p className="text-sm font-medium text-muted-foreground">Recent bids (mock data)</p>
            <ul className="space-y-1 text-sm">
              {bids.map((bid, index) => (
                <li key={index} className="flex items-center justify-between">
                  <span className="text-muted-foreground">{bid.label}</span>
                  <span className="font-semibold">{formatPrice(bid.amount)}</span>
                </li>
              ))}
            </ul>
          </div>

          {message && (
            <div
              className={
                messageType === 'success'
                  ? 'text-sm rounded-md p-2 bg-emerald-500/10 text-emerald-500 border border-emerald-500/30'
                  : 'text-sm rounded-md p-2 bg-destructive/10 text-destructive border border-destructive/30'
              }
            >
              {message}
            </div>
          )}

          <div className="space-y-3 border rounded-lg p-4">
            <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
              <input
                type="number"
                min="0"
                value={bidAmount}
                onChange={(e) => setBidAmount(e.target.value)}
                placeholder="Enter your bid amount"
                className="flex-1 rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
              <Button className="w-full sm:w-auto" onClick={handlePlaceBid}>
                Place Bid
              </Button>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <Button variant="outline" asChild className="w-full sm:w-auto">
              <Link href="/listings">Back to listings</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
